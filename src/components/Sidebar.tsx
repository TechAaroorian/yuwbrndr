import React, { useRef, useState } from 'react';
import {
  Trash2,
  ImagePlus,
  Upload,
  Check,
  LayoutTemplate,
  FileCode2,
  FolderOpen,
  AlertCircle,
  X,
  Type,
  Smile,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { UploadedAsset, ColorTheme, COLOR_THEMES } from '../types/studio';
import {
  calculateContrastRatio,
  generateProceduralPalette,
  type AccentStrategy,
} from '../utils/colorEngine';
import { evaluateDesignScore } from '../utils/designScore';

const ACCENT_STRATEGIES: Array<{ id: AccentStrategy; label: string }> = [
  { id: 'vibrant-complement', label: 'Complement' },
  { id: 'analogous', label: 'Analogous' },
  { id: 'monochrome', label: 'Mono' },
  { id: 'gold-ochre', label: 'Ochre' },
  { id: 'emerald', label: 'Emerald' },
];

interface Props {
  customCodeType: 'html' | 'canvas';
  customCode?: string;
  onLoadSample: (type: 'html' | 'canvas') => void;
  onOpenExamples: () => void;
  onOpenFonts?: () => void;
  onOpenStickers?: () => void;
  onClearCode: () => void;
  currentTheme?: ColorTheme;
  onSelectTheme?: (theme: ColorTheme) => void;
  userImage: string | null;
  setUserImage: React.Dispatch<React.SetStateAction<string | null>>;
  useAsBackground: boolean;
  setUseAsBackground: React.Dispatch<React.SetStateAction<boolean>>;
  onInsertImageToCode: (url: string) => void;
  activeTab?: 'templates' | 'assets';
  uploadedAssets?: UploadedAsset[];
  onAddAssets?: (files: FileList | File[]) => void;
  onRemoveAsset?: (id: string) => void;
  uploadError?: string | null;
  onClearUploadError?: () => void;
  onOpenAiPrompt?: () => void;
}

export const Sidebar: React.FC<Props> = ({
  customCodeType,
  customCode = '',
  onLoadSample,
  onOpenExamples,
  onOpenFonts,
  onOpenStickers,
  onClearCode,
  currentTheme,
  onSelectTheme,
  userImage,
  setUserImage,
  useAsBackground,
  setUseAsBackground,
  onInsertImageToCode,
  activeTab,
  uploadedAssets = [],
  onAddAssets,
  onRemoveAsset,
  uploadError,
  onClearUploadError,
  onOpenAiPrompt,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [internalTab, setInternalTab] = useState<'templates' | 'assets'>('templates');
  const [seedColor, setSeedColor] = useState<string>('#1e293b');
  const [accentStrategy, setAccentStrategy] = useState<AccentStrategy>('vibrant-complement');
  const [showWcagHelp, setShowWcagHelp] = useState<boolean>(false);
  const [showScoreTips, setShowScoreTips] = useState<boolean>(false);
  const currentTab = activeTab ?? internalTab;

  const activeContrast = currentTheme
    ? calculateContrastRatio(currentTheme.text, currentTheme.background)
    : 0;
  const contrastGrade = activeContrast >= 7 ? 'AAA' : activeContrast >= 4.5 ? 'AA' : 'Low';
  const designScore = currentTheme
    ? evaluateDesignScore(customCode, customCodeType, currentTheme)
    : null;

  const handleGeneratePalette = () => {
    if (!onSelectTheme) return;
    const palette = generateProceduralPalette(seedColor, { accentStrategy });
    onSelectTheme({
      id: `custom-${seedColor.replace('#', '')}-${accentStrategy}`,
      name: `Custom ${seedColor.toUpperCase()}`,
      primary: palette.accent,
      secondary: palette.borderAccent,
      accent: palette.accent,
      background: palette.background,
      surface: palette.surface,
      border: palette.border,
      text: palette.textPrimary,
      muted: palette.textMuted,
    });
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && onAddAssets) {
      onAddAssets(e.target.files);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && onAddAssets) {
      onAddAssets(e.dataTransfer.files);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div
      className="aar-u-flex aar-u-flex-col aar-u-h-full aar-u-w-full aar-u-overflow-hidden"
      aria-label={currentTab === 'templates' ? 'Templates and canvas settings' : 'Assets and media'}
    >
      {/* Pane Header matching Pro Studio layout */}
      <div className="aar-pane-header">
        <span>Templates & Assets</span>
      </div>

      <div className="aar-studio-library aar-stack aar-u-flex-1" data-gap="3">
        {/* Hidden File Input for Custom Image Upload (max 2MB, max 5 files) */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInputChange}
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          multiple
          className="aar-u-hidden"
        />

        <div className="aar-segmented aar-u-w-full" role="group" aria-label="Sidebar navigation">
          <button
            type="button"
            aria-pressed={currentTab === 'templates'}
            onClick={() => setInternalTab('templates')}
            data-size="sm"
            className="aar-u-flex-1 aar-u-justify-center"
          >
            Templates
          </button>
          <button
            type="button"
            aria-pressed={currentTab === 'assets'}
            onClick={() => setInternalTab('assets')}
            data-size="sm"
            className="aar-u-flex-1 aar-u-justify-center"
          >
            Assets
          </button>
        </div>

        {/* Tab 1: Templates */}
        {currentTab === 'templates' && (
          <div className="aar-stack" data-gap="3">
            <div className="aar-u-flex aar-u-items-center aar-u-gap-2 aar-u-font-bold aar-u-text-xs aar-u-font-mono">
              <LayoutTemplate className="aar-u-w-3.5 aar-u-h-3.5 aar-text-muted" />
              <span>TEMPLATES</span>
            </div>

            <button
              onClick={onOpenExamples}
              className="aar-button aar-u-w-full aar-u-flex aar-u-justify-center aar-u-gap-2"
              data-variant="primary"
              data-size="sm"
            >
              <FolderOpen className="aar-u-w-3.5 aar-u-h-3.5" />
              <span>Browse templates</span>
            </button>
            {onOpenAiPrompt && (
              <button
                onClick={onOpenAiPrompt}
                className="aar-button aar-u-w-full aar-u-flex aar-u-justify-center aar-u-gap-2"
                data-variant="ai"
                data-size="sm"
              >
                <Sparkles className="aar-u-w-3.5 aar-u-h-3.5" />
                <span>Generate with AI</span>
              </button>
            )}
            <button
              onClick={() => onLoadSample(customCodeType)}
              className="aar-button aar-u-w-full"
              data-size="sm"
            >
              Start with a sample
            </button>

            {/* Deterministic Design Score — works on every design */}
            {designScore && (
              <div className="aar-u-pt-2.5 aar-u-mt-1 aar-stack" data-gap="1">
                <div className="aar-u-flex aar-u-items-center aar-u-justify-between aar-u-text-xs aar-u-font-mono">
                  <span className="aar-u-text-text-muted aar-u-uppercase aar-u-tracking-wider">Design Score</span>
                  <button
                    type="button"
                    onClick={() => setShowScoreTips((prev) => !prev)}
                    aria-expanded={showScoreTips}
                    className="aar-badge"
                    title="Click to inspect breakdown and improvement tips"
                  >
                    {designScore.total}/100 · {designScore.grade}
                  </button>
                </div>
                {showScoreTips && (
                  <div className="aar-u-p-2.5 aar-u-rounded aar-u-bg-surface-subtle aar-u-text-xs aar-stack" data-gap="1">
                    <div className="aar-u-flex aar-u-items-center aar-u-justify-between aar-u-font-mono aar-u-text-text-muted">
                      <span>Color {designScore.breakdown.contrast}/35</span>
                      <span>Type {designScore.breakdown.typography}/35</span>
                      <span>Layout {designScore.breakdown.layout}/30</span>
                    </div>
                    {designScore.tips.length > 0 ? (
                      <ul className="aar-u-text-text-muted aar-stack" data-gap="1">
                        {designScore.tips.map((tip) => (
                          <li key={tip}>• {tip}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="aar-u-text-text-muted">Looks sharp — strong contrast, hierarchy, and safe-zone spacing.</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Canvas Backdrop / Theme Palette */}
            {currentTheme && onSelectTheme && (() => {
              const usesOwnColors = Boolean(designScore?.hasHardcodedColors && !designScore.usesThemeVars);
              return (
                <div className="aar-u-pt-2.5 aar-u-mt-1 aar-stack" data-gap="2">
                  <div className="aar-u-flex aar-u-items-center aar-u-justify-between aar-u-text-xs aar-u-font-mono aar-u-text-text-muted">
                    <span className="aar-u-uppercase aar-u-tracking-wider">
                      {usesOwnColors ? 'Canvas Backdrop' : 'Canvas Palette'}
                    </span>
                    <span className="aar-u-text-primary aar-u-font-bold">{currentTheme.name}</span>
                  </div>
                  <div className="aar-u-grid aar-u-grid-cols-5 aar-u-gap-1.5">
                    {Object.values(COLOR_THEMES).map((th) => (
                      <button
                        key={th.id}
                        onClick={() => onSelectTheme(th)}
                        className={`aar-swatch aar-button aar-u-flex aar-u-justify-center ${
                          th.id === currentTheme.id ? 'aar-u-ring-2 aar-u-scale-105 ' : ''
                        }`}
                        style={{ '--aar-swatch-color': th.primary } as React.CSSProperties}
                        title={th.name}
                        data-size="sm"
                      />
                    ))}
                  </div>

                  {usesOwnColors ? (
                    <p className="aar-u-text-xs aar-u-text-text-muted aar-u-leading-snug">
                      This design sets its own colors, so swatches only affect transparent backdrop areas. Use <code>var(--yb-bg)</code> for 1-click re-theming.
                    </p>
                  ) : (
                    /* Procedural Palette Generator & Live WCAG Contrast (shown when theme applies) */
                    <div className="aar-u-pt-2 aar-stack" data-gap="2">
                      <div className="aar-u-flex aar-u-items-center aar-u-justify-between aar-u-text-xs aar-u-font-mono">
                        <div className="aar-u-flex aar-u-items-center aar-u-gap-1">
                          <span className="aar-u-text-text-muted aar-u-uppercase aar-u-tracking-wider">WCAG Contrast</span>
                          <button
                            type="button"
                            onClick={() => setShowWcagHelp((prev) => !prev)}
                            aria-expanded={showWcagHelp}
                            aria-label="What is WCAG contrast?"
                            title="Explain WCAG contrast grades"
                            className="aar-icon-button"
                            data-variant="quiet"
                            data-size="sm"
                          >
                            <HelpCircle className="aar-u-w-3.5 aar-u-h-3.5 aar-text-muted" />
                          </button>
                        </div>
                        <span
                          className="aar-badge"
                          title={`Text (${currentTheme.text}) vs Background (${currentTheme.background})`}
                        >
                          {activeContrast.toFixed(1)}:1 · {contrastGrade}
                        </span>
                      </div>
                      {showWcagHelp && (
                        <div className="aar-u-p-2.5 aar-u-rounded aar-u-bg-surface-subtle aar-u-text-xs aar-stack" data-gap="1">
                          <p className="aar-u-leading-snug">
                            Measures text-to-background readability (<strong>1:1</strong> to <strong>21:1</strong>) so slides stay legible on mobile feeds.
                          </p>
                          <ul className="aar-u-text-text-muted aar-stack" data-gap="1">
                            <li><strong>AAA (7.0:1+)</strong> — Best readability everywhere</li>
                            <li><strong>AA (4.5:1+)</strong> — Standard minimum for body text</li>
                            <li><strong>Low (&lt; 4.5:1)</strong> — Hard to read; try a darker/lighter pair</li>
                          </ul>
                          <p className="aar-u-text-text-muted aar-u-leading-snug">
                            Pick any base color below and click <strong>Apply</strong> to auto-generate a high-contrast theme.
                          </p>
                        </div>
                      )}
                      <div className="aar-stack" data-gap="1">
                        <span className="aar-u-text-xs aar-u-font-mono aar-u-text-text-muted aar-u-uppercase aar-u-tracking-wider">
                          Custom Theme (Base + Harmony)
                        </span>
                        <div className="aar-u-flex aar-u-items-center aar-u-gap-2">
                          <input
                            type="color"
                            value={seedColor}
                            onChange={(e) => setSeedColor(e.target.value)}
                            aria-label="Seed background color"
                            title="Pick a base background color"
                            className="aar-u-w-8 aar-u-h-7 aar-u-p-0 aar-u-border-0 aar-u-bg-transparent aar-u-cursor-pointer aar-u-shrink-0"
                          />
                          <select
                            value={accentStrategy}
                            onChange={(e) => setAccentStrategy(e.target.value as AccentStrategy)}
                            aria-label="Accent harmony strategy"
                            className="aar-input aar-u-flex-1 aar-u-text-xs"
                          >
                            {ACCENT_STRATEGIES.map((strategy) => (
                              <option key={strategy.id} value={strategy.id}>
                                {strategy.label}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={handleGeneratePalette}
                            className="aar-button"
                            data-variant="primary"
                            data-size="sm"
                            title="Generate WCAG-safe palette from base color"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* Tab 2: Assets */}
        {currentTab === 'assets' && (
          <div className="aar-stack" data-gap="3">
            <div className="aar-u-grid aar-u-grid-cols-2 aar-u-gap-2">
              {onOpenFonts && (
                <button onClick={onOpenFonts} className="aar-button aar-u-flex aar-u-justify-center aar-u-gap-2" data-size="sm">
                  <Type className="aar-u-w-4 aar-u-h-4 aar-u-text-primary" /> Fonts
                </button>
              )}
              {onOpenStickers && (
                <button onClick={onOpenStickers} className="aar-button aar-u-flex aar-u-justify-center aar-u-gap-2" data-size="sm">
                  <Smile className="aar-u-w-4 aar-u-h-4 aar-u-text-amber-400" /> Stickers
                </button>
              )}
            </div>

            {/* CUSTOM ASSET UPLOAD & GALLERY (MAX 2MB, MAX 5 FILES) */}
            <div className="aar-file-intake aar-stack" data-gap="3">
              <div className="aar-u-flex aar-u-items-center aar-u-justify-between">
                <label className="aar-u-text-xs aar-u-font-mono aar-u-uppercase aar-u-font-bold aar-u-flex aar-u-items-center aar-u-gap-1.5">
                  <ImagePlus className="aar-u-w-3.5 aar-u-h-3.5 aar-text-muted" />
                  <span>IMAGES</span>
                </label>
                <span className="aar-badge">
                  {uploadedAssets.length}/5
                </span>
              </div>

              {/* Upload Error Alert */}
              {uploadError && (
                <div className="aar-u-p-2.5 aar-u-rounded aar-u-bg-rose-950-80 aar-u-text-rose-200 aar-u-text-xs aar-u-flex aar-u-items-start aar-u-gap-2 aar-u-animate-in aar-u-fade-in aar-u-duration-150">
                  <AlertCircle className="aar-u-w-4 aar-u-h-4 aar-u-text-rose-400 aar-u-shrink-0 aar-u-mt-0.5" />
                  <div className="aar-u-flex-1 aar-u-text-sm aar-u-leading-tight">{uploadError}</div>
                  {onClearUploadError && (
                    <button
                      onClick={onClearUploadError}
                      className="aar-button"
                      title="Dismiss error" data-size="sm"
                    >
                      <X className="aar-u-w-3.5 aar-u-h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {/* Upload Trigger / Dropzone */}
              {uploadedAssets.length < 5 ? (
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  role="button" tabIndex={0} aria-label="Upload images"
                  onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); fileInputRef.current?.click(); } }}
                  className="aar-dropzone" data-drag-active={isDragging}
                >
                  <Upload className="aar-u-w-5 aar-u-h-5 aar-u-text-primary aar-u-transition-transform" />
                  <span className="aar-u-text-xs aar-u-font-semibold">
                    Upload Image ({5 - uploadedAssets.length} slot{5 - uploadedAssets.length > 1 ? 's' : ''} left)
                  </span>
                  <span className="aar-u-text-xs aar-u-text-text-muted aar-u-font-mono">
                    PNG, JPG, SVG, WebP • Max 2MB
                  </span>
                </div>
              ) : (
                <div className="aar-u-p-2.5 aar-u-rounded aar-u-bg-amber-500-10 aar-u-text-amber-300 aar-u-text-sm aar-u-font-mono aar-u-text-center">
                  Max 5 assets reached. Remove one to upload more.
                </div>
              )}

              {/* Uploaded Assets List */}
              {uploadedAssets.length > 0 && (
                <div className="aar-u-space-y-2 aar-u-pt-1">
                  {uploadedAssets.map((asset) => {
                    const isCurrentBg = userImage === asset.url && useAsBackground;
                    return (
                      <div
                        key={asset.id}
                        className="aar-u-p-2.5 aar-u-rounded aar-u-bg-surface-subtle aar-u-space-y-2 aar-u-transition-all"
                      >
                        <div className="aar-u-flex aar-u-items-center aar-u-gap-2.5">
                          <img
                            src={asset.url}
                            alt={asset.name}
                            className="aar-u-w-10 aar-u-h-10 aar-u-rounded aar-u-object-cover aar-u-shrink-0 aar-u-bg-black-40"
                          />
                          <div className="aar-u-flex-1 aar-u-min-w-0">
                            <div className="aar-u-text-xs aar-u-font-semibold aar-u-text-text aar-u-truncate" title={asset.name}>
                              {asset.name}
                            </div>
                            <div className="aar-u-text-xs aar-u-text-text-muted aar-u-font-mono">
                              {formatSize(asset.size)}
                            </div>
                          </div>
                          {onRemoveAsset && (
                            <button
                              onClick={() => onRemoveAsset(asset.id)}
                              className="aar-button"
                              title="Delete asset" data-size="sm"
                            >
                              <Trash2 className="aar-u-w-3.5 aar-u-h-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Quick actions for this asset */}
                        <div className="aar-u-grid aar-u-grid-cols-2 aar-u-gap-1.5 aar-u-pt-1">
                          <button
                            onClick={() => {
                              if (userImage === asset.url && useAsBackground) {
                                setUseAsBackground(false);
                              } else {
                                setUserImage(asset.url);
                                setUseAsBackground(true);
                              }
                            }}
                            className={`aar-button aar-u-flex aar-u-justify-center aar-u-gap-1 ${
                              isCurrentBg
                                ? 'aar-u-bg-emerald-500-20 aar-u-text-emerald-300'
                                : 'aar-u-bg-surface-raised aar-u-text-text aar-u-hover-text-text'
                            }`}
                            title="Toggle as canvas background" data-size="sm"
                          >
                            <Check className={`aar-u-w-3 aar-u-h-3 ${isCurrentBg ? 'aar-u-opacity-100 aar-u-text-emerald-400' : 'aar-u-opacity-30'}`} />
                            <span>{isCurrentBg ? 'Bg: Active' : 'Set Bg'}</span>
                          </button>

                          <button
                            onClick={() => onInsertImageToCode(asset.url)}
                            className="aar-button aar-u-flex aar-u-justify-center aar-u-gap-1" data-variant="primary"
                            title="Inject <img> tag into code" data-size="sm"
                          >
                            <span>+ To Code</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Canvas Quick Actions */}
        <div className="aar-u-pt-3 aar-u-mt-auto aar-stack" data-gap="2">
          <label className="aar-u-text-xs aar-u-font-mono aar-u-uppercase aar-u-text-text-muted aar-u-font-bold aar-u-block">
            Canvas Quick Actions
          </label>
          <div className="aar-u-grid aar-u-grid-cols-2 aar-u-gap-2">
            <button
              onClick={onClearCode}
              className="aar-button aar-u-flex aar-u-justify-center aar-u-gap-1.5"
              title="Clear code to empty canvas"
              data-size="sm"
            >
              <Trash2 className="aar-u-w-3.5 aar-u-h-3.5" />
              <span>Clear</span>
            </button>

            <button
              onClick={() => onLoadSample(customCodeType)}
              className="aar-button aar-u-flex aar-u-justify-center aar-u-gap-1.5"
              data-variant="quiet"
              title="Load starter sample"
              data-size="sm"
            >
              <FileCode2 className="aar-u-w-3.5 aar-u-h-3.5" />
              <span>Load Starter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
