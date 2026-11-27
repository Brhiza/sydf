<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { runRangeScanInBackground } from '../lib/rangeScan';
import { normalizeIsoRangeEndpoint, toV2AstroBirth, toV2QizhengBirth, type BirthForm } from '../lib/v2Birth';
import { loadV2Rules } from '../lib/v2Rules';
import { UiButton, UiNotice } from './ui';

const props = defineProps<{
  kind: 'astrolabe-range' | 'qizheng-range';
  birth: BirthForm;
}>();

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string }];
}>();

function normalizeClockText(raw: string | undefined, fallback = '10:00:00'): string {
  const m = /(\d{2}):(\d{2})(?::(\d{2}))?/.exec(raw || '');
  if (!m) return fallback;
  return `${m[1]}:${m[2]}:${m[3] ?? '00'}`;
}

function addOneHourClamped(clock: string): string {
  const [hh, mm, ss] = clock.split(':').map(Number);
  const total = Math.min(23 * 3600 + 59 * 60 + 59, hh * 3600 + mm * 60 + ss + 3600);
  const nh = Math.floor(total / 3600);
  const nm = Math.floor((total % 3600) / 60);
  const ns = total % 60;
  return [nh, nm, ns].map((n) => String(n).padStart(2, '0')).join(':');
}

function defaultWindow(birth: BirthForm): { start: string; end: string } {
  const start = birth.rangeStart
    ? normalizeClockText(birth.rangeStart, '10:00:00')
    : normalizeClockText(birth.time, '10:00:00');
  const end = birth.rangeEnd
    ? normalizeClockText(birth.rangeEnd, addOneHourClamped(start))
    : addOneHourClamped(start);
  return { start, end };
}

const initial = defaultWindow(props.birth);
const startClock = ref(initial.start);
const endClock = ref(initial.end);
const question = ref('请对比这一时段内命宫、四轴或主要星曜的逐秒变化节点。');
const running = ref(false);
const progress = ref({ done: 0, total: 0 });
const errorText = ref('');
const scanResult = ref<{ data: any; summary: { title: string; lines: string[] }; prompt: { text: string } } | null>(null);
let controller: AbortController | null = null;

watch(() => [props.birth.date, props.birth.time, props.birth.rangeStart, props.birth.rangeEnd], () => {
  const win = defaultWindow(props.birth);
  startClock.value = win.start;
  endClock.value = win.end;
  scanResult.value = null;
  errorText.value = '';
});

const progressPercent = computed(() => {
  if (!progress.value.total) return 0;
  return Math.min(100, Math.round((progress.value.done / progress.value.total) * 100));
});

function cancelScan() {
  controller?.abort();
  controller = null;
  running.value = false;
}

onBeforeUnmount(cancelScan);

async function startScan() {
  cancelScan();
  errorText.value = '';
  scanResult.value = null;
  progress.value = { done: 0, total: 0 };

  const normStart = normalizeClockText(startClock.value, '');
  const normEnd = normalizeClockText(endClock.value, '');
  if (!normStart || !normEnd) {
    errorText.value = '请选择完整的起止时间（时:分:秒）。';
    return;
  }

  const baseBirth = props.kind === 'astrolabe-range' ? toV2AstroBirth(props.birth) : toV2QizhengBirth(props.birth);
  const solarDate = `${baseBirth.year}-${String(baseBirth.month).padStart(2, '0')}-${String(baseBirth.day).padStart(2, '0')}`;
  const tzHours = Number(props.birth.timezone);
  const offsetHours = Number.isFinite(tzHours) ? tzHours : 8;
  const startIso = normalizeIsoRangeEndpoint(`${solarDate}T${normStart}`, offsetHours);
  const endIso = normalizeIsoRangeEndpoint(`${solarDate}T${normEnd}`, offsetHours);

  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    errorText.value = '结束时间必须晚于开始时间。';
    return;
  }
  if (endMs - startMs > 7_200_000) {
    errorText.value = '单次逐秒扫描区间最长支持 2 小时，请缩小时间范围。';
    return;
  }

  const [sh, sm, ss] = normStart.split(':').map(Number);
  const alignedBirth = {
    ...baseBirth,
    hour: sh,
    minute: sm,
    second: ss,
    timezone: offsetHours,
  };
  if ('timeZoneId' in alignedBirth) {
    delete (alignedBirth as { timeZoneId?: string }).timeZoneId;
  }

  const ctrl = new AbortController();
  controller = ctrl;
  running.value = true;
  try {
    const rules = loadV2Rules();
    const payload = props.kind === 'astrolabe-range'
      ? {
          question: question.value.trim() || '扫描出生时段星盘变化',
          birth: alignedBirth,
          options: { houseSystem: rules.astro.houseSystem, includeAsteroids: rules.astro.includeAsteroids },
          range: { start: startIso, end: endIso, pageSize: 20 },
        }
      : {
          question: question.value.trim() || '扫描出生时段七政四余变化',
          birth: alignedBirth,
          options: { mingGongMethod: rules.qizheng.mingGongMethod, nodeModel: rules.qizheng.nodeModel },
          range: { start: startIso, end: endIso, pageSize: 20 },
        };

    const res = await runRangeScanInBackground(props.kind, payload, {
      signal: ctrl.signal,
      onProgress: (done, total) => {
        progress.value = { done, total };
      },
    });
    scanResult.value = res;
  } catch (err) {
    if (err instanceof Error && err.message !== '范围扫描已取消。') {
      errorText.value = err.message;
    }
  } finally {
    if (controller === ctrl) controller = null;
    running.value = false;
  }
}
</script>

<template>
  <div class="range-scan-panel">
    <div class="range-scan-form">
      <label>
        <span>开始时间（{{ birth.date }}）</span>
        <input v-model="startClock" type="time" step="1">
      </label>
      <label>
        <span>结束时间（最长 2 小时）</span>
        <input v-model="endClock" type="time" step="1">
      </label>
    </div>

    <div class="range-scan-actions">
      <UiButton variant="primary" :disabled="running" @click="startScan">
        {{ running ? `扫描中 ${progress.done}/${progress.total || '?'}` : '逐秒扫描生时范围' }}
      </UiButton>
      <UiButton v-if="running" variant="secondary" @click="cancelScan">取消</UiButton>
      <UiButton
        v-if="scanResult?.prompt?.text"
        variant="secondary"
        @click="emit('ask-ai', { prompt: scanResult.prompt?.text || '', question })"
      >
        AI 校验生时
      </UiButton>
    </div>

    <div v-if="running && progress.total > 0" class="range-progress-track">
      <div class="range-progress-bar" :style="{ width: `${progressPercent}%` }" />
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <div v-if="scanResult?.summary?.lines?.length" class="range-result-box">
      <strong>{{ scanResult.summary.title || '扫描结果' }}</strong>
      <ul>
        <li v-for="(line, i) in scanResult.summary.lines" :key="i">{{ line }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.range-scan-panel { background: var(--ds-surface-muted); border-radius: var(--ds-radius-md); display: grid; gap: 10px; padding: 12px; }
.range-scan-form { display: grid; gap: 8px 12px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
.range-scan-form label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.range-scan-form input { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.range-scan-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.range-progress-track { background: var(--ds-line); border-radius: 999px; height: 6px; overflow: hidden; }
.range-progress-bar { background: var(--ds-accent-strong); height: 100%; transition: width 150ms linear; }
.range-result-box { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); display: grid; gap: 6px; padding: 10px 12px; font-size: var(--ds-text-xs); }
.range-result-box ul { margin: 0; padding-left: 18px; display: grid; gap: 4px; }
</style>
