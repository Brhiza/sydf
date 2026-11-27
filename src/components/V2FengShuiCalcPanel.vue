<script setup lang="ts">
import { ref, watch } from 'vue';
import { mountains } from 'mingyu-v2';
import { runV2, type V2CalculateResult } from '../lib/mingyuV2';
import type { BirthForm } from '../lib/v2Birth';
import V2ReportView from './V2ReportView.vue';
import { UiButton, UiNotice } from './ui';

const props = withDefaults(defineProps<{
  activeBirth?: BirthForm | null;
  defaultFacing?: string;
  displayLevel?: 'basic' | 'beginner' | 'master';
}>(), {
  displayLevel: 'beginner',
});

const emit = defineEmits<{
  'ask-ai': [payload: { prompt: string; question: string; v2Result: V2CalculateResult }];
}>();

const FACING_TO_MOUNTAIN: Record<string, string> = {
  north: '丙',
  south: '壬',
  east: '庚',
  west: '甲',
  northeast: '坤',
  southeast: '乾',
  southwest: '艮',
  northwest: '巽',
  坐北朝南: '壬',
  坐南朝北: '丙',
  坐东朝西: '甲',
  坐西朝东: '庚',
};

const tool = ref<'bazhai' | 'xuankong' | 'residential'>('residential');
const personMode = ref<'birth' | 'gua'>(props.activeBirth ? 'birth' : 'gua');
const birthYear = ref(props.activeBirth ? Number(props.activeBirth.date.slice(0, 4)) || 1990 : 1990);
const gender = ref<'male' | 'female'>(props.activeBirth?.gender || 'male');
const mingGua = ref<'坎' | '艮' | '震' | '巽' | '离' | '坤' | '兑' | '乾'>('坎');

const orientationMode = ref<'mountain' | 'degree'>('mountain');
const sitMountain = ref(FACING_TO_MOUNTAIN[props.defaultFacing || ''] || '壬');
const readingType = ref<'sit' | 'facing' | 'door-to-interior'>('sit');
const degree = ref(345);
const northReference = ref<'true' | 'magnetic' | 'unspecified'>('true');
const uncertaintyDegrees = ref(5);

const constructionYear = ref(new Date().getFullYear());
const xuankongMode = ref<'下卦' | '替卦'>('下卦');
const confirmJianXiang = ref(false);
const flowYear = ref(new Date().getFullYear());
const question = ref('请结合八宅命卦或玄空飞星评估当前住宅吉凶与方位布局。');

const loading = ref(false);
const errorText = ref('');
const v2Result = ref<V2CalculateResult | null>(null);

watch(() => props.activeBirth, (next) => {
  if (!next) return;
  personMode.value = 'birth';
  birthYear.value = Number(next.date.slice(0, 4)) || birthYear.value;
  gender.value = next.gender || gender.value;
});

watch(() => props.defaultFacing, (facing) => {
  if (facing && FACING_TO_MOUNTAIN[facing]) {
    sitMountain.value = FACING_TO_MOUNTAIN[facing];
  }
});

const mountainOptions = mountains.map((m) => (typeof m === 'string' ? m : (m as { name: string }).name));

