import { describe, expect, it } from 'vitest';
import {
  PROMPT_SCHOOL_METHODS,
  getPromptSchoolChoiceOptions,
  getPromptSchoolMethod,
  isPromptSchoolChoiceEnabled,
  normalizePromptSchoolChoices,
  resolvePromptSchoolIds,
} from './promptSchools';

describe('完整模式流派选择（V2 全部 19 门术数）', () => {
  it('默认启用当前术数的全部流派', () => {
    expect(PROMPT_SCHOOL_METHODS).toHaveLength(19);
    expect(resolvePromptSchoolIds('bazi', 'master', undefined)).toEqual([
      'ziping',
      'mangpai',
      'xinpai',
      'tiaohou',
      'geju',
    ]);
  });

  it('单一流派只传入一个选项', () => {
    expect(resolvePromptSchoolIds('bazi', 'master', { bazi: 'mangpai' })).toEqual(['mangpai']);
  });

  it('非完整模式不启用流派合参', () => {
    expect(resolvePromptSchoolIds('bazi', 'beginner', { bazi: 'all' })).toEqual([]);
    expect(resolvePromptSchoolIds('bazi', 'basic', { bazi: 'ziping' })).toEqual([]);
  });

  it('无效的旧存储值回退为全部流派', () => {
    expect(normalizePromptSchoolChoices({ bazi: 'unknown', liuyao: 'huozhulin' })).toEqual({
      bazi: 'all',
      liuyao: 'huozhulin',
    });
    expect(resolvePromptSchoolIds('bazi', 'master', { bazi: 'unknown' })).toEqual([
      'ziping',
      'mangpai',
      'xinpai',
      'tiaohou',
      'geju',
    ]);
  });

  it('灵签不提供流派选项', () => {
    expect(getPromptSchoolMethod('ssgw')).toBeNull();
  });

  it('V2 支持 19 门术数完整流派体系', () => {
    expect(isPromptSchoolChoiceEnabled('bazi')).toBe(true);
    expect(isPromptSchoolChoiceEnabled('ziwei')).toBe(true);
    expect(isPromptSchoolChoiceEnabled('astrolabe')).toBe(true);
    expect(isPromptSchoolChoiceEnabled('liuyao')).toBe(true);
    expect(isPromptSchoolChoiceEnabled('tarot')).toBe(true);
    expect(resolvePromptSchoolIds('liuyao', 'master', { liuyao: 'zengshanbuyi' })).toEqual(['zengshanbuyi']);
    expect(getPromptSchoolChoiceOptions('tarot').length).toBeGreaterThan(1);
  });

  it('选择列表与 V2 流派体系对齐', () => {
    const options = getPromptSchoolChoiceOptions('ziwei');
    expect(options[0]?.value).toBe('all');
    expect(options[0]?.label).toContain('默认');
    expect(options.map((item) => item.value)).toEqual(['all', 'sanhe', 'feixing', 'sihua', 'zhongzhou']);
    expect(resolvePromptSchoolIds('ziwei', 'master', {})).toEqual(['sanhe', 'feixing', 'sihua', 'zhongzhou']);
    expect(resolvePromptSchoolIds('astrolabe', 'master', {})).toEqual(['modern', 'traditional', 'hellenistic', 'timing']);
  });
});
