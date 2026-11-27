<script setup lang="ts">
import { computed, ref } from 'vue';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import V2ReportView from './V2ReportView.vue';
import { UiButton, UiNotice } from './ui';

withDefaults(defineProps<{
  compact?: boolean;
}>(), {
  compact: false,
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result: V2CalculateResult }];
  'apply-range': [payload: { start: string; end: string; pillars: { year: string; month: string; day: string; hour: string } }];
}>();

const yearPillar = ref('甲戌');
const monthPillar = ref('庚午');
const dayPillar = ref('壬申');
const hourPillar = ref('乙巳');
const startYear = ref(1940);
const endYear = ref(2040);
const useLongitude = ref(false);
const longitude = ref('116.4074');
const applyChinaDst = ref(true);

const loading = ref(false);
const errorText = ref('');
const v2Result = ref<V2CalculateResult | null>(null);

async function runReverse() {
  loading.value = true;
  errorText.value = '';
  try {
    const lon = Number(longitude.value);
    const payload: Record<string, unknown> = {
      pillars: {
        year: yearPillar.value.trim(),
        month: monthPillar.value.trim(),
        day: dayPillar.value.trim(),
        hour: hourPillar.value.trim(),
      },
      startYear: Number(startYear.value),
      endYear: Number(endYear.value),
      ...(useLongitude.value && Number.isFinite(lon) ? { longitude: lon } : {}),
      ...(applyChinaDst.value ? { applyChinaDst: true } : {}),
    };
    v2Result.value = await runV2('bazi-reverse', payload);
  } catch (err) {
    errorText.value = err instanceof Error ? err.message : '四柱反推失败，请检查干支组合。';
  } finally {
    loading.value = false;
  }
}

const matches = computed<Array<Record<string, any>>>(() => {
  const data = v2Result.value?.data as Record<string, any> | undefined;
  return Array.isArray(data?.candidates) ? data.candidates : Array.isArray(data?.matches) ? data.matches : [];
});

function formatIsoRangeLabel(start?: string, end?: string) {
  if (!start) return '';
  const sDate = start.slice(0, 10);
  const sTime = start.slice(11, 16);
  const eTime = end ? end.slice(11, 16) : '';
  return eTime ? `${sDate} ${sTime} ～ ${eTime}` : `${sDate} ${sTime}`;
}

function applyMatch(match: Record<string, any>) {
  const start = match.startIso || match.start || match.birthRange?.start;
  const end = match.endIso || match.end || match.birthRange?.end;
  if (!start || !end) return;
  emit('apply-range', {
    start,
    end,
    pillars: {
      year: yearPillar.value.trim(),
      month: monthPillar.value.trim(),
      day: dayPillar.value.trim(),
      hour: hourPillar.value.trim(),
    },
  });
}
</script>

<template>
  <div class="v2-reverse-view">
    <div class="reverse-form">
      <label><span>年柱</span><input v-model="yearPillar" maxlength="2"></label>
      <label><span>月柱</span><input v-model="monthPillar" maxlength="2"></label>
      <label><span>日柱</span><input v-model="dayPillar" maxlength="2"></label>
      <label><span>时柱</span><input v-model="hourPillar" maxlength="2"></label>
      <label><span>起始年</span><input v-model.number="startYear" type="number" min="1" max="2100"></label>
      <label><span>结束年</span><input v-model.number="endYear" type="number" min="1" max="2100"></label>
      <label class="check-row"><input v-model="useLongitude" type="checkbox"><span>真太阳时经度</span></label>
      <label v-if="useLongitude"><span>经度</span><input v-model="longitude" type="text"></label>
      <label class="check-row"><input v-model="applyChinaDst" type="checkbox"><span>标注夏令时</span></label>
    </div>

    <div class="reverse-actions">
      <UiButton variant="secondary" :disabled="loading" @click="runReverse">
        {{ loading ? '推算中' : '反推公历时段' }}
      </UiButton>
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <div v-if="v2Result" class="reverse-results">
      <div v-if="matches.length" class="match-list">
        <div v-for="(item, idx) in matches" :key="idx" class="match-row">
          <div>
            <strong>{{ formatIsoRangeLabel(item.startIso || item.start, item.endIso || item.end) }}</strong>
            <small v-if="item.startBoundary || item.endBoundary">{{ item.startBoundary || '' }} ～ {{ item.endBoundary || '' }}</small>
            <small v-if="item.dstRange || item.dstNote">{{ item.dstNote || item.dstRange }}</small>
          </div>
          <UiButton v-if="item.startIso || item.start || item.birthRange?.start" variant="secondary" size="small" @click="applyMatch(item)">
            带入案例
          </UiButton>
        </div>
      </div>
      <UiNotice v-else tone="info" compact>在 {{ startYear }}–{{ endYear }} 年内未找到完全匹配该四柱的公历时间，请扩大年份范围或检查干支组合。</UiNotice>

      <V2ReportView
        v-if="!compact"
        :v2-result="v2Result"
        method-kind="bazi-reverse"
        @update:v2-result="v2Result = $event"
        @ask-ai="emit('ask-ai', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.v2-reverse-view { display: grid; gap: 10px; }
.reverse-form { display: grid; gap: 8px 10px; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); }
.reverse-form label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.reverse-form input[type="text"],
.reverse-form input[type="number"],
.reverse-form input:not([type]) { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-sm); padding: 6px 8px; min-width: 0; }
.reverse-form .check-row { align-items: center; display: flex; gap: 6px; padding-top: 16px; }
.match-list { display: grid; gap: 6px; }
.match-row { align-items: center; background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: flex; justify-content: space-between; gap: 8px; padding: 8px 10px; font-size: var(--ds-text-xs); }
.match-row > div { display: grid; gap: 2px; }
</style>
