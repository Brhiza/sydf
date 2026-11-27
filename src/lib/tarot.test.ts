import { describe, expect, it } from 'vitest';
import { runV2 } from './mingyuV2';
import { tarotSpreadOptions } from './tarot';

describe('塔罗牌阵适配', () => {
  it('同步 mingyu-v2 的全部 18 种牌阵', () => {
    expect(tarotSpreadOptions).toHaveLength(18);
    expect(tarotSpreadOptions.map(item => item.value)).toEqual(expect.arrayContaining([
      'holyTriangle',
      'universal',
      'fourElements',
      'hexagram',
      'relationship',
      'wealth',
      'problemSolving',
      'twelveHouses',
    ]));
    expect(tarotSpreadOptions.find(item => item.value === 'twelveHouses')).toMatchObject({
      label: '十二宫牌阵',
      count: 12,
    });
  });

  it('新牌阵使用 V2 提供的专属解读框架', async () => {
    const res = await runV2('tarot', {
      question: '这件事接下来会如何发展？',
      tarot: {
        spread: 'holyTriangle',
        manualCards: [
          { id: 1, reversed: false },
          { id: 2, reversed: true },
          { id: 3, reversed: false },
        ],
      },
    });
    const prompt = res.prompt?.text || '';

    expect((res.data as any).cards).toHaveLength(3);
    expect(prompt).toContain('塔罗');
    expect(prompt).toContain('圣三角');
  });
});
