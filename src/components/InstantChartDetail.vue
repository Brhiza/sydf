<script setup lang="ts">
import { computed } from 'vue';
import { formatInstantWallClock, instantChartSummary, type InstantChartResponse } from '../lib/instantChart';

const props = defineProps<{ response: InstantChartResponse }>();

const bazi = computed(() => {
  if (props.response.type === 'bazi') return props.response.result as Record<string, any>;
  if (props.response.type === 'bazi-ziwei') return (props.response.result as { bazi: Record<string, any> }).bazi;
  return null;
});
const ziwei = computed(() => {
  if (props.response.type === 'ziwei') return props.response.result as Record<string, any>;
  if (props.response.type === 'bazi-ziwei') return (props.response.result as { ziwei: Record<string, any> }).ziwei;
  return null;
});
const astrolabe = computed(() => props.response.type === 'astrolabe'
  ? props.response.result as Record<string, any>
  : null);
const qizheng = computed(() => props.response.type === 'qizheng'
  ? props.response.result as Record<string, any>
  : null);

const pillarItems = computed(() => bazi.value ? [
  { key: 'year' as const, label: '年柱' },
  { key: 'month' as const, label: '月柱' },
  { key: 'day' as const, label: '日柱' },
  { key: 'hour' as const, label: '时柱' },
] : []);

function ziweiStars(palace: Record<string, any>) {
  return [...(palace.majorStars || []), ...(palace.minorStars || []), ...(palace.adjectiveStars || [])];
}

function qizhengPalaceStars(signIndex: number) {
  return (qizheng.value?.stars || []).filter((star: any) => star.signIndex === signIndex);
}

function formatDegree(point: Record<string, any>) {
  const deg = Number(point.degreeInSign ?? 0);
  const d = Math.floor(deg);
  const m = Math.floor((deg - d) * 60);
  return `${point.sign || ''} ${d}°${String(m).padStart(2, '0')}′`;
}
</script>

<template>
  <div class="instant-chart-detail">
    <section class="instant-chart-context">
      <div><small>起盘时刻</small><strong>{{ formatInstantWallClock(response) }}</strong></div>
      <div><small>时间口径</small><strong>{{ response.timeStandard === 'true-solar' ? '真太阳时' : '北京时间' }}</strong></div>
      <div v-if="response.observer?.locationName"><small>观测地点</small><strong>{{ response.observer.locationName }}</strong></div>
    </section>

    <p class="instant-chart-summary">{{ instantChartSummary(response) }}</p>

    <section v-if="bazi?.pillars" class="instant-chart-section">
      <header>
        <div><small>当前四柱</small><h3>八字即时盘</h3></div>
        <span v-if="bazi.strength?.status">{{ bazi.strength.status }}</span>
      </header>
      <div class="instant-bazi-grid">
        <article v-for="item in pillarItems" :key="item.key" :class="{ 'is-day': item.key === 'day' }">
          <small>{{ item.label }}</small>
          <strong>{{ bazi.pillars[item.key]?.gan }}</strong>
          <strong>{{ bazi.pillars[item.key]?.zhi }}</strong>
          <span>{{ item.key === 'day' ? '日元' : bazi.pillars[item.key]?.tenGod }}</span>
          <p>{{ (bazi.pillars[item.key]?.hiddenStems || []).map((h: any) => h.stem).join(' · ') }}</p>
          <em>{{ bazi.pillars[item.key]?.naYin }}</em>
        </article>
      </div>
      <div class="instant-facts">
        <span><small>日元</small><strong>{{ bazi.pillars.day?.gan }} · {{ bazi.pillars.day?.stemElement }} · {{ bazi.pillars.day?.stemYinYang }}</strong></span>
        <span v-if="bazi.monthCommander?.stem"><small>司令</small><strong>{{ bazi.monthCommander.stem }}</strong></span>
        <span v-if="bazi.ordinaryPattern?.candidate"><small>格局参考</small><strong>{{ bazi.ordinaryPattern.candidate }}</strong></span>
      </div>
    </section>

    <section v-if="ziwei?.palaces" class="instant-chart-section">
      <header>
        <div><small>十二宫与星曜</small><h3>紫微即时盘</h3></div>
        <span>{{ ziwei.fiveElementsClass }} · 命主{{ ziwei.soul }}</span>
      </header>
      <div class="instant-ziwei-grid">
        <article v-for="palace in ziwei.palaces" :key="palace.index" :class="{ 'is-body': palace.isBodyPalace }">
          <header>
            <strong>{{ palace.name }}</strong>
            <small>{{ palace.heavenlyStem }}{{ palace.earthlyBranch }}<b v-if="palace.isBodyPalace">身</b></small>
          </header>
          <p v-if="ziweiStars(palace).length">
            <span
              v-for="star in ziweiStars(palace)"
              :key="`${palace.index}-${star.name}`"
              :class="{ major: (palace.majorStars || []).some((m: any) => m.name === star.name) }"
            >
              {{ star.name }}<em v-if="star.mutagen">化{{ star.mutagen }}</em>
            </span>
          </p>
          <p v-else class="is-empty">无主星</p>
        </article>
      </div>
    </section>

    <section v-if="astrolabe?.points" class="instant-chart-section">
      <header>
        <div><small>星体、宫位与相位</small><h3>星盘即时盘</h3></div>
        <span>{{ astrolabe.basis?.houseSystem || 'placidus' }}</span>
      </header>
      <div class="instant-astro-grid">
        <article v-for="point in [...(astrolabe.angles || []), ...(astrolabe.points || [])]" :key="point.id || point.name">
          <span>{{ point.name }}</span>
          <strong>{{ formatDegree(point) }}</strong>
          <small v-if="point.house">第 {{ point.house }} 宫{{ point.retrograde ? ' · 逆行' : '' }}</small>
        </article>
      </div>
      <div class="instant-aspects">
        <span v-for="(aspect, idx) in (astrolabe.aspects || []).slice(0, 16)" :key="idx">
          <strong>{{ aspect.first }} {{ aspect.name }} {{ aspect.second }}</strong>
          <small v-if="aspect.deviation !== undefined">{{ Number(aspect.deviation).toFixed(2) }}°</small>
        </span>
      </div>
    </section>

    <section v-if="qizheng?.twelvePalaces" class="instant-chart-section">
      <header>
        <div><small>二十八宿与十一曜</small><h3>七政四余即时盘</h3></div>
        <span>命主 {{ qizheng.mingZhu }}</span>
      </header>
      <div class="instant-qizheng-grid">
        <article
          v-for="palace in qizheng.twelvePalaces"
          :key="palace.signIndex"
          :class="{ 'is-ming': palace.signIndex === qizheng.mingGong, 'is-shen': palace.signIndex === qizheng.shenGong }"
        >
          <header><strong>{{ palace.palace }}</strong><small>{{ palace.signBranch }}宫</small></header>
          <p>{{ qizhengPalaceStars(palace.signIndex).map((star: any) => String(star.name).replace(/\([^)]*\)/g, '')).join('、') || '—' }}</p>
          <span v-if="palace.signIndex === qizheng.mingGong">命宫</span>
          <span v-if="palace.signIndex === qizheng.shenGong">身宫</span>
        </article>
      </div>
      <div class="instant-aspects">
        <span v-for="(aspect, idx) in (qizheng.aspects || []).slice(0, 16)" :key="idx">
          <strong>{{ aspect.star1 }} · {{ aspect.star2 }}</strong>
          <small>{{ aspect.type }} · {{ aspect.closeness }}</small>
        </span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.instant-chart-detail { display: grid; gap: 14px; }
