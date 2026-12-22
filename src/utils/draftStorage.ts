import type { StudioSlide } from '../components/SlideStrip';

export const DRAFT_STORAGE_KEY = 'yuwbrndr-draft-v1';
const MAX_DRAFT_BYTES = 512 * 1024; // 512 KB safety cap

export interface DraftSnapshot {
  version: 1;
  documentMode: 'design' | 'slides';
  customCodeType: 'html' | 'canvas';
  customCode: string;
  presetId: string;
  themeId: string;
  slides: StudioSlide[];
  activeSlideId: string;
  updatedAt: number;
}

function isValidSlide(value: unknown): value is StudioSlide {
  if (!value || typeof value !== 'object') return false;
  const slide = value as Record<string, unknown>;
  return (
    typeof slide.id === 'string' &&
    typeof slide.name === 'string' &&
    (slide.codeType === 'html' || slide.codeType === 'canvas') &&
    typeof slide.code === 'string'
  );
}

export function hasShareHash(hash: string): boolean {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  return params.has('share');
}

export function loadDraft(storage: Storage | null = typeof window !== 'undefined' ? window.localStorage : null): DraftSnapshot | null {
  if (!storage) return null;

  try {
    const raw = storage.getItem(DRAFT_STORAGE_KEY);
    if (!raw || raw.length > MAX_DRAFT_BYTES) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    const record = parsed as Record<string, unknown>;
    if (record.version !== 1) return null;
    if (record.documentMode !== 'design' && record.documentMode !== 'slides') return null;
    if (record.customCodeType !== 'html' && record.customCodeType !== 'canvas') return null;
    if (typeof record.customCode !== 'string') return null;
    if (typeof record.presetId !== 'string' || typeof record.themeId !== 'string') return null;

    const slides = Array.isArray(record.slides)
      ? record.slides.filter(isValidSlide)
      : [];

    const activeSlideId = typeof record.activeSlideId === 'string' ? record.activeSlideId : '';
    const updatedAt = typeof record.updatedAt === 'number' ? record.updatedAt : Date.now();

    return {
      version: 1,
      documentMode: record.documentMode,
      customCodeType: record.customCodeType,
      customCode: record.customCode,
      presetId: record.presetId,
      themeId: record.themeId,
      slides,
      activeSlideId,
      updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveDraft(
  snapshot: Omit<DraftSnapshot, 'version' | 'updatedAt'>,
  storage: Storage | null = typeof window !== 'undefined' ? window.localStorage : null
): boolean {
  if (!storage) return false;

  try {
    const payload: DraftSnapshot = {
      version: 1,
      ...snapshot,
      updatedAt: Date.now(),
    };
    const serialized = JSON.stringify(payload);
    if (serialized.length > MAX_DRAFT_BYTES) return false;

    storage.setItem(DRAFT_STORAGE_KEY, serialized);
    return true;
  } catch {
    return false;
  }
}

export function clearDraft(storage: Storage | null = typeof window !== 'undefined' ? window.localStorage : null): void {
  if (!storage) return;
  try {
    storage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
