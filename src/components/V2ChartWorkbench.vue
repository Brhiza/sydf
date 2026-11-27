<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import { HECAN_SYSTEMS, runMultiHecan, type HecanSystemId, type MultiHecanResult } from '../lib/multiHecan';
import { toV2AstroBirth, toV2BaziBirthOrRange, toV2QizhengBirth, type BirthForm } from '../lib/v2Birth';
import type { QizhengChartData } from '../lib/divination';
import ChatMarkdown from './ChatMarkdown.vue';
import QizhengChart from './QizhengChart.vue';
import V2QimenLifetimeView from './V2QimenLifetimeView.vue';
import V2RangeScanPanel from './V2RangeScanPanel.vue';
import V2ReportView from './V2ReportView.vue';
import { UiBadge, UiButton, UiNotice } from './ui';

export type WorkbenchTab =
  | 'bazi'
  | 'ziwei'
  | 'astrolabe'
  | 'qizheng'
  | 'qimen-lifetime'
  | 'hecan';

const props = withDefaults(defineProps<{
  birth: BirthForm;
  initialTab?: string;
  displayLevel?: 'basic' | 'beginner' | 'master';
}>(), {
  displayLevel: 'beginner',
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result?: V2CalculateResult }];
}>();

const VALID_TABS: ReadonlyArray<WorkbenchTab> = ['bazi', 'ziwei', 'astrolabe', 'qizheng', 'qimen-lifetime', 'hecan'];
function normalizeTab(tab?: string): WorkbenchTab {
  if (tab && (VALID_TABS as ReadonlyArray<string>).includes(tab)) return tab as WorkbenchTab;
  if (tab === 'minglu' || tab === 'bazi-ziwei') return 'hecan';
  return 'bazi';
}

const activeTab = ref<WorkbenchTab>(normalizeTab(props.initialTab));
const loading = ref(false);
const errorText = ref('');
let reqSeq = 0;

// ── 八字状态 ──
const baziResult = ref<V2CalculateResult | null>(null);
const baziFlowDate = ref(new Date().toISOString().slice(0, 10));
const baziTimelineYear = ref(new Date().getFullYear());
const baziDailyPreset = ref<'none' | 'week' | 'month'>('none');

// ── 紫微状态 ──
const ziweiResult = ref<V2CalculateResult | null>(null);
const ziweiRefDate = ref(new Date().toISOString().slice(0, 10));
const ziweiDailyPreset = ref<'none' | 'week' | 'month'>('none');
const selectedCandidateIdx = ref(0);

// ── 星盘状态 ──
const astroResult = ref<V2CalculateResult | null>(null);
const astroTechniques = ref<Array<'transit' | 'solar-return' | 'secondary' | 'solar-arc'>>(['transit']);
const astroFlowYear = ref(new Date().getFullYear());
const showAstroRange = ref(false);

// ── 七政状态 ──
const qizhengResult = ref<V2CalculateResult | null>(null);
const qizhengFlowKind = ref<'none' | 'year' | 'month' | 'day'>('year');
const qizhengFlowYear = ref(new Date().getFullYear());
const qizhengPeriodEvents = ref(false);
const showQizhengRange = ref(false);

// ── 综合合参 ──
const hecanSystems = ref<HecanSystemId[]>(['bazi', 'ziwei']);
const hecanFlowYear = ref<number>(new Date().getFullYear());
const hecanSitMountain = ref('');
const hecanResult = ref<MultiHecanResult | null>(null);
const hecanCopied = ref(false);

watch(() => props.initialTab, (tab) => {
  if (tab) activeTab.value = normalizeTab(tab);
});

const birthKey = computed(() => JSON.stringify([
  props.birth.date,
  props.birth.dateType,
  props.birth.isLeapMonth,
  props.birth.time,
  props.birth.clockKind,
  props.birth.shichenIndex,
  props.birth.rangeStart,
  props.birth.rangeEnd,
  props.birth.gender,
  props.birth.timeBasis,
  props.birth.longitude,
  props.birth.latitude,
  props.birth.timezone,
  props.birth.timeZoneId,
  props.birth.applyChinaDst,
]));

watch(birthKey, () => {
  baziResult.value = null;
  ziweiResult.value = null;
  astroResult.value = null;
  qizhengResult.value = null;
  hecanResult.value = null;
  selectedCandidateIdx.value = 0;
});

const isExactBirth = computed(() => (props.birth.clockKind ?? 'exact') === 'exact');

