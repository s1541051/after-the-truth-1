import React, { useState } from 'react';
import { X } from 'lucide-react';
import { CHARACTERS, CHARACTER_ORDER, CHARACTER_RELATIONSHIPS } from '../data/characters';
import { CharacterProfile, Expression, Language } from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';
import { soundFx } from '../utils/soundFx';

interface CharacterModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const EXPRESSION_LABELS: Record<Expression, { zh: string; en: string }> = {
  default: { zh: '平靜', en: 'Calm' },
  supportive: { zh: '溫柔支持', en: 'Supportive' },
  sympathetic: { zh: '同情關心', en: 'Sympathetic' },
  worried: { zh: '擔心緊張', en: 'Worried' },
  serious: { zh: '專注嚴肅', en: 'Serious' },
  angry: { zh: '氣憤不平', en: 'Angry' },
  surprised: { zh: '驚訝錯愕', en: 'Surprised' },
  confused: { zh: '困惑猶豫', en: 'Confused' },
  thinking: { zh: '思考中', en: 'Thinking' },
  happy: { zh: '安心微笑', en: 'Happy' },
  sad: { zh: '難過低落', en: 'Sad' },
};

export const CharacterModal: React.FC<CharacterModalProps> = ({ isOpen, onClose, language }) => {
  const [selectedId, setSelectedId] = useState<CharacterProfile['id']>('xiao_yu');
  const [expression, setExpression] = useState<Expression>('default');
  const [viewMode, setViewMode] = useState<'profiles' | 'relations'>('profiles');

  if (!isOpen) return null;

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);
  const char = CHARACTERS[selectedId];

  const handleSelectCharacter = (id: CharacterProfile['id']) => {
    soundFx.playClick();
    setSelectedId(id);
    setExpression('default');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1B263B]/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F0] border border-[#1B263B]/15 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1B263B]/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1B263B]">
              {t('八位角色資料庫與人物關係', '8-Character Database & Relationships')}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#1B263B]/5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setViewMode('profiles');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'profiles' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t('角色設定 (8位)', 'Characters (8)')}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setViewMode('relations');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'relations' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t('人物關係網', 'Relationships')}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 custom-scrollbar">
          {viewMode === 'profiles' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Selector List */}
              <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2">
                {CHARACTER_ORDER.map((id) => {
                  const c = CHARACTERS[id];
                  const active = id === selectedId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectCharacter(id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${
                        active
                          ? 'bg-[#23395B] text-[#FAF7F0] border-[#23395B]'
                          : 'bg-white text-[#1B263B] border-[#1B263B]/10 hover:border-[#23395B]/40'
                      }`}
                    >
                      <span className="font-mono-num text-xs opacity-75">{c.number}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">{t(c.name.zh, c.name.en)}</div>
                        <div className={`text-[11px] truncate ${active ? 'text-white/80' : 'text-[#64748B]'}`}>
                          {t(c.role.zh, c.role.en)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Character Detail */}
              <div className="lg:col-span-8 bg-white border border-[#1B263B]/10 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-[#1B263B]/10 pb-5">
                  <div
                    className="rounded-xl px-2 pt-3 pb-0 overflow-hidden flex items-end justify-center shrink-0"
                    style={{ backgroundColor: char.surfaceTint }}
                  >
                    <CharacterPortrait characterId={char.id} expression={expression} language={language} size="md" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="text-xs text-[#64748B]">
                      {char.number} · {t(char.age.zh, char.age.en)} · {t(char.identity.zh, char.identity.en)}
                    </div>
                    <h3 className="text-2xl font-bold text-[#1B263B]">
                      {char.name.zh} <span className="text-base font-normal text-[#475569]">{char.name.en}</span>
                    </h3>
                    <p className="text-sm font-medium" style={{ color: char.accentColor }}>
                      {t(char.role.zh, char.role.en)}
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                      {char.availableExpressions.map((exp) => (
                        <button
                          key={exp}
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            setExpression(exp);
                          }}
                          className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                            expression === exp
                              ? 'bg-[#23395B] text-white border-[#23395B]'
                              : 'bg-[#FAF7F0] text-[#475569] border-[#1B263B]/15 hover:border-[#23395B]'
                          }`}
                        >
                          {t(EXPRESSION_LABELS[exp].zh, EXPRESSION_LABELS[exp].en)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('外型設定', 'Appearance')}</div>
                    <p className="text-[#334155] mt-1 leading-relaxed">{t(char.appearance.zh, char.appearance.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('個性特質', 'Personality')}</div>
                    <p className="text-[#334155] mt-1 leading-relaxed">{t(char.personality.zh, char.personality.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('內心衝突', 'Inner Conflict')}</div>
                    <p className="text-[#334155] mt-1 leading-relaxed">{t(char.innerConflict.zh, char.innerConflict.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('說話風格', 'Speaking Style')}</div>
                    <p className="text-[#334155] mt-1 leading-relaxed">{t(char.speakingStyle.zh, char.speakingStyle.en)}</p>
                  </div>
                </div>

                <div className="bg-[#F6F3EC] rounded-lg p-3.5">
                  <div className="text-xs font-semibold text-[#23395B]">{t('角色成長弧線', 'Character Growth Arc')}</div>
                  <p className="text-sm font-medium text-[#1B263B] mt-1">{t(char.growthArc.zh, char.growthArc.en)}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CHARACTER_RELATIONSHIPS.map((rel, i) => (
                <div key={i} className="bg-white border border-[#1B263B]/10 rounded-xl p-4 space-y-1.5">
                  <div className="font-bold text-[#23395B] text-base">{t(rel.pair.zh, rel.pair.en)}</div>
                  <p className="text-sm text-[#475569]">{t(rel.description.zh, rel.description.en)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
