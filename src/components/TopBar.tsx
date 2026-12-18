import React from 'react';
import { Map, GitCommitHorizontal, BookOpen, Users, Volume2, VolumeX, RotateCcw, Home } from 'lucide-react';
import { Language, SubtitleMode } from '../types/game';

interface TopBarProps {
  language: Language;
  subtitleMode: SubtitleMode;
  onChangeSubtitleMode: (mode: SubtitleMode) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenMap: () => void;
  onOpenTimeline: () => void;
  onOpenKnowledge: () => void;
  onOpenCharacters: () => void;
  onReturnTitle?: () => void;
  onRestart?: () => void;
  showGameActions: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  language,
  subtitleMode,
  onChangeSubtitleMode,
  soundEnabled,
  onToggleSound,
  onOpenMap,
  onOpenTimeline,
  onOpenKnowledge,
  onOpenCharacters,
  onReturnTitle,
  onRestart,
  showGameActions,
}) => {
  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  const modeOptions: { id: SubtitleMode; label: string }[] = [
    { id: 'zh', label: '中文' },
    { id: 'dual', label: language === 'en' ? 'Dual' : '雙語' },
    { id: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#1B263B]/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onReturnTitle}
          className="text-left text-sm sm:text-lg font-bold tracking-tight text-[#1B263B] hover:text-[#23395B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23395B] cursor-pointer"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {t('說出口之後', 'After The Truth')}
        </button>

        {/* Zone 2: Clean Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
          <button
            type="button"
            onClick={onOpenMap}
            className="flex items-center gap-1.5 hover:text-[#1B263B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Map className="w-4 h-4" />
            <span>{t('校園地圖', 'Campus Map')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenTimeline}
            className="flex items-center gap-1.5 hover:text-[#1B263B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <GitCommitHorizontal className="w-4 h-4" />
            <span>{t('流程時間軸', 'Timeline')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenKnowledge}
            className="flex items-center gap-1.5 hover:text-[#1B263B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t('知識卡', 'Knowledge')}</span>
          </button>
          <button
            type="button"
            onClick={onOpenCharacters}
            className="flex items-center gap-1.5 hover:text-[#1B263B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>{t('角色資料', 'Characters')}</span>
          </button>
        </nav>

        {/* Zone 3: Subtitle Mode Segmented Control & Utility Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={t('切換音效', 'Toggle Sound')}
            title={t('切換音效', 'Toggle Sound')}
            className="p-1.5 sm:p-2 rounded-lg text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/5 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {showGameActions && onReturnTitle && (
            <button
              type="button"
              onClick={onReturnTitle}
              aria-label={t('返回主畫面', 'Title Menu')}
              title={t('返回主畫面', 'Title Menu')}
              className="p-1.5 sm:p-2 rounded-lg text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/5 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" />
            </button>
          )}

          {showGameActions && onRestart && (
            <button
              type="button"
              onClick={onRestart}
              aria-label={t('重新開始', 'Restart')}
              title={t('重新開始', 'Restart')}
              className="p-1.5 sm:p-2 rounded-lg text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <div
            role="group"
            aria-label={t('字幕語言切換', 'Subtitle Language Switcher')}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#EFECE3] border border-[#1B263B]/15"
          >
            {modeOptions.map((opt) => {
              const active = subtitleMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeSubtitleMode(opt.id)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? opt.id === 'dual'
                        ? 'bg-[#3A6B5C] text-[#FAF7F0] shadow-xs'
                        : 'bg-[#23395B] text-[#FAF7F0] shadow-xs'
                      : 'text-[#475569] hover:text-[#1B263B]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Compact Secondary Bar for Map/Timeline/Knowledge/Characters */}
      <div className="flex md:hidden items-center justify-around border-t border-[#1B263B]/10 px-2 py-1 text-xs font-medium text-[#475569]">
        <button
          type="button"
          onClick={onOpenMap}
          className="flex items-center gap-1 py-1.5 px-2 whitespace-nowrap shrink-0"
        >
          <Map className="w-3.5 h-3.5" />
          <span>{t('地圖', 'Map')}</span>
        </button>
        <button
          type="button"
          onClick={onOpenTimeline}
          className="flex items-center gap-1 py-1.5 px-2 whitespace-nowrap shrink-0"
        >
          <GitCommitHorizontal className="w-3.5 h-3.5" />
          <span>{t('時間軸', 'Timeline')}</span>
        </button>
        <button
          type="button"
          onClick={onOpenKnowledge}
          className="flex items-center gap-1 py-1.5 px-2 whitespace-nowrap shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{t('知識卡', 'Cards')}</span>
        </button>
        <button
          type="button"
          onClick={onOpenCharacters}
          className="flex items-center gap-1 py-1.5 px-2 whitespace-nowrap shrink-0"
        >
          <Users className="w-3.5 h-3.5" />
          <span>{t('角色', 'Cast')}</span>
        </button>
      </div>
    </header>
  );
};