async function computeBazi(referenceDateOverride?: string) {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const birthPayload = toV2BaziBirthOrRange(props.birth);
    const refStr = referenceDateOverride ?? baziFlowDate.value;
    const refIso = isExactBirth.value && refStr ? `${refStr}T12:00:00+08:00` : undefined;
    const res = await runV2('bazi', {
      question: '请综合解读本命四柱格局、喜用神与岁运节奏。',
      gender: props.birth.gender,
      ...birthPayload,
      ...(refIso ? { referenceTime: refIso } : {}),
      ...(isExactBirth.value ? { timelineYear: Number(baziTimelineYear.value) } : {}),
      ...(isExactBirth.value && baziDailyPreset.value !== 'none'
        ? { dailyRange: { preset: baziDailyPreset.value, anchorDate: refStr || new Date().toISOString().slice(0, 10) } }
        : {}),
      prompt: { detailMode: 'compact', ...(refIso ? { scope: 'full' } : { scope: 'natal' }) },
    });
    if (seq === reqSeq) baziResult.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '八字排盘失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

async function computeZiwei() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const normalized = props.birth.clockKind === 'range'
      ? { ...props.birth, clockKind: 'unknown' as const }
      : props.birth;
    const birthPayload = toV2BaziBirthOrRange(normalized);
    const exact = (normalized.clockKind ?? 'exact') === 'exact';
    const res = await runV2('ziwei', {
      question: '请解析紫微本命十二宫、四化飞星与岁运重点。',
      gender: normalized.gender,
      ...birthPayload,
      ...(exact && ziweiRefDate.value ? { referenceTime: `${ziweiRefDate.value}T12:00:00+08:00` } : {}),
      ...(exact && ziweiDailyPreset.value !== 'none'
        ? { dailyRange: { preset: ziweiDailyPreset.value, anchorDate: ziweiRefDate.value || new Date().toISOString().slice(0, 10) } }
        : {}),
      prompt: {
        ...(exact ? { scope: 'full' } : { scope: 'origin', candidateIndex: selectedCandidateIdx.value }),
      },
    });
    if (seq === reqSeq) ziweiResult.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '紫微排盘失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

async function computeAstrolabe() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const res = await runV2('astrolabe', {
      question: '请解析本命行星宫位、相位格局与当期推运趋势。',
      birth: toV2AstroBirth(props.birth),
      flow: {
        reference: { kind: 'year', year: Number(astroFlowYear.value) },
        techniques: astroTechniques.value.length ? astroTechniques.value : ['transit'],
      },
      prompt: { eventDetail: 'summary' },
    });
    if (seq === reqSeq) astroResult.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '西洋星盘排盘失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

async function computeQizheng() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const hasFlow = qizhengFlowKind.value !== 'none';
    const flow = qizhengFlowKind.value === 'year'
      ? { kind: 'year', year: Number(qizhengFlowYear.value) }
      : qizhengFlowKind.value === 'month'
        ? { kind: 'month', year: Number(qizhengFlowYear.value), month: new Date().getMonth() + 1 }
        : qizhengFlowKind.value === 'day'
          ? { kind: 'day', year: Number(qizhengFlowYear.value), month: new Date().getMonth() + 1, day: new Date().getDate() }
          : undefined;

    const res = await runV2('qizheng', {
      question: '请解析七政四余命身十二宫、星曜恩难与行限流曜。',
      birth: toV2QizhengBirth(props.birth),
      ...(hasFlow ? { gender: props.birth.gender, flow, periodEvents: qizhengPeriodEvents.value } : {}),
      prompt: { scope: hasFlow ? 'full' : 'natal' },
    });
    if (seq === reqSeq) qizhengResult.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '七政四余排盘失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

async function computeHecan() {
  const seq = ++reqSeq;
  loading.value = true;
  errorText.value = '';
  try {
    const res = await runMultiHecan({
      birth: props.birth,
      systems: hecanSystems.value,
      question: '请综合合参各所选体系的强弱重心、感情事业信号与共同时间窗口。',
      flowYear: Number(hecanFlowYear.value),
      sitMountain: hecanSitMountain.value.trim() || undefined,
    });
    if (seq === reqSeq) hecanResult.value = res;
  } catch (err) {
    if (seq === reqSeq) errorText.value = err instanceof Error ? err.message : '多盘合参计算失败。';
  } finally {
    if (seq === reqSeq) loading.value = false;
  }
}

watch(
  [activeTab, birthKey],
  ([tab]) => {
    errorText.value = '';
    if (tab === 'bazi' && !baziResult.value) void computeBazi();
    else if (tab === 'ziwei' && !ziweiResult.value) void computeZiwei();
    else if (tab === 'astrolabe' && !astroResult.value) void computeAstrolabe();
    else if (tab === 'qizheng' && !qizhengResult.value) void computeQizheng();
    else if (tab === 'hecan' && !hecanResult.value) void computeHecan();
  },
  { immediate: true },
);

function toggleAstroTech(tech: 'transit' | 'solar-return' | 'secondary' | 'solar-arc') {
  astroTechniques.value = astroTechniques.value.includes(tech)
    ? (astroTechniques.value.length > 1 ? astroTechniques.value.filter((t) => t !== tech) : astroTechniques.value)
    : [...astroTechniques.value, tech];
  void computeAstrolabe();
}

function toggleHecanSystem(id: HecanSystemId) {
  if (hecanSystems.value.includes(id)) {
    if (hecanSystems.value.length > 2) {
      hecanSystems.value = hecanSystems.value.filter((s) => s !== id);
    }
  } else {
    hecanSystems.value = [...hecanSystems.value, id];
  }
}

// ── 八字可视化映射 ──
const WUXING_CLASS_MAP: Record<string, string> = {
  甲: 'is-wood', 乙: 'is-wood', 寅: 'is-wood', 卯: 'is-wood', 木: 'is-wood',
  丙: 'is-fire', 丁: 'is-fire', 巳: 'is-fire', 午: 'is-fire', 火: 'is-fire',
  戊: 'is-earth', 己: 'is-earth', 辰: 'is-earth', 戌: 'is-earth', 丑: 'is-earth', 未: 'is-earth', 土: 'is-earth',
  庚: 'is-metal', 辛: 'is-metal', 申: 'is-metal', 酉: 'is-metal', 金: 'is-metal',
  壬: 'is-water', 癸: 'is-water', 亥: 'is-water', 子: 'is-water', 水: 'is-water',
};

function wxClass(char?: string): string {
  if (!char) return 'is-neutral';
  const last = char.length > 1 ? char.slice(-1) : char;
  return WUXING_CLASS_MAP[char] || WUXING_CLASS_MAP[last] || 'is-neutral';
}

const baziChart = computed(() => baziResult.value?.data?.chart || null);
const baziUnknown = computed(() => baziResult.value?.data?.unknown || null);
const baziCycles = computed(() => baziResult.value?.data?.fortune?.cycles || []);
const baziLocated = computed(() => baziResult.value?.data?.located || null);

const baziColumns = computed(() => {
  const chart = baziChart.value;
  if (!chart?.pillars) return [] as Array<{
    key: string;
    label: string;
    tenGod: string;
    gan: string;
    zhi: string;
    hidden: Array<{ stem: string; tenGod: string }>;
    naYin: string;
    lifeStage: string;
    voidBranches: string[];
    shensha: string[];
    isFortuneStart?: boolean;
  }>;

  const ssMap: Record<string, string[]> = { year: [], month: [], day: [], hour: [] };
  for (const entry of chart.shensha?.entries || []) {
    if (Array.isArray(entry.matchedPillars)) {
      for (const pos of entry.matchedPillars) {
        if (ssMap[pos] && entry.name) ssMap[pos].push(entry.name);
      }
    }
  }

  const baseKeys = [
    { key: 'year', label: '年柱' },
    { key: 'month', label: '月柱' },
    { key: 'day', label: '日柱' },
    { key: 'hour', label: '时柱' },
  ] as const;

  const cols: Array<any> = baseKeys.map(({ key, label }) => {
    const p = chart.pillars[key] || {};
    return {
      key,
      label,
      tenGod: key === 'day' ? '日主' : (p.tenGod || '—'),
      gan: p.gan || '',
      zhi: p.zhi || '',
      hidden: Array.isArray(p.hiddenStems) ? p.hiddenStems : [],
      naYin: p.naYin || '—',
      lifeStage: p.lifeStage || '—',
      voidBranches: Array.isArray(p.voidBranches) ? p.voidBranches : [],
      shensha: ssMap[key] || [],
    };
  });

  const loc = baziLocated.value;
  if (loc) {
    const fortuneEntries = [
      loc.cycle?.pillar ? { key: 'dayun', label: '大运', pillar: loc.cycle.pillar, first: true } : null,
      loc.flowYear?.pillar ? { key: 'liunian', label: '流年', pillar: loc.flowYear.pillar, first: !loc.cycle?.pillar } : null,
      loc.month?.pillar ? { key: 'liuyue', label: '流月', pillar: loc.month.pillar, first: false } : null,
    ].filter((x): x is { key: string; label: string; pillar: any; first: boolean } => Boolean(x));

    for (const item of fortuneEntries) {
      const p = item.pillar;
      cols.push({
        key: item.key,
        label: item.label,
        tenGod: p.tenGod || '—',
        gan: p.gan || '',
        zhi: p.zhi || '',
        hidden: Array.isArray(p.hiddenStems) ? p.hiddenStems : [],
        naYin: p.naYin || '—',
        lifeStage: p.lifeStage || '—',
        voidBranches: Array.isArray(p.voidBranches) ? p.voidBranches : [],
        shensha: [],
        isFortuneStart: item.first,
      });
    }
  }
  return cols;
});

function selectCycle(cycle: any) {
  const mid = cycle.startTimestamp + Math.floor((cycle.endTimestamp - cycle.startTimestamp) / 2);
  const d = new Date(mid + 8 * 3_600_000).toISOString().slice(0, 10);
  baziFlowDate.value = d;
  void computeBazi(d);
}

// ── 紫微映射（兼容精确时刻 + 未知/模糊时段候选）──
const ZIWEI_GRID_ORDER: ReadonlyArray<number | 'center' | 'center-skip'> = [
  3, 4, 5, 6,
  2, 'center', 'center-skip', 7,
  1, 'center-skip', 'center-skip', 8,
  0, 11, 10, 9,
];

const ziweiCandidates = computed<Array<Record<string, any>>>(() => {
  const data = ziweiResult.value?.data as Record<string, any> | undefined;
  const list = data?.unknown?.candidates ?? data?.candidates;
  return Array.isArray(list) ? list : [];
});

const ziweiNatal = computed(() => {
  const data = ziweiResult.value?.data as Record<string, any> | undefined;
  if (data?.natal) return data.natal;
  const picked = ziweiCandidates.value[selectedCandidateIdx.value];
  return picked?.chart?.natal || picked?.natal || null;
});

// ── 西洋星盘 SVG 映射 ──
const ZODIAC_SIGNS = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'];
const ZODIAC_SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
const PLANET_SYMBOLS: Record<string, string> = {
  sun: '☉', moon: '☽', mercury: '☿', venus: '♀', mars: '♂',
  jupiter: '♃', saturn: '♄', uranus: '♅', neptune: '♆', pluto: '♇',
  chiron: '⚷', ceres: '⚳', pallas: '⚴', juno: '⚵', vesta: '⚶',
  true_node: '☊', south_node: '☋', true_lilith: '⚸', fortune: '⊗',
};
const AXIS_SHORT: Record<string, string> = { asc: 'ASC', desc: 'DSC', mc: 'MC', ic: 'IC' };
const ASPECT_COLORS: Record<string, string> = {
  conjunction: '#9675b7',
  trine: '#6f9b9a',
  sextile: '#6f9b9a',
  square: '#b8839c',
  opposition: '#b8839c',
};

const astroData = computed<Record<string, any> | null>(() => {
  const d = astroResult.value?.data as Record<string, any> | undefined;
  return d?.points && d?.houses ? d : null;
});

const astroAllPoints = computed<Array<Record<string, any>>>(() => {
  if (!astroData.value) return [];
  return [...(astroData.value.points || []), ...(astroData.value.derived || [])];
});

const astroAscLon = computed(() => {
  const asc = astroData.value?.angles?.find((a: any) => a.id === 'asc');
  return asc?.longitude ?? astroData.value?.houses?.[0]?.longitude ?? 0;
});

function astroPolar(lon: number, radius: number) {
  const rad = ((astroAscLon.value - lon + 180) * Math.PI) / 180;
  return { x: 250 + radius * Math.cos(rad), y: 250 + radius * Math.sin(rad) };
}

function astroHouseMidLon(index: number) {
  const houses = astroData.value?.houses || [];
  const cur = houses[index]?.longitude ?? index * 30;
  const next = houses[(index + 1) % houses.length]?.longitude ?? cur + 30;
  const span = (next - cur + 360) % 360 || 30;
  return (cur + span / 2) % 360;
}

function astroPlanetRadius(index: number) {
  return 168 + (index % 3) * 17;
}

function formatDegree(degInSign?: number, sign?: string) {
  if (degInSign === undefined) return '—';
  const deg = Math.floor(degInSign);
  const min = Math.floor((degInSign - deg) * 60);
  return `${sign || ''} ${deg}°${String(min).padStart(2, '0')}′`;
}

const astroWheelPoints = computed(() => {
  const coreIds = new Set(['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'chiron', 'true_node']);
  return astroAllPoints.value.filter((p) => coreIds.has(p.id));
});

const astroPointMap = computed(() => {
  const map = new Map<string, any>();
  for (const p of astroAllPoints.value) map.set(p.id, p);
  return map;
});

const astroMajorAspects = computed(() => {
  const list = astroData.value?.aspects || [];
  return list
    .filter((a: any) => a.type in ASPECT_COLORS && astroPointMap.value.has(a.first) && astroPointMap.value.has(a.second))
    .slice(0, 16);
});

const astroSupportingPlanets = computed(() => {
  const roles = [
    { id: 'mercury', meaning: '思考沟通' },
    { id: 'venus', meaning: '关系审美' },
    { id: 'mars', meaning: '行动方式' },
    { id: 'jupiter', meaning: '成长扩张' },
    { id: 'saturn', meaning: '责任课题' },
  ];
  return roles.flatMap((r) => {
    const pt = astroPointMap.value.get(r.id);
    return pt ? [{ point: pt, meaning: r.meaning }] : [];
  });
});

// ── 七政映射 ──
const qizhengBoardData = computed<QizhengChartData | null>(() => {
  const data = qizhengResult.value?.data as Record<string, any> | undefined;
  if (!data?.twelvePalaces) return null;
  return {
    ...data,
    kind: 'qizheng',
    birth: {
      name: props.birth.name || '未命名',
      gender: props.birth.gender,
      date: props.birth.date,
      time: props.birth.time || '12:00',
      locationName: props.birth.locationName || '北京',
    },
    calendar: {
      solar: `${props.birth.date} ${props.birth.time || '12:00'}`,
      lunar: '',
      ganzhi: '',
      shichen: '',
      jieqi: '',
    },
  } as QizhengChartData;
});

async function copyHecanText() {
  if (!hecanResult.value?.combinedPrompt || typeof navigator === 'undefined' || !navigator.clipboard) return;
  await navigator.clipboard.writeText(hecanResult.value.combinedPrompt);
  hecanCopied.value = true;
  window.setTimeout(() => { hecanCopied.value = false; }, 1600);
}
</script>

<template>
  <div class="v2-chart-workbench">
    <nav class="wb-tabs" aria-label="命盘体系切换">
      <button
        v-for="tab in [
          { id: 'bazi', label: '八字' },
          { id: 'ziwei', label: '紫微' },
          { id: 'astrolabe', label: '星盘' },
          { id: 'qizheng', label: '七政' },
          { id: 'qimen-lifetime', label: '奇门终身' },
          { id: 'hecan', label: '综合合参' },
        ]"
        :key="tab.id"
        type="button"
        class="wb-tab-btn"
        :class="{ active: activeTab === tab.id }"
        @click="activeTab = tab.id as WorkbenchTab"
      >
        {{ tab.label }}
      </button>
    </nav>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <!-- ═══ 八字 ═══ -->
    <section v-if="activeTab === 'bazi'" class="wb-panel">
      <div v-if="isExactBirth" class="wb-toolbar">
        <label><span>岁运日期</span><input v-model="baziFlowDate" type="date"></label>
        <label><span>流月年</span><input v-model.number="baziTimelineYear" type="number" min="1900" max="2199"></label>
        <label><span>流日</span>
          <select v-model="baziDailyPreset">
            <option value="none">不展开</option>
            <option value="week">未来7天</option>
            <option value="month">整月流日</option>
          </select>
        </label>
        <UiButton variant="secondary" :disabled="loading" @click="computeBazi()">
          {{ loading ? '更新中' : '更新岁运' }}
        </UiButton>
      </div>

      <template v-if="baziChart">
        <section class="bazi-overview" aria-label="命局概览">
          <header class="bazi-overview-head">
            <div class="bazi-overview-identity">
              <strong>{{ birth.gender === 'male' ? '男命' : '女命' }} · {{ baziChart.pillars?.day?.gan }}日主</strong>
              <span>{{ baziChart.pillars?.day?.stemElement }} · {{ baziChart.extraPalaces?.mingGong?.ganZhi ? `命宫 ${baziChart.extraPalaces.mingGong.ganZhi}` : '' }} {{ baziChart.extraPalaces?.shenGong?.ganZhi ? `· 身宫 ${baziChart.extraPalaces.shenGong.ganZhi}` : '' }}</span>
            </div>
            <div class="bazi-overview-calendar">
              <strong>{{ birth.date }} · {{ birth.time || '时辰待定' }}</strong>
              <span v-if="baziChart.extraPalaces?.taiYuan?.ganZhi">胎元 {{ baziChart.extraPalaces.taiYuan.ganZhi }} · 胎息 {{ baziChart.extraPalaces.taiXi?.ganZhi || '—' }}</span>
            </div>
            <div class="bazi-overview-keyfacts">
              <span>旺衰 <b>{{ baziChart.strength?.status || '—' }}</b></span>
              <span>格局 <b>{{ baziChart.ordinaryPattern?.candidate || '—' }}</b></span>
              <span>喜用 <b>{{ (baziChart.usefulGod?.favorableWuxing || []).join(' ') || '待裁' }}</b></span>
            </div>
          </header>
        </section>

        <div class="bazi-table bazi-extended-table" :style="{ '--bazi-column-count': String(baziColumns.length) }" aria-label="命式与岁运">
          <div class="bazi-row bazi-row-label">
            <span>盘柱</span>
            <strong v-for="col in baziColumns" :key="`h-${col.key}`" class="bazi-column-heading" :class="{ 'is-fortune-start': col.isFortuneStart }">
              <span>{{ col.label }}</span>
            </strong>
          </div>
          <div class="bazi-row bazi-row-pillar">
            <span>干支</span>
            <strong v-for="col in baziColumns" :key="`p-${col.key}`" class="bazi-pillar-cell" :class="{ 'is-fortune-start': col.isFortuneStart }">
              <small>{{ col.tenGod }}</small>
              <span v-if="col.gan && col.zhi" class="bazi-pillar-ganzhi">
                <b class="bazi-wuxing" :class="wxClass(col.gan)">{{ col.gan }}</b>
                <b class="bazi-wuxing" :class="wxClass(col.zhi)">{{ col.zhi }}</b>
              </span>
              <span v-else>—</span>
            </strong>
          </div>
          <div class="bazi-row bazi-row-detail bazi-row-hidden-stems">
            <span>藏干</span>
            <strong v-for="col in baziColumns" :key="`cg-${col.key}`" class="bazi-stacked-values" :class="{ 'is-fortune-start': col.isFortuneStart }">
              <template v-if="col.hidden.length">
                <span v-for="(h, idx) in col.hidden" :key="`${col.key}-${h.stem}-${idx}`" class="bazi-hidden-pair">
                  <b class="bazi-wuxing" :class="wxClass(h.stem)">{{ h.stem }}</b>
                  <em>{{ h.tenGod }}</em>
                </span>
              </template>
              <em v-else>—</em>
            </strong>
          </div>
          <div class="bazi-row bazi-row-detail">
            <span>纳音</span>
            <strong v-for="col in baziColumns" :key="`ny-${col.key}`" :class="{ 'is-fortune-start': col.isFortuneStart }">
              <span class="bazi-wuxing bazi-nayin-value" :class="wxClass(col.naYin)">{{ col.naYin }}</span>
            </strong>
          </div>
          <div class="bazi-row bazi-row-detail">
            <span>长生</span>
            <strong v-for="col in baziColumns" :key="`ls-${col.key}`" :class="{ 'is-fortune-start': col.isFortuneStart }">{{ col.lifeStage }}</strong>
          </div>
          <div class="bazi-row bazi-row-detail">
            <span>空亡</span>
            <strong v-for="col in baziColumns" :key="`kw-${col.key}`" :class="{ 'is-fortune-start': col.isFortuneStart }">{{ col.voidBranches.join(' ') || '—' }}</strong>
          </div>
          <div v-if="baziColumns.some((c) => c.shensha.length)" class="bazi-row bazi-row-shensha">
            <span>神煞</span>
            <strong v-for="col in baziColumns" :key="`ss-${col.key}`" class="bazi-stacked-values" :class="{ 'is-fortune-start': col.isFortuneStart }">
              <template v-if="col.shensha.length">
                <span v-for="(sName, i) in col.shensha.slice(0, 6)" :key="`${col.key}-ss-${i}`">{{ sName }}</span>
              </template>
              <em v-else>—</em>
            </strong>
          </div>
        </div>

        <div v-if="baziChart.usefulGod" class="useful-box">
          <div><strong>喜用五行：</strong>{{ (baziChart.usefulGod.favorableWuxing || []).join('、') || '待裁' }} ｜ <strong>避忌：</strong>{{ (baziChart.usefulGod.unfavorableWuxing || []).join('、') || '—' }}</div>
          <div v-if="baziChart.usefulGod.climateReferenceOrder?.length"><strong>调候参考：</strong>{{ baziChart.usefulGod.climateReferenceOrder.join(' → ') }}</div>
          <div v-if="baziChart.usefulGod.tradeoffAnalysis?.synthesis"><strong>取用权衡：</strong>{{ baziChart.usefulGod.tradeoffAnalysis.synthesis }}</div>
        </div>

        <div v-if="baziCycles.length" class="cycles-row">
          <button
            v-for="cycle in baziCycles"
            :key="cycle.index"
            type="button"
            class="cycle-chip"
            :class="{ active: baziLocated?.cycle?.index === cycle.index }"
            @click="selectCycle(cycle)"
          >
            <b><span class="bazi-wuxing" :class="wxClass(cycle.ganZhi?.slice(0, 1))">{{ cycle.ganZhi?.slice(0, 1) }}</span><span class="bazi-wuxing" :class="wxClass(cycle.ganZhi?.slice(1, 2))">{{ cycle.ganZhi?.slice(1, 2) }}</span></b>
            <small>{{ new Date(cycle.startTimestamp + 8 * 3_600_000).getUTCFullYear() }}年</small>
          </button>
        </div>

        <V2ReportView
          :v2-result="baziResult"
          method-kind="bazi"
          :display-level="displayLevel"
          @update:v2-result="baziResult = $event"
          @ask-ai="emit('ask-ai', $event)"
        />
      </template>

      <template v-else-if="baziUnknown">
        <div class="useful-box">
          <strong>多时段候选（{{ baziUnknown.segments?.length || 0 }} 个变化区间）</strong>
          <ul class="seg-list">
            <li v-for="(seg, idx) in baziUnknown.segments || []" :key="idx">
              {{ seg.pillars?.year?.ganZhi }} {{ seg.pillars?.month?.ganZhi }} {{ seg.pillars?.day?.ganZhi }} {{ seg.pillars?.hour?.ganZhi }}
              （{{ seg.ordinaryPattern?.candidate }} · {{ seg.strength?.status }}）
            </li>
          </ul>
        </div>
        <V2ReportView
          :v2-result="baziResult"
          method-kind="bazi"
          :display-level="displayLevel"
          @update:v2-result="baziResult = $event"
          @ask-ai="emit('ask-ai', $event)"
        />
      </template>
    </section>

    <!-- ═══ 紫微 ═══ -->
    <section v-if="activeTab === 'ziwei'" class="wb-panel">
      <div class="wb-toolbar">
        <label v-if="isExactBirth"><span>运限日期</span><input v-model="ziweiRefDate" type="date"></label>
        <label v-if="isExactBirth"><span>流日</span>
          <select v-model="ziweiDailyPreset">
            <option value="none">不展开</option>
            <option value="week">未来7天</option>
            <option value="month">整月流日</option>
          </select>
        </label>
        <label v-if="ziweiCandidates.length"><span>候选盘</span>
          <select v-model.number="selectedCandidateIdx">
            <option v-for="(c, i) in ziweiCandidates" :key="i" :value="i">
              候选 {{ i + 1 }}{{ c.startIso ? ` (${c.startIso.slice(11, 16)}~${(c.endIso || '').slice(11, 16)})` : '' }}
            </option>
          </select>
        </label>
        <UiButton variant="secondary" :disabled="loading" @click="computeZiwei">
          {{ loading ? '更新中' : '更新运限' }}
        </UiButton>
      </div>

      <template v-if="ziweiNatal">
        <div class="zw-ring">
          <template v-for="(cell, idx) in ZIWEI_GRID_ORDER" :key="idx">
            <div v-if="cell === 'center'" class="zw-center">
              <strong>{{ birth.name || '紫微命盘' }}</strong>
              <span>{{ ziweiNatal.fiveElementsClass }} · 命宫 {{ ziweiNatal.soulBranch }} · 身宫 {{ ziweiNatal.bodyBranch }}</span>
              <small>命主 {{ ziweiNatal.soul }} ｜ 身主 {{ ziweiNatal.body }}</small>
              <small v-if="ziweiNatal.patterns?.length">格局：{{ ziweiNatal.patterns.slice(0, 4).map((p: any) => p.name).join('、') }}</small>
            </div>
            <template v-else-if="cell === 'center-skip'" />
            <article
              v-else
              class="zw-palace"
              :class="{ 'is-ming': ziweiNatal.palaces[cell]?.earthlyBranch === ziweiNatal.soulBranch, 'is-body': ziweiNatal.palaces[cell]?.isBodyPalace }"
            >
              <header>
                <strong>{{ ziweiNatal.palaces[cell]?.name }}</strong>
                <small>{{ ziweiNatal.palaces[cell]?.heavenlyStem }}{{ ziweiNatal.palaces[cell]?.earthlyBranch }}</small>
              </header>
              <div class="zw-stars">
                <span v-for="s in ziweiNatal.palaces[cell]?.majorStars || []" :key="s.name" class="major">
                  {{ s.name }}<em v-if="s.brightness">({{ s.brightness }})</em><b v-if="s.mutagen">化{{ s.mutagen }}</b>
                </span>
                <span v-for="s in ziweiNatal.palaces[cell]?.minorStars || []" :key="s.name" class="minor">
                  {{ s.name }}<b v-if="s.mutagen">化{{ s.mutagen }}</b>
                </span>
              </div>
              <footer v-if="ziweiNatal.palaces[cell]?.decadal?.range">
                <span>大限 {{ ziweiNatal.palaces[cell].decadal.range[0] }}–{{ ziweiNatal.palaces[cell].decadal.range[1] }}</span>
              </footer>
            </article>
          </template>
        </div>

        <V2ReportView
          :v2-result="ziweiResult"
          method-kind="ziwei"
          :display-level="displayLevel"
          @update:v2-result="ziweiResult = $event"
          @ask-ai="emit('ask-ai', $event)"
        />
      </template>
    </section>

    <!-- ═══ 西洋星盘 SVG ═══ -->
    <section v-if="activeTab === 'astrolabe'" class="wb-panel">
      <div class="wb-toolbar">
        <label><span>推运年份</span><input v-model.number="astroFlowYear" type="number" min="1900" max="2100"></label>
        <div class="tech-pills">
          <button
            v-for="t in [
              { id: 'transit', label: '行运' },
              { id: 'solar-return', label: '日返' },
              { id: 'secondary', label: '次限' },
              { id: 'solar-arc', label: '弧角' },
            ]"
            :key="t.id"
            type="button"
            class="cycle-chip"
            :class="{ active: astroTechniques.includes(t.id as any) }"
            @click="toggleAstroTech(t.id as any)"
          >
            {{ t.label }}
          </button>
        </div>
        <UiButton variant="secondary" :disabled="loading" @click="computeAstrolabe">
          {{ loading ? '计算中' : '更新星盘' }}
        </UiButton>
        <UiButton variant="secondary" @click="showAstroRange = !showAstroRange">生时校正</UiButton>
      </div>

      <V2RangeScanPanel
        v-if="showAstroRange"
        kind="astrolabe-range"
        :birth="birth"
        @ask-ai="emit('ask-ai', { ...$event })"
      />

      <template v-if="astroData">
        <div class="astro-chart-grid">
          <section class="astro-wheel-panel" aria-label="西洋占星本命盘">
            <div class="astro-wheel-heading"><span>本命盘</span><small>黄道 · 宫位 · 相位</small></div>
            <div class="astro-wheel">
              <svg class="astro-wheel-svg" viewBox="0 0 500 500" role="img" aria-label="标准星盘盘面">
                <circle class="astro-wheel-paper" cx="250" cy="250" r="236" />
                <circle class="astro-wheel-ring outer" cx="250" cy="250" r="228" />
                <circle class="astro-wheel-ring zodiac" cx="250" cy="250" r="205" />
                <circle class="astro-wheel-ring houses" cx="250" cy="250" r="151" />
                <circle class="astro-wheel-ring aspects" cx="250" cy="250" r="108" />

                <g class="astro-zodiac-boundaries">
                  <line
                    v-for="(sign, index) in ZODIAC_SIGNS"
                    :key="`sign-${sign}`"
                    :x1="astroPolar(index * 30, 205).x"
                    :y1="astroPolar(index * 30, 205).y"
                    :x2="astroPolar(index * 30, 228).x"
                    :y2="astroPolar(index * 30, 228).y"
                    :class="{ strong: index % 3 === 0 }"
                  />
                </g>

                <g class="astro-house-lines">
                  <line
                    v-for="h in astroData.houses"
                    :key="`hl-${h.house}`"
                    x1="250"
                    y1="250"
                    :x2="astroPolar(h.longitude, 151).x"
                    :y2="astroPolar(h.longitude, 151).y"
                    :class="{ angular: h.house === 1 || h.house === 4 || h.house === 7 || h.house === 10 }"
                  />
                </g>

                <g class="astro-axis-lines">
                  <line
                    v-for="ang in astroData.angles || []"
                    :key="`al-${ang.id}`"
                    x1="250"
                    y1="250"
                    :x2="astroPolar(ang.longitude, 228).x"
                    :y2="astroPolar(ang.longitude, 228).y"
                  />
                </g>

                <g class="astro-aspect-lines">
                  <line
                    v-for="(asp, i) in astroMajorAspects"
                    :key="`asp-${i}`"
                    :x1="astroPolar(astroPointMap.get(asp.first)?.longitude ?? 0, 108).x"
                    :y1="astroPolar(astroPointMap.get(asp.first)?.longitude ?? 0, 108).y"
                    :x2="astroPolar(astroPointMap.get(asp.second)?.longitude ?? 0, 108).x"
                    :y2="astroPolar(astroPointMap.get(asp.second)?.longitude ?? 0, 108).y"
                    :stroke="ASPECT_COLORS[asp.type] || '#a58fb7'"
                    :stroke-dasharray="asp.type === 'sextile' || asp.type === 'square' ? '4 4' : undefined"
                  />
                </g>

                <g class="astro-zodiac-labels">
                  <text
                    v-for="(sign, index) in ZODIAC_SIGNS"
                    :key="`sl-${sign}`"
                    :x="astroPolar(index * 30 + 15, 214).x"
                    :y="astroPolar(index * 30 + 15, 214).y"
                    text-anchor="middle"
                  >
                    <title>{{ sign }}</title>{{ ZODIAC_SYMBOLS[index] }}
                  </text>
                </g>

                <g class="astro-house-numbers">
                  <text
                    v-for="(h, index) in astroData.houses"
                    :key="`hn-${h.house}`"
                    :x="astroPolar(astroHouseMidLon(index), 128).x"
                    :y="astroPolar(astroHouseMidLon(index), 128).y"
                    text-anchor="middle"
                  >
                    {{ h.house }}
                  </text>
                </g>

                <g class="astro-axis-labels">
                  <text
                    v-for="ang in astroData.angles || []"
                    :key="`axl-${ang.id}`"
                    :x="astroPolar(ang.longitude, 236).x"
                    :y="astroPolar(ang.longitude, 236).y"
                    text-anchor="middle"
                  >
                    {{ AXIS_SHORT[ang.id] || ang.name }}
                  </text>
                </g>

                <g class="astro-planet-markers">
                  <template v-for="(pt, index) in astroWheelPoints" :key="`pm-${pt.id}`">
                    <line
                      class="astro-planet-leader"
                      :x1="astroPolar(pt.longitude, 151).x"
                      :y1="astroPolar(pt.longitude, 151).y"
                      :x2="astroPolar(pt.longitude, astroPlanetRadius(index)).x"
                      :y2="astroPolar(pt.longitude, astroPlanetRadius(index)).y"
                    />
                    <g class="astro-planet-marker">
                      <circle :cx="astroPolar(pt.longitude, astroPlanetRadius(index)).x" :cy="astroPolar(pt.longitude, astroPlanetRadius(index)).y" r="11" />
                      <text
                        :x="astroPolar(pt.longitude, astroPlanetRadius(index)).x"
                        :y="astroPolar(pt.longitude, astroPlanetRadius(index)).y + 4"
                        text-anchor="middle"
                      >
                        <title>{{ pt.name }} · {{ formatDegree(pt.degreeInSign, pt.sign) }}{{ pt.retrograde ? ' · 逆行' : '' }}</title>{{ PLANET_SYMBOLS[pt.id] || pt.name.slice(0, 1) }}
                      </text>
                    </g>
                  </template>
                </g>

                <text class="astro-wheel-center" x="250" y="246" text-anchor="middle">{{ ZODIAC_SYMBOLS[Math.floor(astroAscLon / 30) % 12] }}</text>
                <text class="astro-wheel-center-caption" x="250" y="266" text-anchor="middle">{{ birth.name || '本命盘' }}</text>
              </svg>
            </div>
            <div class="astro-wheel-key">
              <span><i class="aspect-dot conjunction"></i>合相</span>
              <span><i class="aspect-dot supportive"></i>和谐相位</span>
              <span><i class="aspect-dot tense"></i>张力相位</span>
            </div>
          </section>

          <aside class="astro-chart-side">
            <section class="astro-side-block astro-axis-block">
              <div class="astro-side-heading"><span>四轴定位</span><small>上升 · 天底 · 下降 · 天顶</small></div>
              <div class="astro-axis-compact">
                <div v-for="ang in astroData.angles || []" :key="ang.id">
                  <span>{{ AXIS_SHORT[ang.id] || ang.name }} · {{ ang.name }}</span>
                  <strong>{{ formatDegree(ang.degreeInSign, ang.sign) }}</strong>
                </div>
              </div>
            </section>

            <section class="astro-side-block astro-planet-block">
              <div class="astro-side-heading"><span>行星重点</span><small>水星至土星</small></div>
              <div class="astro-planet-grid">
                <div v-for="item in astroSupportingPlanets" :key="item.point.id">
                  <b>{{ PLANET_SYMBOLS[item.point.id] || '•' }}</b>
                  <span>
                    <small>{{ item.meaning }}</small>
                    <strong>{{ item.point.name }} · {{ formatDegree(item.point.degreeInSign, item.point.sign) }} 第{{ item.point.house }}宫</strong>
                  </span>
                  <em v-if="item.point.retrograde">逆行</em>
                </div>
              </div>
            </section>

            <section v-if="astroData.flow" class="astro-side-block astro-transit-block">
              <div class="astro-side-heading"><span>{{ astroFlowYear }} 推运</span><small>返照 · 次限 · 太阳弧</small></div>
              <div class="astro-transit-grid">
                <div v-if="astroData.flow.solarReturn?.nextUtcDateTime || astroData.flow.solarReturn?.previousUtcDateTime">
                  <span>太阳返照</span>
                  <strong>{{ (astroData.flow.solarReturn.nextUtcDateTime || astroData.flow.solarReturn.previousUtcDateTime || '').slice(0, 16).replace('T', ' ') }} UTC</strong>
                </div>
                <div v-if="astroData.flow.secondary?.progressedUtcDateTime">
                  <span>次限推进</span>
                  <strong>{{ astroData.flow.secondary.progressedUtcDateTime.slice(0, 10) }}（实岁 {{ astroData.flow.secondary.ageYears?.toFixed(1) }}）</strong>
                </div>
                <div v-if="astroData.flow.solarArc?.arcDegrees !== undefined">
                  <span>太阳弧</span>
                  <strong>{{ astroData.flow.solarArc.arcDegrees.toFixed(2) }}°</strong>
                </div>
              </div>
            </section>

            <details class="astro-data-fold">
              <summary>完整落点与宫位（{{ astroAllPoints.length + (astroData.houses?.length || 0) }} 项）</summary>
              <div class="astro-detail-list">
                <div v-for="pt in astroAllPoints" :key="`dp-${pt.id}`">
                  <span>{{ PLANET_SYMBOLS[pt.id] || '•' }} {{ pt.name }}<i v-if="pt.retrograde">逆</i></span>
                  <strong>{{ formatDegree(pt.degreeInSign, pt.sign) }} · {{ pt.house }}宫</strong>
                </div>
                <div v-for="h in astroData.houses || []" :key="`dh-${h.house}`">
                  <span>第 {{ h.house }} 宫头</span>
                  <strong>{{ formatDegree(h.degreeInSign, h.sign) }}</strong>
                </div>
              </div>
            </details>

            <details class="astro-data-fold">
              <summary>主要相位（{{ astroMajorAspects.length }} 组）</summary>
              <div class="astro-aspect-list">
                <div v-for="(asp, idx) in astroMajorAspects" :key="`da-${idx}`">
                  <span>{{ astroPointMap.get(asp.first)?.name || asp.first }} × {{ astroPointMap.get(asp.second)?.name || asp.second }}</span>
                  <small :style="{ color: ASPECT_COLORS[asp.type] }">{{ asp.name || asp.type }} · 容许度 {{ asp.deviation?.toFixed(1) }}°</small>
                </div>
              </div>
            </details>
          </aside>
        </div>

        <V2ReportView
          :v2-result="astroResult"
          method-kind="astrolabe"
          :display-level="displayLevel"
          @update:v2-result="astroResult = $event"
          @ask-ai="emit('ask-ai', $event)"
        />
      </template>
    </section>

    <!-- ═══ 七政四余 ═══ -->
    <section v-if="activeTab === 'qizheng'" class="wb-panel">
      <div class="wb-toolbar">
        <label><span>流曜</span>
          <select v-model="qizhengFlowKind">
            <option value="none">仅本命</option>
            <option value="year">流年</option>
            <option value="month">流月</option>
            <option value="day">流日</option>
          </select>
        </label>
        <label v-if="qizhengFlowKind !== 'none'"><span>流曜年</span><input v-model.number="qizhengFlowYear" type="number" min="1900" max="2200"></label>
        <label v-if="qizhengFlowKind !== 'none'" class="check-row"><input v-model="qizhengPeriodEvents" type="checkbox"><span>周期事件</span></label>
        <UiButton variant="secondary" :disabled="loading" @click="computeQizheng">
          {{ loading ? '计算中' : '更新流曜' }}
        </UiButton>
        <UiButton variant="secondary" @click="showQizhengRange = !showQizhengRange">生时校正</UiButton>
      </div>

      <V2RangeScanPanel
        v-if="showQizhengRange"
        kind="qizheng-range"
        :birth="birth"
        @ask-ai="emit('ask-ai', { ...$event })"
      />

      <template v-if="qizhengBoardData">
        <QizhengChart :result="qizhengBoardData" />
        <V2ReportView
          :v2-result="qizhengResult"
          method-kind="qizheng"
          :display-level="displayLevel"
          @update:v2-result="qizhengResult = $event"
          @ask-ai="emit('ask-ai', $event)"
        />
      </template>
    </section>

    <!-- ═══ 奇门终身局 ═══ -->
    <section v-if="activeTab === 'qimen-lifetime'" class="wb-panel">
      <V2QimenLifetimeView :birth="birth" :display-level="displayLevel" @ask-ai="emit('ask-ai', $event)" />
    </section>

    <!-- ═══ 综合合参 ═══ -->
    <section v-if="activeTab === 'hecan'" class="wb-panel">
      <div class="wb-toolbar">
        <div class="tech-pills">
          <button
            v-for="sys in HECAN_SYSTEMS"
            :key="sys.id"
            type="button"
            class="cycle-chip"
            :class="{ active: hecanSystems.includes(sys.id) }"
            @click="toggleHecanSystem(sys.id)"
          >
            {{ sys.shortLabel }}
          </button>
        </div>
        <label><span>流年</span><input v-model.number="hecanFlowYear" type="number" min="1900" max="2199"></label>
        <label v-if="hecanSystems.includes('bazhai')"><span>坐山</span><input v-model="hecanSitMountain" maxlength="1" placeholder="1字"></label>
        <UiButton variant="secondary" :disabled="loading" @click="computeHecan">
          {{ loading ? '合参计算中' : '刷新合参' }}
        </UiButton>
      </div>

      <template v-if="hecanResult">
        <UiNotice v-if="hecanResult.skipped.length" tone="info">
          {{ hecanResult.skipped.map((s) => `${s.label}：${s.reason}`).join('；') }}
        </UiNotice>
        <div v-if="hecanResult.corroborationMarkdown" class="useful-box">
          <ChatMarkdown :content="hecanResult.corroborationMarkdown" />
        </div>
        <div v-if="hecanResult.resonanceMarkdown" class="useful-box">
          <ChatMarkdown :content="hecanResult.resonanceMarkdown" />
        </div>
        <div class="hecan-actions">
          <UiButton
            variant="primary"
            @click="emit('ask-ai', { prompt: hecanResult.combinedPrompt, question: '请综合多盘交叉验证核心趋势。' })"
          >
            AI 综合断盘
          </UiButton>
          <UiButton variant="ghost" @click="copyHecanText">
            {{ hecanCopied ? '已复制' : '复制命录' }}
          </UiButton>
        </div>
      </template>
    </section>
  </div>
</template>

<style scoped>
.v2-chart-workbench { display: grid; gap: 14px; }
.wb-tabs { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid var(--ds-line); padding-bottom: 10px; }
.wb-tab-btn { background: var(--ds-surface-muted); border: 1px solid var(--ds-line); border-radius: 999px; color: var(--ds-text-secondary); cursor: pointer; font-size: var(--ds-text-xs); padding: 6px 12px; }
.wb-tab-btn.active { background: var(--ds-accent-strong); border-color: var(--ds-accent-strong); color: #fff; font-weight: 600; }
.wb-panel { display: grid; gap: 12px; }
.wb-toolbar { align-items: end; display: flex; flex-wrap: wrap; gap: 10px; }
.wb-toolbar label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.wb-toolbar input,
.wb-toolbar select { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.wb-toolbar .check-row { align-items: center; display: flex; gap: 6px; padding-bottom: 6px; }
.tech-pills, .cycles-row { display: flex; flex-wrap: wrap; gap: 6px; }
.cycle-chip { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); cursor: pointer; display: inline-grid; gap: 2px; padding: 5px 10px; text-align: center; font-size: var(--ds-text-xs); }
.cycle-chip.active { background: var(--ds-accent-soft); border-color: var(--ds-accent-strong); color: var(--ds-accent-strong); font-weight: 600; }
.useful-box { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: grid; gap: 6px; padding: 10px 12px; font-size: var(--ds-text-xs); }
.seg-list { margin: 0; padding-left: 18px; display: grid; gap: 4px; }
.zw-ring { display: grid; gap: 6px; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.zw-center { background: var(--ds-surface-muted); border-radius: var(--ds-radius-md); grid-column: 2 / span 2; grid-row: 2 / span 2; display: grid; place-content: center; gap: 6px; padding: 14px; text-align: center; font-size: var(--ds-text-xs); }
.zw-center strong { font-size: 16px; }
.zw-palace { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); display: grid; gap: 4px; padding: 8px; min-height: 108px; align-content: start; font-size: var(--ds-text-xs); }
.zw-palace.is-ming { border-color: var(--ds-accent-strong); }
.zw-palace header { display: flex; justify-content: space-between; border-bottom: 1px solid var(--ds-line); padding-bottom: 3px; }
.zw-stars { display: flex; flex-wrap: wrap; gap: 3px 6px; }
.zw-stars .major { font-weight: 600; }
.zw-stars b { color: var(--ds-accent-strong); }
.zw-palace footer { margin-top: auto; color: var(--ds-text-tertiary); font-size: 11px; }
.hecan-actions { display: flex; flex-wrap: wrap; gap: 8px; }
@media (max-width: 720px) {
  .zw-ring { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .zw-center { grid-column: 1 / -1; grid-row: auto; }
}
</style>
