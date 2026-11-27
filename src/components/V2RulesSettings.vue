<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  DEFAULT_V2_RULES,
  loadV2Rules,
  resetV2Rules,
  saveV2Rules,
  type V2RulesSettings,
} from '../lib/v2Rules';
import { UiButton } from './ui';

const rules = ref<V2RulesSettings>(loadV2Rules());
const savedNotice = ref(false);

watch(rules, (next) => {
  saveV2Rules(next);
  savedNotice.value = true;
  window.setTimeout(() => { savedNotice.value = false; }, 1200);
}, { deep: true });

function handleReset() {
  rules.value = resetV2Rules();
}

function diffCount<T extends Record<string, unknown>>(current: T, defaults: T, keys?: ReadonlyArray<keyof T>): number {
  const list = keys ?? (Object.keys(defaults) as Array<keyof T>);
  return list.reduce((count, k) => count + (current[k] !== defaults[k] ? 1 : 0), 0);
}

const baziDiffCount = computed(() => diffCount(rules.value.bazi, DEFAULT_V2_RULES.bazi));
const ziweiDiffCount = computed(() => diffCount(rules.value.ziwei, DEFAULT_V2_RULES.ziwei));
const divinationDiffCount = computed(() => (
  diffCount(rules.value.qimen, DEFAULT_V2_RULES.qimen)
  + diffCount(rules.value.liuren, DEFAULT_V2_RULES.liuren)
  + diffCount(rules.value.liuyao, DEFAULT_V2_RULES.liuyao)
  + diffCount(rules.value.xiaoliuren, DEFAULT_V2_RULES.xiaoliuren)
));
const otherDiffCount = computed(() => (
  diffCount(rules.value.astro, DEFAULT_V2_RULES.astro)
  + diffCount(rules.value.tarot, DEFAULT_V2_RULES.tarot)
  + diffCount(rules.value.prompt, DEFAULT_V2_RULES.prompt, ['outputLanguage', 'replyStyle', 'includeClassics'])
));

const houseSystems = [
  { value: 'placidus', label: '普拉西德制 (Placidus)' },
  { value: 'whole_sign', label: '整宫制 (Whole Sign)' },
  { value: 'equal', label: '等宫制 (Equal)' },
  { value: 'koch', label: '科赫制 (Koch)' },
  { value: 'porphyry', label: '波菲利制 (Porphyry)' },
  { value: 'regiomontanus', label: '雷吉奥蒙塔努斯制' },
  { value: 'campanus', label: '坎帕努斯制' },
  { value: 'alcabitius', label: '阿尔卡比图斯制' },
  { value: 'morinus', label: '莫林制' },
  { value: 'meridian', label: '子午圈制' },
  { value: 'polich_page', label: '托波森特制' },
  { value: 'vehlow', label: '韦洛制' },
] as const;

void DEFAULT_V2_RULES;
</script>

