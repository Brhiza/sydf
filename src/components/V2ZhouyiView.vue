<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ZHOUYI_HEXAGRAMS } from 'mingyu-v2/decks';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import V2ReportView from './V2ReportView.vue';
import { UiButton, UiNotice } from './ui';

const props = withDefaults(defineProps<{
  displayLevel?: 'basic' | 'beginner' | 'master';
}>(), {
  displayLevel: 'beginner',
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result: V2CalculateResult }];
}>();

const mode = ref<'hexagram' | 'search' | 'wings'>('hexagram');
const hexId = ref<number>(1);
const lineFilter = ref<string>('');
const searchText = ref('');
const wingName = ref('');
const trigram = ref('');

const loading = ref(false);
const errorText = ref('');
const v2Result = ref<V2CalculateResult | null>(null);
let reqSeq = 0;

async function runQuery() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    let query: Record<string, unknown>;
    if (mode.value === 'hexagram') {
      const lineNum = Number(lineFilter.value);
      query = {
        kind: 'hexagram',
        id: Number(hexId.value),
        ...(Number.isInteger(lineNum) && lineNum >= 1 && lineNum <= 6 ? { line: lineNum } : {}),
      };
    } else if (mode.value === 'search') {
      if (!searchText.value.trim()) {
        if (seq === reqSeq) loading.value = false;
        return;
      }
      query = { kind: 'search', text: searchText.value.trim(), limit: 15 };
    } else {
      query = {
        kind: 'wings',
        ...(wingName.value ? { wing: wingName.value } : {}),
        ...(trigram.value ? { trigram: trigram.value } : {}),
        ...(searchText.value.trim() ? { text: searchText.value.trim() } : {}),
        limit: 30,
      };
    }
    const res = await runV2('zhouyi', { query });
    if (seq === reqSeq) v2Result.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '周易经文查询失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

watch(
  [mode, hexId, lineFilter, wingName, trigram],
  () => {
    if (mode.value !== 'search' || searchText.value.trim()) {
      void runQuery();
    }
  },
  { immediate: true },
);

const zyResult = computed<Record<string, any> | null>(() => {
  return (v2Result.value?.data as Record<string, any> | undefined)?.result || null;
});
</script>