.instant-chart-context { display: flex; flex-wrap: wrap; gap: 16px; padding: 10px 14px; border-radius: var(--ds-radius-md); background: var(--ds-surface-muted); }
.instant-chart-context > div { display: grid; gap: 2px; }
.instant-chart-context small { color: var(--ds-text-tertiary); font-size: var(--ds-text-xs); }
.instant-chart-context strong { font-size: var(--ds-text-sm); }
.instant-chart-summary { color: var(--ds-text-secondary); font-size: var(--ds-text-sm); margin: 0; }
.instant-chart-section { display: grid; gap: 10px; }
.instant-chart-section > header { align-items: baseline; display: flex; justify-content: space-between; }
.instant-chart-section > header small { color: var(--ds-text-tertiary); font-size: var(--ds-text-xs); }
.instant-chart-section > header h3 { margin: 2px 0 0; font-size: 16px; }
.instant-bazi-grid { display: grid; gap: 8px; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.instant-bazi-grid article { border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); display: grid; gap: 3px; justify-items: center; padding: 10px 6px; text-align: center; }
.instant-bazi-grid article.is-day { border-color: var(--ds-accent-strong); }
.instant-bazi-grid strong { font-size: 20px; line-height: 1.15; }
.instant-bazi-grid span, .instant-bazi-grid p, .instant-bazi-grid em { font-size: var(--ds-text-xs); color: var(--ds-text-secondary); font-style: normal; margin: 0; }
.instant-facts { display: flex; flex-wrap: wrap; gap: 12px; font-size: var(--ds-text-xs); }
.instant-facts > span { display: inline-flex; gap: 6px; }
.instant-ziwei-grid,
.instant-astro-grid,
.instant-qizheng-grid { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.instant-ziwei-grid article,
.instant-astro-grid article,
.instant-qizheng-grid article { border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); display: grid; gap: 4px; padding: 8px; font-size: var(--ds-text-xs); }
.instant-ziwei-grid article.is-body,
.instant-qizheng-grid article.is-ming { border-color: var(--ds-accent-strong); }
.instant-ziwei-grid article header,
.instant-qizheng-grid article header { display: flex; justify-content: space-between; }
.instant-ziwei-grid span.major { font-weight: 600; color: var(--ds-text-primary); }
.instant-ziwei-grid p { margin: 0; display: flex; flex-wrap: wrap; gap: 4px; }
.instant-aspects { display: flex; flex-wrap: wrap; gap: 6px; }
.instant-aspects span { background: var(--ds-surface-muted); border-radius: var(--ds-radius-sm); display: inline-flex; gap: 6px; padding: 4px 8px; font-size: var(--ds-text-xs); }
</style>
