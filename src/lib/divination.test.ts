import { describe, expect, it } from 'vitest';
import { buildDivinationReadingPrompt, formatReadingSummary, runConfiguredJinkoujue, runDivination, runZiweiChart, type BirthForm } from './divination';

const testBirth: BirthForm = {
  name: '测试案例',
  gender: 'female',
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

describe('紫微大限流年前端链路', () => {
  it('使用指定年份计算紫微流年并生成对应提示词', async () => {
    const result = await runZiweiChart(testBirth, {
      scope: 'yearly',
      year: 2028,
      currentTime: new Date('2026-08-09T12:00:00+08:00'),
    });

    expect(result.ziweiFortuneScope).toBe('yearly');
    expect(result.fortuneDate).toBe('2028-08-09');
    expect(result.natal?.palaces).toHaveLength(12);
    expect(result.v2Result?.method).toBe('ziwei');
    expect(result.prompt).toContain('2028');
    expect(result.prompt).toContain('流年');
  }, 20_000);

  it('只请求原局时返回完整本命十二宫', async () => {
    const result = await runZiweiChart(testBirth, {
      scope: 'origin',
      currentTime: new Date('2026-08-09T12:00:00+08:00'),
    });

    expect(result.natal?.palaces).toHaveLength(12);
    expect(result.prompt).not.toContain('【流年盘】');
  });
});

describe('八字新版规则适配', () => {
  it('生成完整 V2 八字命盘结构与摘要', async () => {
    const result = await runDivination('bazi', new Date('2026-08-09T12:00:00+08:00'), {
      name: '测试案例',
      gender: 'female',
      date: '2024-11-02',
      dateType: 'solar',
      isLeapMonth: false,
      time: '16:44',
      timeBasis: 'clock',
      locationName: '北京市 东城区',
      latitude: '39.9042',
      longitude: '116.4074',
      timezone: '8',
    });

    expect(result.v2Result?.method).toBe('bazi');
    expect(result.pillars?.year).toBeTruthy();
    expect(formatReadingSummary('bazi', result)).toBeTruthy();
  });
});

describe('五运六气前端链路', () => {
  it('使用指定公历年份生成真实年度盘面并生成提示词', async () => {
    const result = await runDivination('wuyun-liuqi', new Date('2026-08-09T12:00:00+08:00'), undefined, { wuyunYear: 2028 });
    const prompt = await buildDivinationReadingPrompt('wuyun-liuqi', result);
    const summary = formatReadingSummary('wuyun-liuqi', result);

    expect(result.v2Result?.method).toBe('wuyun-liuqi');
    expect(prompt).toContain('2028');
    expect(prompt).toContain('戊申');
    expect(summary).toContain('戊申');
  });
});

describe('皇极经世前端链路', () => {
  it('使用公历年份与年月日时模式并生成提示词', async () => {
    const yearResult = await runDivination('huangji-jingshi', new Date('2026-08-09T12:00:00+08:00'), undefined, { huangjiYear: 2028 });
    const dateResult = await runDivination('huangji-jingshi', new Date('2026-08-09T12:30:00+08:00'), undefined, { huangjiMode: 'date' });
    const prompt = await buildDivinationReadingPrompt('huangji-jingshi', yearResult);

    expect(yearResult.v2Result?.method).toBe('huangji-jingshi');
    expect(dateResult.v2Result?.method).toBe('huangji-jingshi');
    expect(prompt).toContain('2028');
  });
});

describe('占卜解读提示词（V2）', () => {
  const now = new Date('2026-08-09T12:00:00+08:00');

  it('梅花保留完整主互变卦与体用', async () => {
    const prompt = await buildDivinationReadingPrompt('meihua', await runDivination('meihua', now));

    expect(prompt).toContain('主卦');
    expect(prompt).toContain('变卦');
    expect(prompt).not.toContain('evidenceAnalysis');
  });

  it('六爻支持按问题与流派重生成提示词', async () => {
    const result = await runDivination('liuyao', now);
    const prompt = await buildDivinationReadingPrompt('liuyao', result, {
      question: '我的项目能推进吗',
      schools: ['zengshanbuyi'],
    });

    expect(prompt).toContain('主卦');
    expect(prompt).toContain('官鬼');
  });

  it('奇门传递局式、排法与定局法', async () => {
    const result = await runDivination('qimen', now, undefined, {
      qimenScope: 'day',
      qimenLayout: 'feipan',
      qimenJuMethod: 'zhirun',
    });
    const prompt = await buildDivinationReadingPrompt('qimen', result);

    expect(result.v2Result?.method).toBe('qimen');
    expect(prompt).toContain('值符');
  });

  it('大六壬与金口诀正常出盘并可指定地分', async () => {
    const liurenPrompt = await buildDivinationReadingPrompt('liuren', await runDivination('liuren', now));
    const jkjResult = await runConfiguredJinkoujue('branch', '午', now);

    expect(liurenPrompt).toContain('四课');
    expect(jkjResult.v2Result?.method).toBe('jinkoujue');
  });

  it('太乙、小六壬、灵签与择日正常运作', async () => {
    const taiyiMonth = await runDivination('taiyi', now, undefined, { taiyiScope: 'month' });
    const xlrPrompt = await buildDivinationReadingPrompt('xiaoliuren', await runDivination('xiaoliuren', now));
    const ssgwPrompt = await buildDivinationReadingPrompt('ssgw', await runDivination('ssgw', now));
    const almanacRes = await runDivination('almanac', now, undefined, {
      almanacTopic: 'study',
      almanacStartDate: '2026-08-09',
      almanacEndDate: '2026-08-15',
      almanacWeekendPreference: 'prefer',
      almanacTimePreferences: ['morning'],
    });

    expect(taiyiMonth.v2Result?.method).toBe('taiyi');
    expect(xlrPrompt).toContain('小六壬');
    expect(ssgwPrompt).toContain('第');
    expect(almanacRes.v2Result?.method).toBe('almanac');
  });
});