<template>
  <div class="v2-zhouyi-view">
    <div class="zy-form">
      <label><span>检索方式</span>
        <select v-model="mode">
          <option value="hexagram">六十四卦经传</option>
          <option value="search">卦辞爻辞全文搜索</option>
          <option value="wings">十翼原文检索</option>
        </select>
      </label>

      <template v-if="mode === 'hexagram'">
        <label><span>选择卦象</span>
          <select v-model.number="hexId">
            <option v-for="hex in ZHOUYI_HEXAGRAMS" :key="hex.id" :value="hex.id">
              {{ hex.id }}. {{ hex.name }}
            </option>
          </select>
        </label>
        <label><span>爻位（可选）</span>
          <select v-model="lineFilter">
            <option value="">全卦六爻</option>
            <option value="1">初爻</option>
            <option value="2">二爻</option>
            <option value="3">三爻</option>
            <option value="4">四爻</option>
            <option value="5">五爻</option>
            <option value="6">上爻</option>
          </select>
        </label>
      </template>

      <template v-else-if="mode === 'search'">
        <label><span>经文关键词</span><input v-model="searchText" placeholder="如：潜龙、利涉大川" @keydown.enter.prevent="runQuery"></label>
      </template>

      <template v-else>
        <label><span>十翼篇名</span>
          <select v-model="wingName">
            <option value="">全部十翼</option>
            <option value="文言传">文言传</option>
            <option value="系辞上传">系辞上传</option>
            <option value="系辞下传">系辞下传</option>
            <option value="说卦传">说卦传</option>
            <option value="序卦传">序卦传</option>
            <option value="杂卦传">杂卦传</option>
          </select>
        </label>
        <label><span>八卦</span>
          <select v-model="trigram">
            <option value="">不限</option>
            <option v-for="t in ['乾','坤','震','巽','坎','离','艮','兑']" :key="t" :value="t">{{ t }}</option>
          </select>
        </label>
        <label><span>关键词</span><input v-model="searchText" placeholder="可选过滤词" @keydown.enter.prevent="runQuery"></label>
      </template>

      <div v-if="mode === 'search' || (mode === 'wings' && searchText.trim())" class="zy-btn-cell">
        <UiButton variant="primary" :disabled="loading" @click="runQuery">
          {{ loading ? '检索中' : '搜索经文' }}
        </UiButton>
      </div>
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <div v-if="zyResult" class="zy-result">
      <div v-if="zyResult.kind === 'hexagram' && zyResult.hexagram" class="zy-card-stack">
        <article class="zy-card">
          <h4>{{ zyResult.hexagram.name }}（上{{ zyResult.hexagram.upper }}下{{ zyResult.hexagram.lower }} · {{ zyResult.hexagram.palace }}宫）</h4>
          <p v-if="zyResult.hexagram.guaCi"><strong>卦辞：</strong>{{ zyResult.hexagram.guaCi }}</p>
          <p v-if="zyResult.hexagram.tuanCi"><strong>彖辞：</strong>{{ zyResult.hexagram.tuanCi }}</p>
          <p v-if="zyResult.hexagram.daXiang"><strong>大象：</strong>{{ zyResult.hexagram.daXiang }}</p>
        </article>
        <div v-if="Array.isArray(zyResult.hexagram.yaos)" class="zy-yao-list">
          <article v-for="yao in zyResult.hexagram.yaos" :key="yao.position" class="zy-card">
            <strong>{{ yao.positionName }}：{{ yao.yaoCi }}</strong>
            <small v-if="yao.xiaoXiang">{{ yao.xiaoXiang }}</small>
          </article>
        </div>
      </div>

      <div v-else-if="zyResult.kind === 'search'" class="zy-card-stack">
        <article v-for="item in zyResult.items || []" :key="item.id" class="zy-card">
          <h4>{{ item.name }}</h4>
          <p v-for="(m, idx) in item.matches || []" :key="idx"><strong>{{ m.field }}：</strong>{{ m.excerpt }}</p>
        </article>
        <p v-if="!(zyResult.items || []).length" class="zy-empty">未找到匹配条文。</p>
      </div>

      <div v-else-if="zyResult.kind === 'wings'" class="zy-card-stack">
        <article v-for="item in zyResult.items || []" :key="item.id" class="zy-card">
          <h4>{{ item.title || `${item.wing} · ${item.chapter}` }}</h4>
          <p class="zy-preline">{{ item.text }}</p>
        </article>
      </div>

      <V2ReportView
        :v2-result="v2Result"
        method-kind="zhouyi"
        :display-level="props.displayLevel"
        @update:v2-result="v2Result = $event"
        @ask-ai="emit('ask-ai', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.v2-zhouyi-view { display: grid; gap: 12px; }
.zy-form { align-items: end; display: grid; gap: 8px 12px; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); }
.zy-form label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.zy-form select,
.zy-form input { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.zy-btn-cell { display: flex; align-items: flex-end; }
.zy-result,
.zy-card-stack,
.zy-yao-list { display: grid; gap: 8px; }
.zy-card { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: grid; gap: 4px; padding: 10px 12px; font-size: var(--ds-text-xs); }
.zy-card h4 { margin: 0 0 2px; font-size: var(--ds-text-sm); }
.zy-card p { margin: 0; line-height: 1.6; }
.zy-card small { color: var(--ds-text-secondary); }
.zy-preline { white-space: pre-line; }
.zy-empty { color: var(--ds-text-secondary); font-size: var(--ds-text-xs); margin: 0; }
</style>
