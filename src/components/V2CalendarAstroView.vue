<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import { SHICHEN_NAMES, wholeSecondIsoNow, type BirthForm } from '../lib/v2Birth';
import { UiButton, UiNotice } from './ui';

const props = defineProps<{
  selectedDate?: string;
  activeBirth?: BirthForm | null;
}>();

function initialDt(date?: string, time?: string): string {
  const d = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date().toISOString().slice(0, 10);
  const t = time && /^\d{2}:\d{2}/.test(time) ? time.slice(0, 5) : '12:00';
  return `${d}T${t}`;
}

const kind = ref<'solar-term' | 'moon-phase' | 'time-scales' | 'true-solar' | 'solar-illumination'>('solar-term');
const yearInput = ref(props.selectedDate ? Number(props.selectedDate.slice(0, 4)) || new Date().getFullYear() : new Date().getFullYear());
const dateTimeLocal = ref(initialDt(props.selectedDate, props.activeBirth?.time));
const longitude = ref(props.activeBirth?.longitude || '116.4074');
const latitude = ref(props.activeBirth?.latitude || '39.9042');
const timezone = ref(Number(props.activeBirth?.timezone) || 8);

const loading = ref(false);
const errorText = ref('');
const v2Result = ref<V2CalculateResult | null>(null);
let reqSeq = 0;

function parseLocalDt() {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(dateTimeLocal.value);
  if (!match) throw new Error('请输入完整日期与时间。');
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
    second: 0,
  };
}

async function runCalendarCalc() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    let calendar: Record<string, unknown>;
    if (kind.value === 'solar-term') {
      calendar = { kind: 'solar-term', year: Number(yearInput.value) };
    } else if (kind.value === 'moon-phase') {
      const dt = parseLocalDt();
      const utc = new Date(Date.UTC(dt.year, dt.month - 1, dt.day, dt.hour - timezone.value, dt.minute, 0));
      calendar = { kind: 'moon-phase', at: wholeSecondIsoNow(utc) };
    } else if (kind.value === 'time-scales') {
      const dt = parseLocalDt();
      calendar = { kind: 'time-scales', time: { ...dt, timezone: timezone.value } };
    } else if (kind.value === 'true-solar') {
      const dt = parseLocalDt();
      calendar = { kind: 'true-solar', birth: { ...dt, timezone: timezone.value }, longitude: Number(longitude.value) };
    } else {
      const dt = parseLocalDt();
      calendar = {
        kind: 'solar-illumination',
        time: { ...dt, timezone: timezone.value },
        latitude: Number(latitude.value),
        longitude: Number(longitude.value),
      };
    }
    const res = await runV2('calendar', { calendar });
    if (seq === reqSeq) v2Result.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '历算查询失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

watch(() => props.selectedDate, (next) => {
  if (!next || !/^\d{4}-\d{2}-\d{2}$/.test(next)) return;
  yearInput.value = Number(next.slice(0, 4)) || yearInput.value;
  dateTimeLocal.value = initialDt(next, dateTimeLocal.value.slice(11, 16));
  void runCalendarCalc();
});

watch(() => props.activeBirth, (b) => {
  if (!b) return;
  if (b.longitude) longitude.value = b.longitude;
  if (b.latitude) latitude.value = b.latitude;
  if (b.timezone && Number.isFinite(Number(b.timezone))) timezone.value = Number(b.timezone);
});

watch(kind, () => {
  void runCalendarCalc();
}, { immediate: true });

const calData = computed<Record<string, any> | null>(() => {
  return (v2Result.value?.data as Record<string, any> | undefined)?.result || null;
});

function formatUtcPlus8(iso?: string) {
  if (!iso) return '—';
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return iso;
  return new Date(ms + 8 * 3_600_000).toISOString().slice(0, 19).replace('T', ' ');
}
</script>

