import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearDailyFortuneCache,
  generateDailyFortune,
  getCachedDailyFortune,
  isDailyFortuneProfileComplete,
  type DailyFortuneProfile,
} from './dailyFortune';

const sampleProfile: DailyFortuneProfile = {
  id: 'fortune-test-1',
  label: '时月',
  name: '时月',
  gender: 'female',
  dateType: 'solar',
  isLeapMonth: false,
  date: '1990-06-15',
  time: '12:00',
  timeBasis: 'clock',
  locationName: '北京市 东城区',
  latitude: '39.9042',
  longitude: '116.4074',
  timezone: '8',
};

describe('每日 / 每月 / 年度运势 V2 引擎', () => {
  beforeEach(() => {
    clearDailyFortuneCache();
  });

  it('校验个人运势档案完整性（含非精确时辰）', () => {
    expect(isDailyFortuneProfileComplete(sampleProfile)).toBe(true);
    expect(isDailyFortuneProfileComplete({ ...sampleProfile, clockKind: 'unknown', time: '' })).toBe(true);
    expect(isDailyFortuneProfileComplete({ ...sampleProfile, date: '' })).toBe(false);
  });

  it('支持通用今日运势、缓存命中与完整字段输出', async () => {
    const refDate = new Date('2026-08-08T12:00:00+08:00');
    expect(getCachedDailyFortune(refDate, null, 'today')).toBeNull();

    const result = await generateDailyFortune(refDate, null, 'today');
    expect(result.mode).toBe('general');
    expect(result.period).toBe('today');
    expect(result.scope).toBe('daily');
    expect(result.overallScore).toBeGreaterThanOrEqual(0);
    expect(result.overallScore).toBeLessThanOrEqual(100);
    expect(result.categories.length).toBeGreaterThan(0);
    expect(result.luckyElements.wuxing.length).toBeGreaterThan(0);
    expect(result.reference.itemSymbol).toBeTruthy();
    expect(result.modernAlmanac).not.toBeNull();
    expect(result.v2Result.method).toBe('fortune');
    expect(result.prompt.length).toBeGreaterThan(30);

    const cached = getCachedDailyFortune(refDate, null, 'today');
    expect(cached?.dateKey).toBe(result.dateKey);
    expect(cached?.overallScore).toBe(result.overallScore);
  });

  it('支持月运与年运周期推演及个人化运势', async () => {
    const refDate = new Date('2026-08-08T12:00:00+08:00');
    const [personalDaily, monthly, yearly] = await Promise.all([
      generateDailyFortune(refDate, sampleProfile, 'today'),
      generateDailyFortune(refDate, sampleProfile, 'month'),
      generateDailyFortune(refDate, sampleProfile, 'year'),
    ]);

    expect(personalDaily.mode).toBe('personalized');
    expect(personalDaily.v2Result.method).toBe('fortune');
    expect(monthly.scope).toBe('monthly');
    expect(monthly.periodTrend.length).toBeGreaterThan(0);
    expect(yearly.scope).toBe('yearly');
    expect(yearly.periodTrend.length).toBe(12);
  }, 20_000);
});
