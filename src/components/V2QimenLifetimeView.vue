<script setup lang="ts">
import { ref, watch } from 'vue';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import { toV2QimenLifetimeBirth, type BirthForm } from '../lib/v2Birth';
import V2ReportView from './V2ReportView.vue';
import { UiButton, UiNotice } from './ui';

const props = withDefaults(defineProps<{
  birth: BirthForm;
  displayLevel?: 'basic' | 'beginner' | 'master';
}>(), {
  displayLevel: 'beginner',
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result: V2CalculateResult }];
}>();

const method = ref<'zhuanpan' | 'feipan'>('zhuanpan');
const juMethod = ref<'chaibu' | 'zhirun'>('chaibu');
const stageModel = ref<'pillarFourLimits' | 'palaceWalk' | 'fushiAlternating' | 'decadalGanzhi'>('pillarFourLimits');
const enablePeriod = ref(false);
const periodStart = ref('2026-01-01');
const periodEnd = ref('2026-12-31');
const question = ref('请综合排定奇门终身局本命宫位与阶段运势重点。');

const loading = ref(false);
const errorText = ref('');
const v2Result = ref<V2CalculateResult | null>(null);
let reqSeq = 0;

async function runChart() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const res = await runV2('qimen-lifetime', {
      question: question.value.trim() || '请排定奇门终身局。',
      name: props.birth.name.trim() || undefined,
      birth: toV2QimenLifetimeBirth(props.birth),
      gender: props.birth.gender,
      method: method.value,
      juMethod: juMethod.value,
      stagePolicy: { model: stageModel.value },
      ...(enablePeriod.value ? { periodRange: { startDate: periodStart.value, endDate: periodEnd.value } } : {}),
      prompt: { scope: 'full', detailMode: 'compact' },
    });
    if (seq === reqSeq) v2Result.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '奇门终身局排盘失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

watch(
  () => [props.birth.date, props.birth.time, props.birth.gender, props.birth.clockKind, method.value, juMethod.value, stageModel.value],
  () => { void runChart(); },
  { immediate: true },
);
</script>

<template>
  <div class="v2-qimen-lifetime">
    <div class="qm-controls">
      <label><span>盘法</span>
        <select v-model="method">
          <option value="zhuanpan">转盘</option>
          <option value="feipan">飞盘</option>
        </select>
      </label>
      <label><span>定局</span>
        <select v-model="juMethod">
          <option value="chaibu">拆补法</option>
          <option value="zhirun">置闰法</option>
        </select>
      </label>
      <label><span>运限模型</span>
        <select v-model="stageModel">
          <option value="pillarFourLimits">四柱四限</option>
          <option value="palaceWalk">九宫巡行</option>
          <option value="fushiAlternating">符使交替</option>
          <option value="decadalGanzhi">十年干支大运</option>
        </select>
      </label>
      <label class="check-row"><input v-model="enablePeriod" type="checkbox"><span>动态日期扫描</span></label>
      <label v-if="enablePeriod"><span>起始日期</span><input v-model="periodStart" type="date"></label>
      <label v-if="enablePeriod"><span>结束日期</span><input v-model="periodEnd" type="date"></label>
      <div v-if="enablePeriod" class="qm-update-btn">
        <UiButton variant="secondary" :disabled="loading" @click="runChart">
          {{ loading ? '排盘中' : '更新扫描' }}
        </UiButton>
      </div>
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <V2ReportView
      v-if="v2Result"
      :v2-result="v2Result"
      method-kind="qimen-lifetime"
      :initial-question="question"
      :display-level="displayLevel"
      @update:v2-result="v2Result = $event"
      @ask-ai="emit('ask-ai', $event)"
    />
  </div>
</template>

<style scoped>
.v2-qimen-lifetime { display: grid; gap: 12px; }
.qm-controls { align-items: end; display: grid; gap: 8px 12px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.qm-controls label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.qm-controls select,
.qm-controls input[type="date"] { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.qm-controls .check-row { align-items: center; display: flex; gap: 6px; padding-top: 16px; }
.qm-update-btn { display: flex; align-items: flex-end; }
</style>
