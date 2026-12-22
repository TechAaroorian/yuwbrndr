import { describe, it, expect } from 'vitest';
import { COLOR_THEMES } from '../types/studio';
import { evaluateDesignScore } from './designScore';

describe('designScore', () => {
  it('returns null for empty code', () => {
    expect(evaluateDesignScore('   ', 'html', COLOR_THEMES.midnight)).toBeNull();
  });

  it('gives a high score to clean, theme-aware, well-padded HTML', () => {
    const code = `
      <div class="p-10 flex flex-col gap-4" style="background: var(--yb-bg); color: var(--yb-text);">
        <h1 class="text-4xl font-bold">System Design 101</h1>
        <p class="text-lg">Clean, scannable architecture card with a clear diagram.</p>
        <svg viewBox="0 0 100 100"></svg>
      </div>
    `;
    const result = evaluateDesignScore(code, 'html', COLOR_THEMES.midnight);
    expect(result).not.toBeNull();
    expect(result!.usesThemeVars).toBe(true);
    expect(result!.total).toBeGreaterThanOrEqual(85);
    expect(result!.grade).toBe('A');
  });

  it('warns about hardcoded colors, tiny text, and missing padding', () => {
    const code = `
      <div class="bg-slate-900 text-white">
        <span class="text-[10px]">Tiny unreadable note</span>
      </div>
    `;
    const result = evaluateDesignScore(code, 'html', COLOR_THEMES.midnight);
    expect(result).not.toBeNull();
    expect(result!.hasHardcodedColors).toBe(true);
    expect(result!.tips.some((t) => t.includes('Hardcoded colors'))).toBe(true);
    expect(result!.tips.some((t) => t.includes('Tiny font'))).toBe(true);
    expect(result!.tips.some((t) => t.includes('padding'))).toBe(true);
  });

  it('penalizes overly dense slides (>120 words)', () => {
    const longCopy = Array.from({ length: 140 }, (_, i) => `word${i}`).join(' ');
    const code = `<div class="p-8"><h1 class="text-3xl">Title</h1><p>${longCopy}</p></div>`;
    const result = evaluateDesignScore(code, 'html', COLOR_THEMES.midnight);
    expect(result).not.toBeNull();
    expect(result!.wordCount).toBeGreaterThan(120);
    expect(result!.tips.some((t) => t.includes('Dense slide'))).toBe(true);
  });

  it('evaluates canvas 2D JavaScript designs', () => {
    const code = `
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#312e81');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.font = 'bold 48px Inter';
      ctx.fillStyle = '#f8fafc';
      ctx.fillText('Canvas Ready', 80, 120);
    `;
    const result = evaluateDesignScore(code, 'canvas', COLOR_THEMES.midnight);
    expect(result).not.toBeNull();
    expect(result!.total).toBeGreaterThanOrEqual(80);
  });
});
