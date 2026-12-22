import { calculateContrastRatio } from './colorEngine';
import type { ColorTheme } from '../types/studio';

export interface DesignScoreBreakdown {
  contrast: number;    // 0 - 35
  typography: number;  // 0 - 35
  layout: number;      // 0 - 30
}

export interface DesignScoreResult {
  total: number;       // 0 - 100
  grade: 'A' | 'B' | 'C' | 'D';
  breakdown: DesignScoreBreakdown;
  usesThemeVars: boolean;
  hasHardcodedColors: boolean;
  wordCount: number;
  tips: string[];
}

function stripMarkup(code: string): string {
  return code
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHardcodedHexColors(code: string): string[] {
  const matches = code.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  return Array.from(new Set(matches.map((c) => c.toLowerCase())));
}

function detectTinyText(code: string): string | null {
  const arbitraryTw = code.match(/text-\[(8|9|10|11)px\]/);
  if (arbitraryTw) return arbitraryTw[0];

  const inlinePx = code.match(/font-size\s*:\s*([0-9]|1[01])px/i);
  if (inlinePx) return inlinePx[0];

  if (/\btext-\[0?\.[0-5]rem\]/i.test(code)) return 'sub-10px text';
  return null;
}

function hasBreathingRoom(code: string): boolean {
  return /\bp-(6|7|8|9|10|11|12|14|16)\b|\bpx-(6|8|10|12)\b|\bpy-(6|8|10|12)\b|padding\s*:\s*(2[4-9]|[3-9]\d|\d{3,})px/i.test(code);
}

function hasStructuredLayout(code: string): boolean {
  return /\b(flex|grid)\b|display\s*:\s*(flex|grid)/i.test(code);
}

function hasHeadingHierarchy(code: string): boolean {
  return /<h[1-3]\b|\btext-(2xl|3xl|4xl|5xl|6xl|7xl)\b/i.test(code);
}

function hasVisualElement(code: string): boolean {
  return /<svg\b|data-rough-|<canvas\b|<img\b|gradient/i.test(code);
}

export function evaluateDesignScore(
  code: string,
  codeType: 'html' | 'canvas',
  theme: ColorTheme
): DesignScoreResult | null {
  const trimmed = code.trim();
  if (!trimmed) return null;

  const tips: string[] = [];

  // 1. Contrast & Theme Compatibility (max 35)
  let contrast = 25;
  const usesThemeVars = /var\(--yb-/.test(trimmed);
  const hardcodedHexes = extractHardcodedHexColors(trimmed);
  const hasHardcodedColors =
    hardcodedHexes.length > 0 ||
    /\b(bg|text|border)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/.test(trimmed);

  const themeContrast = calculateContrastRatio(theme.text, theme.background);

  if (codeType === 'html') {
    if (usesThemeVars) {
      contrast = themeContrast >= 7 ? 35 : themeContrast >= 4.5 ? 30 : 18;
      if (themeContrast < 4.5) {
        tips.push(`Active theme contrast is low (${themeContrast.toFixed(1)}:1). Try a higher-contrast palette.`);
      }
    } else if (hasHardcodedColors) {
      // Score based on whether hardcoded pair hints at dark/light separation
      const hasDarkAndLight =
        hardcodedHexes.some((h) => {
          try {
            return calculateContrastRatio(h, '#000000') < 4;
          } catch {
            return false;
          }
        }) &&
        hardcodedHexes.some((h) => {
          try {
            return calculateContrastRatio(h, '#ffffff') < 4;
          } catch {
            return false;
          }
        });

      contrast = hasDarkAndLight ? 28 : 22;
      tips.push('Hardcoded colors detected — use var(--yb-bg) / var(--yb-text) so palette switches recolor your design.');
    } else {
      contrast = themeContrast >= 7 ? 33 : themeContrast >= 4.5 ? 28 : 16;
      if (themeContrast < 4.5) {
        tips.push(`Active theme contrast is low (${themeContrast.toFixed(1)}:1).`);
      }
    }
  } else {
    // Canvas 2D JS mode
    contrast = themeContrast >= 7 ? 32 : themeContrast >= 4.5 ? 27 : 18;
    if (hardcodedHexes.length < 2) {
      tips.push('Use at least 2 distinct colors in your Canvas script for clear visual hierarchy.');
    }
  }

  // 2. Typography & Mobile Readability (max 35)
  let typography = 25;
  const plainText = codeType === 'html' ? stripMarkup(trimmed) : '';
  const wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;

  if (codeType === 'html') {
    const tinyMatch = detectTinyText(trimmed);
    if (tinyMatch) {
      typography -= 10;
      tips.push(`Tiny font detected (${tinyMatch}) — keep text ≥ 14px for mobile feeds.`);
    }

    if (hasHeadingHierarchy(trimmed)) {
      typography += 6;
    } else {
      tips.push('Add a bold headline (e.g. <h1> or text-3xl+) to create clear visual hierarchy.');
    }

    if (wordCount > 120) {
      typography -= 10;
      tips.push(`Dense slide (${wordCount} words) — consider trimming or splitting into a carousel.`);
    } else if (wordCount > 0 && wordCount <= 80) {
      typography += 4;
    }
  } else {
    if (/\.font\s*=/.test(trimmed)) {
      typography += 6;
    } else {
      tips.push('Set ctx.font explicitly for crisp headings and labels.');
    }
    if (/fillText|strokeText/.test(trimmed)) {
      typography += 4;
    }
  }

  typography = Math.max(0, Math.min(35, typography));

  // 3. Layout & Visual Craft (max 30)
  let layout = 14;
  if (codeType === 'html') {
    if (hasBreathingRoom(trimmed)) {
      layout += 6;
    } else {
      tips.push('Add outer padding (e.g. p-8 or p-10) so content stays inside platform safe zones.');
    }
    if (hasStructuredLayout(trimmed)) {
      layout += 5;
    }
    if (hasVisualElement(trimmed)) {
      layout += 5;
    }
  } else {
    if (/width|height/.test(trimmed)) layout += 8;
    if (/rough|bezier|arc|roundRect|createLinearGradient/.test(trimmed)) layout += 8;
  }

  layout = Math.max(0, Math.min(30, layout));

  const total = Math.max(0, Math.min(100, contrast + typography + layout));
  const grade: 'A' | 'B' | 'C' | 'D' =
    total >= 85 ? 'A' : total >= 70 ? 'B' : total >= 50 ? 'C' : 'D';

  return {
    total,
    grade,
    breakdown: { contrast, typography, layout },
    usesThemeVars,
    hasHardcodedColors,
    wordCount,
    tips,
  };
}
