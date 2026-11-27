import { describe, expect, it } from 'vitest';
import { methodIds } from 'mingyu-v2';
import { repromptV2, runV2 } from './mingyuV2';
import { runMultiHecan } from './multiHecan';
import { runRangeScanInBackground } from './rangeScan';
import { parseNameNumberHistory, parseStoredHistory } from './historyImport';
import { toV2AstroBirth, toV2BaziBirthOrRange, toV2QimenLifetimeBirth, toV2QizhengBirth, type BirthForm } from './v2Birth';

const birthSolar: BirthForm = {
  name: '测试命造',
  gender: 'female',
  date: '1992-08-16',
  dateType: 'solar',
  isLeapMonth: false,
  time: '14:30',
  timeBasis: 'trueSolar',
  locationName: '北京市 东城区',
  latitude: '39.9042',
  longitude: '116.4074',
  timezone: '8',
};

const partnerSolar: BirthForm = {
  name: '伴侣案例',
  gender: 'male',
  date: '1990-05-20',
  dateType: 'solar',
  isLeapMonth: false,
  time: '10:00',
  timeBasis: 'trueSolar',
  locationName: '上海市 黄浦区',
  latitude: '31.2304',
  longitude: '121.4737',
  timezone: '8',
};

const baziBirth = toV2BaziBirthOrRange(birthSolar);
const partnerBaziBirth = toV2BaziBirthOrRange(partnerSolar);
const astroBirth = toV2AstroBirth(birthSolar);
const partnerAstroBirth = toV2AstroBirth(partnerSolar);
const qizhengBirth = toV2QizhengBirth(birthSolar);

