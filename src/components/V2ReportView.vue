<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { extractReportSections, generateChartFollowUps } from 'mingyu-v2';
import { repromptV2, type V2CalculateResult } from '../lib/mingyuV2';
import { getPromptSchoolMethod, getPromptSchoolsForKind } from '../lib/promptSchools';
import { loadV2Rules } from '../lib/v2Rules';
import ChatMarkdown from './ChatMarkdown.vue';
import { UiBadge, UiButton, UiReadingSection, UiSelect } from './ui';

const props = withDefaults(defineProps<{
  v2Result: V2CalculateResult | null;
  methodKind?: string;
  initialQuestion?: string;
  displayLevel?: 'basic' | 'beginner' | 'master';
}>(), {
  displayLevel: 'beginner',
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result: V2CalculateResult }];
  'update:v2Result': [next: V2CalculateResult];
}>();

const defaultRules = loadV2Rules();
const selectedSchools = ref<string[]>([]);
const includeClassics = ref<boolean>(defaultRules.prompt.includeClassics);
const outputLanguage = ref<string>(defaultRules.prompt.outputLanguage);
const questionText = ref<string>(props.initialQuestion || '');
const loading = ref(false);
const errorText = ref('');
const copied = ref(false);

watch(() => props.initialQuestion, (next) => {
  if (next && !questionText.value) questionText.value = next;
});

watch(() => props.methodKind, () => {
  selectedSchools.value = [];
});

const isMaster = computed(() => props.displayLevel === 'master');
const schoolOptions = computed(() => (
  isMaster.value ? getPromptSchoolsForKind(props.methodKind || props.v2Result?.method || '') : []
));
const supportsClassics = computed(() => Boolean(getPromptSchoolMethod(props.methodKind || props.v2Result?.method || '')));

const reportSections = computed(() => {
  if (!props.v2Result) return [] as Array<{ id?: string; title: string; content?: string; markdown?: string }>;
  try {
    return extractReportSections(props.v2Result as Parameters<typeof extractReportSections>[0]) as Array<{
      id?: string;
      title: string;
      content?: string;
      markdown?: string;
    }>;
  } catch {
    return [];
  }
});

const followUps = computed<string[]>(() => {
  if (!props.v2Result) return [];
  try {
    const items = generateChartFollowUps({ method: props.v2Result.method, data: props.v2Result.data as Record<string, unknown> });
    if (Array.isArray(items)) {
      return items.map((item: any) => (typeof item === 'string' ? item : item?.question || item?.label || '')).filter(Boolean).slice(0, 4);
    }
    return [];
  } catch {
    return [];
  }
});

const languageOptions = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
  { value: 'ko', label: '한국어' },
];

function toggleSchool(id: string) {
  selectedSchools.value = selectedSchools.value.includes(id)
    ? selectedSchools.value.filter((item) => item !== id)
    : [...selectedSchools.value, id];
}

async function askAi(overrideQuestion?: string) {
  if (!props.v2Result) return;
  const q = (overrideQuestion ?? questionText.value).trim() || '请结合当前完整盘面给出核心结论与具体建议。';
  questionText.value = q;
  loading.value = true;
  errorText.value = '';
  try {
    const schoolMethod = getPromptSchoolMethod(props.methodKind || props.v2Result.method);
    const nextRes = await repromptV2(props.v2Result, q, {
      outputLanguage: outputLanguage.value,
      prompt: {
        includeClassics: includeClassics.value,
        ...(isMaster.value && schoolMethod && selectedSchools.value.length ? { schools: [...selectedSchools.value] } : {}),
      },
    });
    const updated: V2CalculateResult = {
      ...props.v2Result,
      prompt: nextRes.prompt || props.v2Result.prompt,
      outputLanguage: outputLanguage.value,
    };
    emit('update:v2Result', updated);
    emit('ask-ai', { prompt: nextRes.prompt?.text || '', question: q, v2Result: updated });
  } catch (err) {
    errorText.value = err instanceof Error ? err.message : '生成解读请求失败，请重试。';
  } finally {
    loading.value = false;
  }
}