<template>
  <div class="v2-calendar-astro">
    <div class="cal-form">
      <label><span>计算项目</span>
        <select v-model="kind">
          <option value="solar-term">24节气交节</option>
          <option value="moon-phase">月相朔望</option>
          <option value="true-solar">真太阳时</option>
          <option value="solar-illumination">日出日落方位</option>
          <option value="time-scales">儒略日与力学时</option>
        </select>
      </label>
      <label v-if="kind === 'solar-term'"><span>年份</span><input v-model.number="yearInput" type="number" min="1900" max="2199"></label>
      <template v-else>
        <label><span>日期时间</span><input v-model="dateTimeLocal" type="datetime-local"></label>
        <label><span>时区(UTC+)</span><input v-model.number="timezone" type="number" step="0.5" min="-12" max="14"></label>
        <label v-if="kind === 'true-solar' || kind === 'solar-illumination'"><span>经度</span><input v-model="longitude" type="text"></label>
        <label v-if="kind === 'solar-illumination'"><span>纬度</span><input v-model="latitude" type="text"></label>
      </template>
      <div class="cal-actions">
        <UiButton variant="secondary" :disabled="loading" @click="runCalendarCalc">
          {{ loading ? '计算中' : '刷新历算' }}
        </UiButton>
      </div>
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <div v-if="calData" class="cal-result">
      <div v-if="calData.kind === 'solar-term'" class="cal-terms-grid">
        <div v-for="t in calData.terms || []" :key="t.index" class="cal-term-card">
          <strong>{{ t.name }}</strong>
          <small>{{ formatUtcPlus8(t.utcDateTime) }} (北京)</small>
        </div>
      </div>

      <div v-else-if="calData.kind === 'moon-phase'" class="cal-kv-grid">
        <div><span>月相名称</span><strong>{{ calData.eightPhaseName || '—' }}（{{ calData.waxing ? '盈' : '亏' }}）</strong></div>
        <div><span>被照亮比例</span><strong>{{ ((calData.illuminationFraction || 0) * 100).toFixed(1) }}%</strong></div>
        <div><span>月龄</span><strong>约 {{ (calData.approximateMoonAgeDays || 0).toFixed(1) }} 天</strong></div>
        <div><span>黄经差角</span><strong>{{ (calData.phaseAngleDegrees || 0).toFixed(2) }}°</strong></div>
        <div v-if="calData.previousPrincipalPhase"><span>上一主相</span><strong>{{ calData.previousPrincipalPhase.name }} · {{ formatUtcPlus8(calData.previousPrincipalPhase.utcDateTime) }}</strong></div>
        <div v-if="calData.nextPrincipalPhase"><span>下一主相</span><strong>{{ calData.nextPrincipalPhase.name }} · {{ formatUtcPlus8(calData.nextPrincipalPhase.utcDateTime) }}</strong></div>
      </div>

      <div v-else-if="calData.kind === 'true-solar'" class="cal-kv-grid">
        <div><span>平太阳时</span><strong>{{ (calData.localDateTime || '').replace('T', ' ') }}</strong></div>
        <div><span>真太阳时</span><strong>{{ (calData.trueSolarDateTime || '').replace('T', ' ') }}</strong></div>
        <div><span>对应时辰</span><strong>{{ SHICHEN_NAMES[calData.shichenIndex ?? 0] || '—' }}</strong></div>
        <div><span>总修正</span><strong>{{ calData.correction?.totalMinutes?.toFixed(1) ?? '—' }} 分钟</strong></div>
      </div>

      <div v-else-if="calData.kind === 'solar-illumination'" class="cal-kv-grid">
        <div><span>日出 / 日落</span><strong>{{ formatUtcPlus8(calData.sunriseSunset?.sunriseUtcDateTime).slice(11, 16) }} / {{ formatUtcPlus8(calData.sunriseSunset?.sunsetUtcDateTime).slice(11, 16) }}</strong></div>
        <div><span>白昼时长</span><strong>{{ calData.daylight?.durationHours?.toFixed(2) ?? '—' }} 小时</strong></div>
        <div><span>太阳高度角</span><strong>{{ calData.sun?.altitudeDegrees?.toFixed(2) ?? '—' }}°</strong></div>
        <div><span>太阳方位角</span><strong>{{ calData.sun?.azimuthDegrees?.toFixed(2) ?? '—' }}°</strong></div>
      </div>

      <div v-else-if="calData.kind === 'time-scales'" class="cal-kv-grid">
        <div><span>UTC 时刻</span><strong>{{ formatUtcPlus8(calData.utcDateTime) }} UTC</strong></div>
        <div><span>儒略日 (UTC)</span><strong>{{ calData.julianDayUtc?.toFixed(6) ?? '—' }}</strong></div>
        <div><span>力学时 (TT)</span><strong>{{ calData.approximateJulianDayTt?.toFixed(6) ?? '—' }}</strong></div>
        <div><span>ΔT 修正</span><strong>{{ calData.deltaTSeconds?.toFixed(2) ?? '—' }} 秒</strong></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.v2-calendar-astro { display: grid; gap: 12px; }
.cal-form { align-items: end; display: grid; gap: 8px 12px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.cal-form label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.cal-form select,
.cal-form input { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.cal-actions { display: flex; align-items: flex-end; }
.cal-terms-grid { display: grid; gap: 6px; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); }
.cal-term-card { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: grid; gap: 2px; padding: 8px 10px; font-size: var(--ds-text-xs); }
.cal-kv-grid { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); }
.cal-kv-grid > div { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: grid; gap: 3px; padding: 8px 10px; font-size: var(--ds-text-xs); }
.cal-kv-grid span { color: var(--ds-text-secondary); }
</style>