const METHOD_INPUTS: Record<string, Record<string, unknown>> = {
  bazi: { question: '请看原局格局', gender: 'female', ...baziBirth, referenceTime: '2026-08-08T12:00:00+08:00' },
  ziwei: { question: '请看紫微命盘', gender: 'female', ...baziBirth },
  astrolabe: { question: '请看星盘', birth: astroBirth },
  qizheng: { question: '请看七政四余', birth: qizhengBirth },
  'bazi-ziwei': { question: '八字紫微合参', gender: 'female', ...baziBirth },
  'bazi-synastry': { question: '两人八字合盘', relationship: 'marriage', person1: { gender: 'female', ...(baziBirth.birth!) }, person2: { gender: 'male', ...(partnerBaziBirth.birth!) } },
  'ziwei-synastry': { question: '两人紫微合盘', relationship: 'marriage', person1: { gender: 'female', ...baziBirth }, person2: { gender: 'male', ...partnerBaziBirth } },
  'astrolabe-synastry': { question: '两人星盘合盘', person1: astroBirth, person2: partnerAstroBirth },
  'astrolabe-range': {
    question: '星盘出生时段扫描',
    birth: astroBirth,
    range: { start: '1992-08-16T14:30:00+08:00', end: '1992-08-16T14:30:10+08:00', pageSize: 10 },
  },
  'qizheng-range': {
    question: '七政出生时段扫描',
    birth: qizhengBirth,
    range: { start: '1992-08-16T14:30:00+08:00', end: '1992-08-16T14:30:10+08:00', pageSize: 10 },
  },
  'bazi-reverse': { pillars: { year: '壬申', month: '戊申', day: '甲寅', hour: '辛未' }, startYear: 1990, endYear: 1995 },
  'qimen-lifetime': { question: '奇门终身局', gender: 'female', birth: toV2QimenLifetimeBirth(birthSolar) },
  minglu: { question: '命录综合', gender: 'female', ...baziBirth, include: { ziwei: true } },
  fortune: { question: '今日运势', scope: 'daily', target: { year: 2026, month: 8, day: 8 } },
  meihua: { question: '梅花占问', divinationTime: '2026-08-08T12:00:00+08:00', meihua: { method: 'random' } },
  liuyao: { question: '六爻占问', divinationTime: '2026-08-08T12:00:00+08:00', liuyao: { method: 'time' } },
  qimen: { question: '奇门占问', divinationTime: '2026-08-08T12:00:00+08:00', qimen: { method: 'zhuanpan', scope: 'hour' } },
  liuren: { question: '大六壬占问', divinationTime: '2026-08-08T12:00:00+08:00' },
  jinkoujue: { question: '金口诀占问', divinationTime: '2026-08-08T12:00:00+08:00', jinkoujue: { method: 'time' } },
  xiaoliuren: { question: '小六壬占问', divinationTime: '2026-08-08T12:00:00+08:00' },
  taiyi: { question: '太乙神数', taiyi: { scope: 'year', year: 2026 } },
  'wuyun-liuqi': { question: '五运六气', wuyun: { year: 2026 } },
  'huangji-jingshi': { question: '皇极经世', huangji: { mode: 'year', year: 2026 } },
  tarot: { question: '塔罗占卜', tarot: { spread: 'single', manualCards: [{ id: 1, reversed: false }] } },
  lenormand: { question: '雷诺曼占卜', lenormand: { spread: 'single', manualCardIds: [1] } },
  ssgw: { question: '灵签占问', divinationTime: '2026-08-08T12:00:00+08:00', ssgw: { method: 'manual', number: 18 } },
  zhuge: { question: '诸葛神数', zhuge: { method: 'text', text: '平安喜' } },
  'random-divination': { question: '随缘起占' },
  bazhai: { question: '八宅命卦', person: { kind: 'gua', mingGua: '坎' }, house: { kind: 'mountain', sitMountain: '壬' } },
  xuankong: { question: '玄空飞星', construction: { year: 2015 }, orientation: { kind: 'mountain', sitMountain: '壬' }, mode: '下卦' },
  residential: { question: '住宅综合', person: { kind: 'gua', mingGua: '坎' }, orientation: { kind: 'mountain', sitMountain: '壬' }, construction: { year: 2015 } },
  almanac: { question: '择日', topic: 'study', startDate: '2026-08-08', endDate: '2026-08-12' },
  calendar: { calendar: { kind: 'solar-term', year: 2026 } },
  'chinese-naming': { question: '取名建议', surname: '李', gender: 'female', limit: 2 },
  'chinese-name': { question: '测名', fullName: '李清照' },
  'character-query': { question: '查字', query: { kind: 'text', text: '木水', includeReferences: true } },
  'number-energy': { question: '号码分析', value: '13800138000', purpose: 'phone' },
  zhouyi: { query: { kind: 'hexagram', id: 1 } },
  instant: { question: '此刻事件盘', type: 'bazi', at: '2026-08-08T12:00:00+08:00' },
};

