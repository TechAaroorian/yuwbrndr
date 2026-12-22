import { describe, it, expect } from 'vitest';
import {
  clearDraft,
  DRAFT_STORAGE_KEY,
  hasShareHash,
  loadDraft,
  saveDraft,
} from './draftStorage';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('draftStorage', () => {
  it('saves and loads a valid design draft', () => {
    const storage = createMemoryStorage();
    const saved = saveDraft(
      {
        documentMode: 'design',
        customCodeType: 'html',
        customCode: '<div class="p-8">Hello</div>',
        presetId: 'linkedin-square',
        themeId: 'midnight',
        slides: [],
        activeSlideId: '',
      },
      storage
    );

    expect(saved).toBe(true);
    const loaded = loadDraft(storage);
    expect(loaded).not.toBeNull();
    expect(loaded?.version).toBe(1);
    expect(loaded?.customCode).toBe('<div class="p-8">Hello</div>');
    expect(loaded?.presetId).toBe('linkedin-square');
    expect(loaded?.themeId).toBe('midnight');
  });

  it('saves and loads slide deck drafts and filters invalid slides', () => {
    const storage = createMemoryStorage();
    storage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        documentMode: 'slides',
        customCodeType: 'canvas',
        customCode: 'ctx.fillRect(0, 0, 10, 10);',
        presetId: 'x-post',
        themeId: 'emerald',
        slides: [
          { id: 's1', name: 'Cover', codeType: 'canvas', code: 'ctx.fillRect(0, 0, 10, 10);' },
          { id: 123, bad: true },
        ],
        activeSlideId: 's1',
        updatedAt: 1000,
      })
    );

    const loaded = loadDraft(storage);
    expect(loaded?.slides).toHaveLength(1);
    expect(loaded?.slides[0].id).toBe('s1');
    expect(loaded?.activeSlideId).toBe('s1');
  });

  it('returns null for corrupted or wrong-version drafts', () => {
    const storage = createMemoryStorage();
    storage.setItem(DRAFT_STORAGE_KEY, '{not-json');
    expect(loadDraft(storage)).toBeNull();

    storage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ version: 99 }));
    expect(loadDraft(storage)).toBeNull();
  });

  it('clears saved draft cleanly', () => {
    const storage = createMemoryStorage();
    saveDraft(
      {
        documentMode: 'design',
        customCodeType: 'html',
        customCode: '<div>Test</div>',
        presetId: 'x-post',
        themeId: 'midnight',
        slides: [],
        activeSlideId: '',
      },
      storage
    );
    expect(loadDraft(storage)).not.toBeNull();
    clearDraft(storage);
    expect(loadDraft(storage)).toBeNull();
  });

  it('refuses to save oversized drafts over the safety cap', () => {
    const storage = createMemoryStorage();
    const saved = saveDraft(
      {
        documentMode: 'design',
        customCodeType: 'html',
        customCode: 'x'.repeat(600 * 1024),
        presetId: 'x-post',
        themeId: 'midnight',
        slides: [],
        activeSlideId: '',
      },
      storage
    );
    expect(saved).toBe(false);
    expect(loadDraft(storage)).toBeNull();
  });

  it('detects share hashes accurately', () => {
    expect(hasShareHash('#share=v1z.abc')).toBe(true);
    expect(hasShareHash('#foo=1&share=abc')).toBe(true);
    expect(hasShareHash('')).toBe(false);
    expect(hasShareHash('#other=1')).toBe(false);
  });
});
