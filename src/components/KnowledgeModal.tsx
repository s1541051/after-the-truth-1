import React, { useState } from 'react';
import { X, BookOpen, Lock, CheckCircle2 } from 'lucide-react';
import { CheckpointCard, Language } from '../types/game';
import { GLOSSARY } from '../data/glossary_bilingual';
import { soundFx } from '../utils/soundFx';

interface KnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  allCheckpoints: CheckpointCard[];
  unlockedCheckpointIds: string[];
}

export const KnowledgeModal: React.FC<KnowledgeModalProps> = ({
  isOpen,
  onClose,
  language,
  allCheckpoints,
  unlockedCheckpointIds,
}) => {
  const [tab, setTab] = useState<'cards' | 'glossary'>('cards');

  if (!isOpen) return null;

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  return (
    <div className="fixed inset-0 z-50 bg-[#1B263B]/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F0] border border-[#1B263B]/15 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1B263B]/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#23395B]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#1B263B]">
              {t('知識卡與雙語詞彙表', 'Knowledge Cards & Bilingual Glossary')}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#1B263B]/5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setTab('cards');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'cards' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t(`知識卡 (${unlockedCheckpointIds.length}/${allCheckpoints.length})`, `Cards (${unlockedCheckpointIds.length}/${allCheckpoints.length})`)}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setTab('glossary');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'glossary' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t('專有名詞對照', 'Glossary')}
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('關閉', 'Close')}
              className="p-2 rounded-lg text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar">
          {tab === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allCheckpoints.map((card) => {
                const unlocked = unlockedCheckpointIds.includes(card.id);
                return (
                  <div
                    key={card.id}
                    className={`rounded-xl border p-5 space-y-2.5 ${
                      unlocked
                        ? 'bg-white border-[#1B263B]/15'
                        : 'bg-[#EFEAE0]/60 border-[#1B263B]/10 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#64748B]">
                      <span className="font-mono-num">{t(card.subtitle.zh, card.subtitle.en)}</span>
                      {unlocked ? (
                        <span className="flex items-center gap-1 text-[#059669] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t('已解鎖', 'Unlocked')}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[#64748B]">
                          <Lock className="w-3.5 h-3.5" />
                          {t('推進劇情解鎖', 'Play to Unlock')}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-[#1B263B]">
                      {t(card.title.zh, card.title.en)}
                    </h3>

                    {unlocked ? (
                      <>
                        <p className="text-sm text-[#334155] leading-relaxed">
                          {t(card.summary.zh, card.summary.en)}
                        </p>
                        <ul className="space-y-1 text-xs text-[#475569] pt-2 border-t border-[#1B263B]/10">
                          {card.keyPoints.map((kp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#23395B] font-bold">•</span>
                              <span>{t(kp.zh, kp.en)}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="text-xs text-[#64748B]">
                        {t('完成對應場景對話與練習後即可閱讀完整重點。', 'Complete the corresponding scene to unlock full details.')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {GLOSSARY.map((term, idx) => (
                <div key={idx} className="bg-white border border-[#1B263B]/10 rounded-xl p-4 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-bold text-[#1B263B] text-base">{term.zh}</span>
                    <span className="text-xs font-semibold text-[#23395B]">{term.en}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t(term.explanation.zh, term.explanation.en)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