async function runCalc() {
  loading.value = true;
  errorText.value = '';
  try {
    const q = question.value.trim() || '住宅风水排盘分析';
    const person = personMode.value === 'gua'
      ? { kind: 'gua', mingGua: mingGua.value }
      : { kind: 'birth', year: Number(birthYear.value), gender: gender.value };

    if (tool.value === 'bazhai') {
      const house = orientationMode.value === 'mountain'
        ? { kind: 'mountain', sitMountain: sitMountain.value }
        : {
            kind: 'measurement',
            reading: readingType.value === 'facing' ? 'sit' : readingType.value,
            degree: Number(degree.value),
            northReference: northReference.value,
            uncertaintyDegrees: Number(uncertaintyDegrees.value),
          };
      v2Result.value = await runV2('bazhai', { question: q, person, house });
    } else if (tool.value === 'xuankong') {
      const orientation = orientationMode.value === 'mountain'
        ? { kind: 'mountain', sitMountain: sitMountain.value }
        : {
            kind: 'degree',
            reading: readingType.value === 'door-to-interior' ? 'facing' : readingType.value,
            degree: Number(degree.value),
            northReference: northReference.value,
            uncertaintyDegrees: Number(uncertaintyDegrees.value),
          };
      v2Result.value = await runV2('xuankong', {
        question: q,
        construction: { year: Number(constructionYear.value) },
        orientation,
        mode: xuankongMode.value,
        ...(xuankongMode.value === '替卦' ? { confirmJianXiang: confirmJianXiang.value } : {}),
        flow: { kind: 'year', year: Number(flowYear.value) },
      });
    } else {
      const orientation = orientationMode.value === 'mountain'
        ? { kind: 'mountain', sitMountain: sitMountain.value }
        : {
            kind: 'degree',
            reading: readingType.value,
            degree: Number(degree.value),
            northReference: northReference.value,
            uncertaintyDegrees: Number(uncertaintyDegrees.value),
          };
      v2Result.value = await runV2('residential', {
        question: q,
        person,
        orientation,
        construction: { year: Number(constructionYear.value) },
        mode: xuankongMode.value,
        ...(xuankongMode.value === '替卦' ? { confirmJianXiang: confirmJianXiang.value } : {}),
        flow: { kind: 'year', year: Number(flowYear.value) },
      });
    }
  } catch (err) {
    errorText.value = err instanceof Error ? err.message : '住宅风水计算失败。';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="v2-fs-calc">
    <div class="fs-form">
      <label><span>计算体系</span>
        <select v-model="tool">
          <option value="residential">住宅综合（八宅+玄空）</option>
          <option value="bazhai">八宅命卦</option>
          <option value="xuankong">玄空飞星</option>
        </select>
      </label>

      <template v-if="tool !== 'xuankong'">
        <label><span>宅主输入</span>
          <select v-model="personMode">
            <option value="birth">按生年性别</option>
            <option value="gua">指定命卦</option>
          </select>
        </label>
        <template v-if="personMode === 'birth'">
          <label><span>出生年份</span><input v-model.number="birthYear" type="number" min="1900" max="2100"></label>
          <label><span>性别</span>
            <select v-model="gender"><option value="male">男</option><option value="female">女</option></select>
          </label>
        </template>
        <label v-else><span>命卦</span>
          <select v-model="mingGua">
            <option v-for="g in ['坎','艮','震','巽','离','坤','兑','乾']" :key="g" :value="g">{{ g }}命</option>
          </select>
        </label>
      </template>

      <label><span>坐向输入</span>
        <select v-model="orientationMode">
          <option value="mountain">二十四山</option>
          <option value="degree">罗盘度数</option>
        </select>
      </label>

      <label v-if="orientationMode === 'mountain'"><span>坐山</span>
        <select v-model="sitMountain">
          <option v-for="m in mountainOptions" :key="m" :value="m">{{ m }}山</option>
        </select>
      </label>
      <template v-else>
        <label><span>读数口径</span>
          <select v-model="readingType">
            <option value="sit">测坐山</option>
            <option value="facing">测向首</option>
            <option value="door-to-interior">门内测向</option>
          </select>
        </label>
        <label><span>度数(0–360)</span><input v-model.number="degree" type="number" min="0" max="360" step="0.5"></label>
        <label><span>误差范围(°)</span><input v-model.number="uncertaintyDegrees" type="number" min="0" max="45"></label>
      </template>

      <template v-if="tool !== 'bazhai'">
        <label><span>建宅年份</span><input v-model.number="constructionYear" type="number" min="1900" max="2100"></label>
        <label><span>流年</span><input v-model.number="flowYear" type="number" min="1900" max="2100"></label>
        <label><span>排盘</span>
          <select v-model="xuankongMode"><option value="下卦">下卦</option><option value="替卦">替卦</option></select>
        </label>
        <label v-if="xuankongMode === '替卦'" class="check-row"><input v-model="confirmJianXiang" type="checkbox"><span>确认兼向替卦</span></label>
      </template>
    </div>

    <div>
      <UiButton variant="primary" :disabled="loading" @click="runCalc">
        {{ loading ? '计算中' : '开始排盘' }}
      </UiButton>
    </div>

    <UiNotice v-if="errorText" tone="error">{{ errorText }}</UiNotice>

    <V2ReportView
      v-if="v2Result"
      :v2-result="v2Result"
      :method-kind="tool"
      :initial-question="question"
      :display-level="displayLevel"
      @update:v2-result="v2Result = $event"
      @ask-ai="emit('ask-ai', $event)"
    />
  </div>
</template>

<style scoped>
.v2-fs-calc { display: grid; gap: 12px; }
.fs-form { display: grid; gap: 8px 12px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.fs-form label { display: grid; gap: 4px; font-size: var(--ds-text-xs); color: var(--ds-text-secondary); }
.fs-form select,
.fs-form input { background: var(--ds-surface); border: 1px solid var(--ds-line); border-radius: var(--ds-radius-sm); font-size: var(--ds-text-xs); padding: 6px 8px; }
.fs-form .check-row { align-items: center; display: flex; gap: 6px; padding-top: 16px; }
</style>