describe('命语 V2 全量适配验证', () => {
  it('全部 39 项 V2 method 均可正常执行并返回结果', async () => {
    expect(methodIds.length).toBe(39);
    const missing = methodIds.filter((m) => !(m in METHOD_INPUTS));
    expect(missing).toEqual([]);

    for (const method of methodIds) {
      const res = await runV2(method, METHOD_INPUTS[method]!);
      expect(res.method, method).toBe(method);
      expect(res.version, method).toMatch(/^2\./);
      expect(res.data, method).toBeTruthy();
    }
  }, 60_000);

  it('repromptV2 支持免重算追问、流派切换与多语言输出', async () => {
    const base = await runV2('bazi', { ...METHOD_INPUTS.bazi! });
    const zhTw = await repromptV2(base, '只看近两年财运走向', {
      outputLanguage: 'zh-TW',
      prompt: { schools: ['ziping'], includeClassics: false },
    });
    const enOut = await repromptV2(base, 'Career outlook?', {
      outputLanguage: 'en',
      prompt: { schools: ['mangpai'], includeClassics: true },
    });

    expect(zhTw.source).toBe('caller-supplied-result');
    expect(zhTw.prompt.text).toMatch(/Traditional Chinese|zh-TW|繁體中文/);
    expect(enOut.prompt.text).toMatch(/English|Respond/i);
  });

  it('支持非精确出生时刻（shichen / unknown / birthRange）', async () => {
    const shichenBazi = await runV2('bazi', {
      question: '按时辰定盘',
      gender: 'female',
      birth: { calendar: 'solar', year: 1992, month: 8, day: 16, clock: { kind: 'shichen', index: 7 } },
    });
    const unknownBazi = await runV2('bazi', {
      question: '未知时辰',
      gender: 'female',
      birth: { calendar: 'solar', year: 1992, month: 8, day: 16, clock: { kind: 'unknown' } },
    });
    const rangeBazi = await runV2('bazi', {
      question: '区间排盘',
      gender: 'female',
      birthRange: {
        start: '1992-08-16T12:00:00+08:00',
        end: '1992-08-16T14:00:00+08:00',
      },
    });
    const unknownZiwei = await runV2('ziwei', {
      question: '未知时辰紫微',
      gender: 'female',
      birth: { calendar: 'solar', year: 1992, month: 8, day: 16, clock: { kind: 'unknown' } },
    });

    expect(shichenBazi.data).toBeTruthy();
    expect((unknownBazi.data as any).unknown).toBeTruthy();
    expect((rangeBazi.data as any).range || rangeBazi.summary).toBeTruthy();
    expect(Array.isArray((unknownZiwei.data as any).unknown?.candidates)).toBe(true);
  });

  it('支持康熙字典分片按需加载与西洋星盘四小行星计算', async () => {
    const charRes = await runV2('character-query', {
      question: '查康熙原文',
      query: { kind: 'text', text: '李', includeReferences: true },
    });
    const astroRes = await runV2('astrolabe', {
      question: '含小行星本命星盘',
      birth: astroBirth,
      options: { houseSystem: 'whole_sign', includeAsteroids: true },
    });

    expect(JSON.stringify(charRes.data)).toContain('李');
    const pointNames = ((astroRes.data as any).points || []).map((p: any) => `${p.id}:${p.name}`);
    expect(pointNames.some((n: string) => /ceres|pallas|juno|vesta|谷神|智神|婚神|灶神/i.test(n))).toBe(true);
  });

  it('runRangeScanInBackground、runMultiHecan 与历史记录兼容正常', async () => {
    const scanRes = await runRangeScanInBackground('astrolabe-range', {
      question: '区间扫秒校验',
      birth: astroBirth,
      range: { start: '1992-08-16T14:30:00+08:00', end: '1992-08-16T14:30:05+08:00', pageSize: 5 },
    });
    expect(scanRes.summary.title).toBeTruthy();
    expect(scanRes.prompt.text.length).toBeGreaterThan(20);

    const hecan = await runMultiHecan({
      birth: birthSolar,
      systems: ['bazi', 'ziwei', 'qimen-lifetime'],
      question: '三盘综合印证',
      flowYear: 2026,
    });
    expect(hecan.entries.length).toBe(3);
    expect(hecan.combinedPrompt).toContain('【八字】');

    const parsedHistory = parseStoredHistory([
      {
        id: 'legacy-km-1',
        kind: 'name-number',
        tool: 'kongming',
        methodLabel: '孔明神卦',
        question: '此行可否成行？',
        createdAt: Date.now(),
        result: { title: '第一课', summary: '顺遂', prompt: '求签提示', sections: [] },
      },
      {
        id: 'v2-zhouyi-1',
        kind: 'zhouyi',
        methodLabel: '周易经文',
        question: '查乾卦',
        createdAt: Date.now(),
        result: { title: '乾' },
      },
    ]);
    expect(parsedHistory).toHaveLength(2);
    expect(parseNameNumberHistory([])).toEqual([]);
  }, 30_000);
});
