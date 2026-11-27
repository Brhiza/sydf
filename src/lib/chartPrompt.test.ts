import { describe, expect, it } from 'vitest';
import { buildChartReadingPromptAsync, inferBaziFortuneRequest } from './chartPrompt';
import { runDivination, type BirthForm } from './divination';

const birth: BirthForm = {
  name: '测试案例',
  gender: 'male',
  date: '1990-06-15',
  dateType: 'solar',
  isLeapMonth: false,
  time: '12:00',
  timeBasis: 'clock',
  locationName: '北京市 东城区',
  latitude: '39.9042',
  longitude: '116.4074',
  timezone: '8',
};

describe('星盘与八字提示词 V2', () => {
  it('西洋星盘生成完整 V2 提示词（含推运选项）', async () => {
    const result = await runDivination('astrolabe', new Date('2026-08-09T12:00:00+08:00'), birth);
    const prompt = await buildChartReadingPromptAsync('astrolabe', result, { question: '请看 2028 年事业行运' });

    expect(prompt.length).toBeGreaterThan(100);
    expect(prompt).toContain('2028');
  });
});

describe('八字岁运提示词', () => {
  it('完整模式支持传入多个八字流派并进行重生成', async () => {
    const chart = await runDivination('bazi', new Date('2026-08-09T12:00:00+08:00'), birth);
    const prompt = await buildChartReadingPromptAsync('bazi', chart, {
      question: '请综合分析本命。',
      schools: ['ziping', 'mangpai', 'xinpai'],
    });

    expect(prompt).toContain('子平');
    expect(prompt).toContain('盲派');
    expect(prompt).toContain('新派');
  });

  it('识别明确年份、相对年份和完整岁运范围', () => {
    const now = new Date('2026-08-09T12:00:00+08:00');
    expect(inferBaziFortuneRequest('看看 2028 年流年', now)).toEqual({ scope: 'year', year: 2028 });
    expect(inferBaziFortuneRequest('明年事业整体趋势', now)).toEqual({ scope: 'year', year: 2027 });
    expect(inferBaziFortuneRequest('未来十年完整分析', now)).toEqual({ scope: 'full' });
    expect(inferBaziFortuneRequest('请完成一份完整命书', now)).toEqual({ scope: 'full' });
    expect(inferBaziFortuneRequest('现在这步大运怎么样', now)).toEqual({ scope: 'dayun' });
  });

  it('支持仅问本命或指定流年岁运范围重生成提示词', async () => {
    const chart = await runDivination('bazi', new Date('2026-08-09T12:00:00+08:00'), birth);
    const yearPrompt = await buildChartReadingPromptAsync('bazi', chart, {
      question: '2028 年事业整体趋势如何？',
      baziFortune: { scope: 'year', year: 2028 },
    });
    const natalPrompt = await buildChartReadingPromptAsync('bazi', chart, {
      question: '只看本命事业格局。',
      baziFortune: { scope: 'natal' },
    });

    expect(yearPrompt).toContain('2028');
    expect(natalPrompt.length).toBeGreaterThan(50);
  });
});