async function copyPrompt() {
  const text = props.v2Result?.prompt?.text || '';
  if (!text || typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText(text);
  copied.value = true;
  window.setTimeout(() => { copied.value = false; }, 1600);
}
</script>

<template>
  <div v-if="v2Result" class="v2-report-view">
    <UiReadingSection v-if="v2Result.summary?.lines?.length || v2Result.summary?.tags?.length" :title="v2Result.summary.title || '盘面要点'">
      <div v-if="v2Result.summary?.tags?.length" class="v2-tag-row">
        <UiBadge v-for="tag in v2Result.summary.tags" :key="tag">{{ tag }}</UiBadge>
      </div>
      <ul class="v2-summary-lines">
        <li v-for="(line, idx) in v2Result.summary.lines" :key="idx">{{ line }}</li>
      </ul>
    </UiReadingSection>

    <details v-if="reportSections.length" class="v2-sections-fold">
      <summary>盘面详情（{{ reportSections.length }}）</summary>
      <div class="v2-sections-list">
        <article v-for="(sec, idx) in reportSections" :key="sec.id || idx" class="v2-section-card">
          <h4>{{ sec.title }}</h4>
          <ChatMarkdown :content="sec.content || sec.markdown || ''" />
        </article>
      </div>
    </details>

    <div class="v2-reprompt-box">
      <div v-if="followUps.length" class="v2-followups">
        <button
          v-for="item in followUps"
          :key="item"
          type="button"
          class="v2-followup-chip"
          @click="askAi(item)"
        >
          {{ item }}
        </button>
      </div>

      <div class="v2-question-row">
        <input
          v-model="questionText"
          type="text"
          class="v2-question-input"
          placeholder="继续提问"
          @keydown.enter.prevent="askAi()"
        >
        <UiButton variant="primary" :disabled="loading" @click="askAi()">
          {{ loading ? '准备中' : 'AI 解读' }}
        </UiButton>
      </div>

      <details v-if="isMaster" class="v2-advanced-fold">
        <summary>流派与语言</summary>
        <div class="v2-advanced-body">
          <div class="v2-reprompt-options">
            <label class="v2-field-inline">
              <span>输出语言</span>
              <UiSelect v-model="outputLanguage" :options="languageOptions" />
            </label>
            <label v-if="supportsClassics" class="v2-check-inline">
              <input v-model="includeClassics" type="checkbox">
              <span>引用古籍原文</span>
            </label>
            <UiButton v-if="v2Result.prompt?.text" variant="ghost" size="small" @click="copyPrompt">
              {{ copied ? '已复制' : '复制资料' }}
            </UiButton>
          </div>
          <div v-if="schoolOptions.length" class="v2-school-pills">
            <button
              v-for="school in schoolOptions"
              :key="school.id"
              type="button"
              class="v2-pill-btn"
              :class="{ active: selectedSchools.includes(school.id) }"
              :title="school.description"
              @click="toggleSchool(school.id)"
            >
              {{ school.name }}
            </button>
          </div>
        </div>
      </details>

      <p v-if="errorText" class="v2-error">{{ errorText }}</p>
    </div>
  </div>
</template>

<style scoped>
.v2-report-view { display: grid; gap: var(--ds-space-3); }
.v2-tag-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.v2-summary-lines { display: grid; gap: 4px; list-style: disc; margin: 0; padding-left: 18px; font-size: var(--ds-text-sm); color: var(--ds-text-secondary); }
.v2-sections-fold summary,
.v2-advanced-fold summary { cursor: pointer; font-size: var(--ds-text-xs); font-weight: 600; color: var(--ds-text-secondary); padding: 4px 0; }
.v2-sections-list { display: grid; gap: 10px; margin-top: 8px; }
.v2-section-card { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); padding: 10px 12px; }
.v2-section-card h4 { margin: 0 0 6px; font-size: var(--ds-text-sm); }
.v2-reprompt-box { border-top: 1px solid var(--ds-line); display: grid; gap: 10px; padding-top: 10px; }
.v2-advanced-body { display: grid; gap: 10px; padding-top: 8px; }
.v2-reprompt-options { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; }
.v2-field-inline { align-items: center; display: inline-flex; gap: 6px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.v2-check-inline { align-items: center; display: inline-flex; gap: 5px; font-size: var(--ds-text-xs); cursor: pointer; }
.v2-school-pills,
.v2-followups { display: flex; flex-wrap: wrap; gap: 6px; }
.v2-pill-btn,
.v2-followup-chip { background: var(--ds-surface-muted); border: 1px solid var(--ds-line); border-radius: 999px; color: var(--ds-text-secondary); cursor: pointer; font-size: var(--ds-text-xs); padding: 4px 10px; }
.v2-pill-btn.active { background: var(--ds-accent-soft); border-color: var(--ds-accent-strong); color: var(--ds-accent-strong); font-weight: 600; }
.v2-followup-chip:hover { border-color: var(--ds-accent-strong); color: var(--ds-text-primary); }
.v2-question-row { display: flex; flex-wrap: wrap; gap: 8px; }
.v2-question-input { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); flex: 1 1 200px; font-size: var(--ds-text-sm); min-width: 0; padding: 6px 10px; }
.v2-error { color: var(--ds-danger, #c43d3d); font-size: var(--ds-text-xs); margin: 0; }
</style>