<template>
  <div class="v2-rules-settings">
    <div class="rules-topbar">
      <strong>专业排盘与解读规则</strong>
      <div class="rules-actions">
        <span v-if="savedNotice" class="saved-badge">已保存</span>
        <UiButton variant="ghost" @click="handleReset">恢复默认</UiButton>
      </div>
    </div>

    <details class="rules-group">
      <summary><span>八字排盘规则（18 项）</span><em v-if="baziDiffCount" class="rules-diff-badge">已调 {{ baziDiffCount }} 项</em></summary>
      <div class="rules-grid">
        <label><span>年柱分界</span>
          <select v-model="rules.bazi.yearBoundary">
            <option value="lichun">立春换年</option>
            <option value="lunar-new-year">正月初一</option>
            <option value="dongzhi">冬至换年</option>
          </select>
        </label>
        <label><span>子时换日</span>
          <select v-model="rules.bazi.ziHourMode">
            <option value="23:00">23点换日</option>
            <option value="split-zi">分早晚子时</option>
          </select>
        </label>
        <label><span>夜子时天干</span>
          <select v-model="rules.bazi.nightZiStemMode">
            <option value="next-day">依次日遁干</option>
            <option value="current-day">依当日遁干</option>
          </select>
        </label>
        <label><span>交节口径</span>
          <select v-model="rules.bazi.solarTermMode">
            <option value="exact-instant">精确交节瞬时</option>
            <option value="civil-day">交节当日零点</option>
          </select>
        </label>
        <label><span>起运折算</span>
          <select v-model="rules.bazi.fortuneRule">
            <option value="exact-3days">精确折算到分秒</option>
            <option value="round-day">整日取整三日一年</option>
          </select>
        </label>
        <label><span>取格优先级</span>
          <select v-model="rules.bazi.patternMode">
            <option value="standard">标准顺序</option>
            <option value="main-qi-first">月令本气优先</option>
            <option value="special-first">特殊格局优先</option>
          </select>
        </label>
        <label><span>空亡查法</span>
          <select v-model="rules.bazi.kongWangMode">
            <option value="day">仅查日柱</option>
            <option value="day-and-year">年日并查</option>
          </select>
        </label>
        <label><span>命宫推算</span>
          <select v-model="rules.bazi.mingGongMethod">
            <option value="traditional">传统月支推算</option>
            <option value="solar-position">太阳过宫</option>
          </select>
        </label>
        <label><span>十二长生土行</span>
          <select v-model="rules.bazi.earthRule">
            <option value="follow-fire">火土同宫</option>
            <option value="follow-water">水土同宫</option>
            <option value="independent">土独立顺行</option>
          </select>
        </label>
        <label><span>月令司令</span>
          <select v-model="rules.bazi.commanderMode">
            <option value="standard">通行折中表</option>
            <option value="yuanhai">渊海古法</option>
          </select>
        </label>
        <label><span>神煞基准</span>
          <select v-model="rules.bazi.shenshaBaseMode">
            <option value="year-and-day">年日同查</option>
            <option value="day-only">仅查日柱</option>
            <option value="year-only">仅查年柱</option>
          </select>
        </label>
        <label><span>羊刃查法</span>
          <select v-model="rules.bazi.yangRenMode">
            <option value="all-stems">十干皆查</option>
            <option value="yang-only">仅五阳干</option>
            <option value="all-stems-guandai">阴干取冠带</option>
          </select>
        </label>
        <label><span>天乙贵人</span>
          <select v-model="rules.bazi.tianYiMode">
            <option value="standard">甲戊庚牛羊</option>
            <option value="classical-geng-yinwu">古诀庚辛马虎</option>
          </select>
        </label>
        <label><span>学堂词馆</span>
          <select v-model="rules.bazi.xueTangMode">
            <option value="nayin">纳音长生</option>
            <option value="stem-changsheng">天干长生</option>
            <option value="zheng-xuetang">三命通会正格</option>
            <option value="nayin-and-stem">纳音天干双查</option>
          </select>
        </label>
        <label><span>天官贵人</span>
          <select v-model="rules.bazi.tianGuanMode">
            <option value="standard">标准正官位</option>
            <option value="jingji-variant">五行精纪别本</option>
          </select>
        </label>
        <label><span>红艳煞</span>
          <select v-model="rules.bazi.hongYanMode">
            <option value="standard">甲乙午</option>
            <option value="yi-shen">乙见申</option>
            <option value="year-and-day">年日同查</option>
          </select>
        </label>
        <label><span>童子煞</span>
          <select v-model="rules.bazi.tongZiMode">
            <option value="standard">合并口诀</option>
            <option value="hour-only">仅查时支</option>
            <option value="strict-both">季节纳音同中</option>
          </select>
        </label>
        <label class="check-row">
          <input v-model="rules.bazi.includeExtraPalaces" type="checkbox">
          <span>显示命宫身宫胎元胎息</span>
        </label>
      </div>
    </details>

    <details class="rules-group">
      <summary><span>紫微斗数规则（10 项）</span><em v-if="ziweiDiffCount" class="rules-diff-badge">已调 {{ ziweiDiffCount }} 项</em></summary>
      <div class="rules-grid">
        <label><span>排星派别</span>
          <select v-model="rules.ziwei.algorithm">
            <option value="default">通行全书派</option>
            <option value="zhongzhou">中州派</option>
            <option value="beipai">北派</option>
          </select>
        </label>
        <label><span>四化表</span>
          <select v-model="rules.ziwei.mutagenSchool">
            <option value="default">通行四化</option>
            <option value="zhongzhou">中州四化</option>
            <option value="quanshu">全书四化</option>
            <option value="tianfu">天府变格</option>
          </select>
        </label>
        <label><span>盘面类型</span>
          <select v-model="rules.ziwei.plateType">
            <option value="heaven">天盘</option>
            <option value="earth">地盘</option>
            <option value="human">人盘</option>
          </select>
        </label>
        <label><span>闰月折算</span>
          <select v-model="rules.ziwei.leapMonthMode">
            <option value="split-15">十五日前后分界</option>
            <option value="same">作本月论</option>
            <option value="next">作下月论</option>
          </select>
        </label>
        <label><span>早晚子时</span>
          <select v-model="rules.ziwei.dayDivide">
            <option value="forward">23点算次日</option>
            <option value="current">23点算当日</option>
          </select>
        </label>
        <label><span>年龄分界</span>
          <select v-model="rules.ziwei.ageDivide">
            <option value="normal">正月初一</option>
            <option value="birthday">实足生日</option>
          </select>
        </label>
        <label><span>天马安法</span>
          <select v-model="rules.ziwei.tianmaMode">
            <option value="year">年马</option>
            <option value="month">月马</option>
          </select>
        </label>
        <label><span>流年分界</span>
          <select v-model="rules.ziwei.yearDivide">
            <option value="normal">正月初一</option>
            <option value="exact">立春换年</option>
          </select>
        </label>
        <label><span>运限分界</span>
          <select v-model="rules.ziwei.horoscopeDivide">
            <option value="normal">常规分界</option>
            <option value="exact">节气精确分界</option>
          </select>
        </label>
        <label class="check-row">
          <input v-model="rules.ziwei.includeTimeline" type="checkbox">
          <span>附带大限岁运流月流日</span>
        </label>
      </div>
    </details>

    <details class="rules-group">
      <summary><span>七政四余 · 奇门 · 六壬 · 六爻 · 小六壬</span><em v-if="divinationDiffCount" class="rules-diff-badge">已调 {{ divinationDiffCount }} 项</em></summary>
      <div class="rules-grid">
        <label><span>七政命宫</span>
          <select v-model="rules.qizheng.mingGongMethod">
            <option value="mao-palace">太阳加时数至卯</option>
            <option value="ascendant">真上升点 ASC</option>
          </select>
        </label>
        <label><span>罗计交点</span>
          <select v-model="rules.qizheng.nodeModel">
            <option value="true">真月交点</option>
            <option value="mean">平交点</option>
          </select>
        </label>
        <label class="check-row">
          <input v-model="rules.qizheng.includeStarMeanings" type="checkbox">
          <span>七政附加十一曜取象</span>
        </label>
        <label><span>奇门定局</span>
          <select v-model="rules.qimen.juMethod">
            <option value="chaibu">拆补法</option>
            <option value="zhirun">置闰法</option>
            <option value="maoshan">茅山道人法</option>
          </select>
        </label>
        <label><span>中五宫寄宫</span>
          <select v-model="rules.qimen.centerPalace">
            <option value="kun2">一律寄坤二</option>
            <option value="yang-gen8-yin-kun2">阳艮八阴坤二</option>
          </select>
        </label>
        <label><span>奇门飞盘模式</span>
          <select v-model="rules.qimen.feipanMode">
            <option value="star-only">九星飞布</option>
            <option value="all-fly">星门神皆飞</option>
          </select>
        </label>
        <label><span>大六壬贵人</span>
          <select v-model="rules.liuren.guiRenTable">
            <option value="jia-wu-geng-chou-wei">甲戊庚牛羊</option>
            <option value="jia-yang-wu-geng-niu">甲羊戊庚牛</option>
          </select>
        </label>
        <label><span>六爻换日</span>
          <select v-model="rules.liuyao.ziHourMode">
            <option value="23:00">23点换日柱</option>
            <option value="00:00">0点换日柱</option>
          </select>
        </label>
        <label><span>小六壬掌诀</span>
          <select v-model="rules.xiaoliuren.rule">
            <option value="common">通行掌诀</option>
            <option value="duoneng">多能鄙事法</option>
          </select>
        </label>
        <label><span>小六壬换日</span>
          <select v-model="rules.xiaoliuren.ziHourMode">
            <option value="00:00">0点换日</option>
            <option value="23:00">晚子时次日</option>
          </select>
        </label>
        <label><span>小六壬闰月</span>
          <select v-model="rules.xiaoliuren.leapMonthMode">
            <option value="same">同本月序</option>
            <option value="next">按下一月</option>
            <option value="split-15">十五日前后分</option>
          </select>
        </label>
      </div>
    </details>

    <details class="rules-group">
      <summary><span>西洋星盘 · 塔罗 · 解读偏好</span><em v-if="otherDiffCount" class="rules-diff-badge">已调 {{ otherDiffCount }} 项</em></summary>
      <div class="rules-grid">
        <label><span>星盘宫位制</span>
          <select v-model="rules.astro.houseSystem">
            <option v-for="hs in houseSystems" :key="hs.value" :value="hs.value">{{ hs.label }}</option>
          </select>
        </label>
        <label class="check-row">
          <input v-model="rules.astro.includeAsteroids" type="checkbox">
          <span>纳入谷神/智神/婚神/灶神四小行星</span>
        </label>
        <label><span>塔罗牌组</span>
          <select v-model="rules.tarot.deckScope">
            <option value="all">78 张全牌</option>
            <option value="major">仅 22 张大阿卡纳</option>
          </select>
        </label>
        <label><span>塔罗逆位模式</span>
          <select v-model="rules.tarot.reversalMode">
            <option value="realistic">写实 30% 逆位</option>
            <option value="balanced">经典 50% 逆位</option>
            <option value="upright-only">仅正位</option>
          </select>
        </label>
        <label><span>默认输出语言</span>
          <select v-model="rules.prompt.outputLanguage">
            <option value="zh-CN">简体中文</option>
            <option value="zh-TW">繁體中文</option>
            <option value="en">English</option>
            <option value="ja">日本語</option>
            <option value="ko">한국어</option>
          </select>
        </label>
        <label><span>解读风格</span>
          <select v-model="rules.prompt.replyStyle">
            <option value="balanced">平衡详略</option>
            <option value="concise">简明直断</option>
            <option value="detailed">深度推演</option>
          </select>
        </label>
        <label class="check-row">
          <input v-model="rules.prompt.includeClassics" type="checkbox">
          <span>默认引用古籍典籍原文</span>
        </label>
      </div>
    </details>
  </div>
</template>

<style scoped>
.v2-rules-settings { display: grid; gap: 12px; }
.rules-topbar { align-items: center; display: flex; justify-content: space-between; }
.rules-actions { align-items: center; display: flex; gap: 8px; }
.saved-badge { color: var(--ds-success, #2a8a52); font-size: var(--ds-text-xs); }
.rules-group { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-md); padding: 10px 14px; }
.rules-group summary { align-items: center; cursor: pointer; display: flex; font-weight: 600; font-size: var(--ds-text-sm); justify-content: space-between; gap: 8px; }
.rules-diff-badge { background: var(--ds-accent-soft); border-radius: 999px; color: var(--ds-accent-strong); font-size: 11px; font-style: normal; font-weight: 600; padding: 2px 8px; }
.rules-grid { display: grid; gap: 10px 14px; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); margin-top: 12px; }
.rules-grid label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.rules-grid select { background: var(--ds-surface-muted); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.rules-grid .check-row { align-items: center; display: flex; gap: 6px; padding-top: 16px; color: var(--ds-text-primary); }
</style>
