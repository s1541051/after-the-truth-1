import React, { useEffect, useState } from 'react';
import {
  RotateCcw,
  BookOpen,
  Map,
  GitCommitHorizontal,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Award,
} from 'lucide-react';
import {
  CheckpointCard,
  EndingData,
  Language,
  PlayerDecisionRecord,
  PlayerTrackRecord,
  SceneData,
  ScoreBreakdownItem,
} from '../types/game';
import { REFLECTION_QUESTIONS, ETHICAL_DISCLAIMER } from '../data/glossary_bilingual';
import { ScoreTotals } from '../utils/scoreEngine';
import { soundFx } from '../utils/soundFx';

import imgEndingA from '../assets/images/ending_mature_companion_1796724285401.jpg';
import imgEndingB from '../assets/images/ending_understanding_process_1796724287629.jpg';
import imgEndingC from '../assets/images/ending_support_understanding_1796724288926.jpg';
import imgEndingD from '../assets/images/ending_continuing_to_learn_1796724286030.jpg';

const ENDING_ILLUSTRATIONS: Record<EndingData['id'], string> = {
  A: imgEndingA,
  B: imgEndingB,
  C: imgEndingC,
  D: imgEndingD,
};

interface EndingDashboardProps {
  language: Language;
  ending: EndingData;
  scores: ScoreTotals;
  playerTrack: PlayerTrackRecord;
  scoreBreakdown: ScoreBreakdownItem[];
  scenes: SceneData[];
  completedSceneIds: string[];
  decisions: PlayerDecisionRecord[];
  unlockedCheckpoints: CheckpointCard[];
  onOpenTimeline: () => void;
  onOpenMap: () => void;
  onOpenKnowledge: () => void;
  onRestart: () => void;
}

export const EndingDashboard: React.FC<EndingDashboardProps> = ({
  language,
  ending,
  scores,
  playerTrack,
  scoreBreakdown,
  scenes,
  completedSceneIds,
  decisions,
  unlockedCheckpoints,
  onOpenTimeline,
  onOpenMap,
  onOpenKnowledge,
  onRestart,
}) => {
  const [reflections, setReflections] = useState<Record<string, string>>({
    q1: '',
    q2: '',
    q3: '',
  });
  const [reflectionStatus, setReflectionStatus] = useState<'editing' | 'saved' | 'skipped'>('editing');
  const [illustrationError, setIllustrationError] = useState(false);

  const illustrationSrc = ENDING_ILLUSTRATIONS[ending.id];

  useEffect(() => {
    setIllustrationError(false);
  }, [illustrationSrc]);

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  const proceduralReasons = scoreBreakdown.filter((i) => i.dimension === 'procedural');
  const rightsReasons = scoreBreakdown.filter((i) => i.dimension === 'rights');
  const progressReasons = scoreBreakdown.filter((i) => i.dimension === 'progress');

  const characterGrowthSummaries = [
    {
      name: { zh: '小宇 Xiao Yu', en: 'Xiao Yu' },
      summary: {
        zh: '從急於替朋友出頭，學會先停下來傾聽、尊重選擇，並正確引導校園資源。',
        en: 'Grew from rushing to fix things into listening calmly, honoring autonomy, and guiding campus resources.',
      },
    },
    {
      name: { zh: '小薰 Xiao Xun', en: 'Xiao Xun' },
      summary: {
        zh: '從不敢表達不舒服、擔心造成困擾，逐步建立信任並清楚說出自己的住宿與支持需求。',
        en: 'Moved from hiding distress to building trust, learning her rights, and articulating practical needs.',
      },
    },
    {
      name: { zh: '事件相關同學 Other Student Involved', en: 'Other Student Involved' },
      summary: {
        zh: '從「只是開玩笑」的防衛反應，開始反思言行對他人造成的實際影響與應負責任。',
        en: 'Shifted from "it was just a joke" toward recognizing real emotional impact, boundaries, and accountability.',
      },
    },
    {
      name: { zh: '校園行政與輔導團隊 Campus Support Team', en: 'Campus Support Team' },
      summary: {
        zh: '校安中心、性平會、宿舍輔導員、調查委員與心理師各自以客觀、保密與尊重的方式接住學生。',
        en: 'Safety, GEC, Housing, Committee, and Counseling staff modeled objective, confidential, student-centered support.',
      },
    },
  ];

  const renderScoreCard = (
    title: string,
    value: number,
    color: string,
    items: ScoreBreakdownItem[]
  ) => {
    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (value / 100) * circumference;

    return (
      <div className="bg-white border border-[#1B263B]/10 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0">
            <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
              <circle cx="42" cy="42" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="7" />
              <circle
                cx="42"
                cy="42"
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-mono-num tabular-nums text-base font-bold text-[#1B263B]">
              {value}%
            </div>
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1B263B]">{title}</h3>
            <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
              {t(`包含 ${items.length} 項具體表現依據`, `Based on ${items.length} verified milestones`)}
            </p>
          </div>
        </div>

        <ul className="space-y-1.5 text-xs text-[#334155] border-t border-[#1B263B]/10 pt-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-2">
              <span className="leading-relaxed">• {t(item.reason.zh, item.reason.en)}</span>
              <span
                className="font-mono-num tabular-nums font-semibold shrink-0"
                style={{ color: item.points < 0 ? '#B45309' : color }}
              >
                {item.points >= 0 ? `+${item.points}` : item.points}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Dedicated Ending Showcase Card with Illustration, Title, Story Text & Replay */}
      <section className="bg-white border border-[#1B263B]/15 rounded-2xl overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Dedicated 16:9 Ending Illustration */}
          <div className="lg:col-span-7 relative bg-[#EAE4D7] min-h-[240px] sm:min-h-[340px]">
            {!illustrationError && illustrationSrc ? (
              <img
                src={illustrationSrc}
                alt={t(ending.illustrationAlt.zh, ending.illustrationAlt.en)}
                referrerPolicy="no-referrer"
                onError={() => setIllustrationError(true)}
                className="w-full h-full object-cover aspect-video lg:aspect-auto"
              />
            ) : (
              <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-[#F6F3EC] space-y-3">
                <Award className="w-10 h-10" style={{ color: ending.colorScheme }} />
                <div className="text-base font-bold text-[#1B263B]">
                  {t(ending.title.zh, ending.title.en)}
                </div>
              </div>
            )}
          </div>

          {/* Right: Ending Title, Story Paragraphs, Takeaway & Play Again */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                <span>{t('最終結局', 'Final Ending')}</span>
                <span aria-hidden="true">·</span>
                <span>{ending.codeName}</span>
              </div>

              <div className="space-y-1.5">
                <h1
                  className="text-2xl sm:text-3xl font-bold leading-snug text-balance"
                  style={{ color: ending.colorScheme }}
                >
                  {t(ending.title.zh, ending.title.en)}
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#475569]">
                  {t(ending.subtitle.zh, ending.subtitle.en)}
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#1B263B] leading-relaxed">
                {ending.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{t(para.zh, para.en)}</p>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#F6F3EC] text-sm font-medium text-[#1B263B] leading-relaxed">
                {t(ending.takeaway.zh, ending.takeaway.en)}
              </div>

              <p className="text-xs text-[#64748B] leading-relaxed tabular-nums">
                {t(ending.qualificationCriteria.zh, ending.qualificationCriteria.en)}
              </p>
            </div>

            <div className="pt-2 border-t border-[#1B263B]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#475569] tabular-nums">
                {t(
                  `合規 ${scores.procedural}% · 權益 ${scores.rights}% · 進度 ${scores.progress}%`,
                  `Procedural ${scores.procedural}% · Rights ${scores.rights}% · Progress ${scores.progress}%`
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onRestart();
                }}
                className="px-5 py-2.5 rounded-lg bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t('重新遊玩', 'Play Again')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Dimensional Score Breakdown */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1B263B]">
          {t('三維學習評分與具體依據', 'Three-Dimensional Learning Assessment')}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {renderScoreCard(
            t('程序合規性 Procedural Compliance', 'Procedural Compliance'),
            scores.procedural,
            '#23395B',
            proceduralReasons
          )}
          {renderScoreCard(
            t('當事人權益保障 Victim Rights Protection', 'Victim Rights Protection'),
            scores.rights,
            '#6D597A',
            rightsReasons
          )}
          {renderScoreCard(
            t('流程推進進度 Process Walkthrough Progress', 'Process Walkthrough Progress'),
            scores.progress,
            '#3A6B5C',
            progressReasons
          )}
        </div>
      </section>

      {/* Recorded Branching Milestones */}
      <section className="bg-white border border-[#1B263B]/10 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#1B263B]">
            {t('關鍵行為與學習紀錄指標', 'Recorded Companion & Procedural Milestones')}
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums">
            {playerTrack.madeMistake
              ? t(
                  `曾嘗試不適當選項 · 已完成 ${playerTrack.correctedMistakeCount} 項修正`,
                  `Mistake logged · ${playerTrack.correctedMistakeCount} correction(s) completed`
                )
              : t('全程零錯誤一次完成合宜選擇', 'Completed with zero unhelpful detours')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs sm:text-sm">
          {[
            {
              key: 'listening',
              ok: playerTrack.listeningSupport,
              zh: '同理傾聽陪伴',
              en: 'Empathetic Listening',
            },
            {
              key: 'reporting',
              ok: playerTrack.objectiveReporting,
              zh: '客觀事實描述',
              en: 'Objective Reporting',
            },
            {
              key: 'evidence',
              ok: playerTrack.evidenceLearning,
              zh: '證據保全學習',
              en: 'Evidence Preservation',
            },
            {
              key: 'companion',
              ok: playerTrack.appropriateCompanionship,
              zh: '訪談適當陪伴',
              en: 'Interview Conduct',
            },
            {
              key: 'emotional',
              ok: playerTrack.emotionalSupport,
              zh: '持續心理支持',
              en: 'Psychological Support',
            },
          ].map((flag) => (
            <div
              key={flag.key}
              className="p-3 rounded-lg bg-[#FAF7F0] border border-[#1B263B]/10 flex items-center justify-between gap-2"
            >
              <span className="font-medium text-[#1B263B]">{t(flag.zh, flag.en)}</span>
              <span className={`font-semibold shrink-0 ${flag.ok ? 'text-[#059669]' : 'text-[#64748B]'}`}>
                {flag.ok ? t('已達成', 'Done') : t('略過／未觸發', 'Deferred')}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Completed Scenes, Decisions & Quick Console Links */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#1B263B]/10 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[#1B263B] tabular-nums">
              {t(`已完成場景 (${completedSceneIds.length}/${scenes.length})`, `Completed Scenes (${completedSceneIds.length}/${scenes.length})`)}
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={onOpenMap}
                className="px-3 py-1.5 rounded-md bg-[#F6F3EC] text-[#23395B] font-medium hover:bg-[#E8E2D5] cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Map className="w-3.5 h-3.5" />
                <span>{t('地圖', 'Map')}</span>
              </button>
              <button
                type="button"
                onClick={onOpenTimeline}
                className="px-3 py-1.5 rounded-md bg-[#F6F3EC] text-[#23395B] font-medium hover:bg-[#E8E2D5] cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <GitCommitHorizontal className="w-3.5 h-3.5" />
                <span>{t('時間軸', 'Timeline')}</span>
              </button>
            </div>
          </div>

          <ul className="space-y-2 text-sm">
            {scenes.map((s) => {
              const done = completedSceneIds.includes(s.scene_id);
              return (
                <li
                  key={s.scene_id}
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-[#1B263B]/8 last:border-b-0"
                >
                  <span className="text-[#1B263B]">
                    <span className="font-mono-num tabular-nums text-xs text-[#64748B] mr-2">{s.scene_number}</span>
                    {t(s.title.zh, s.title.en)}
                  </span>
                  <span className={`text-xs font-medium shrink-0 ${done ? 'text-[#059669]' : 'text-[#94A3B8]'}`}>
                    {done ? t('已完成', 'Done') : t('未完成', 'Pending')}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#1B263B]/10 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-bold text-[#1B263B]">
              {t('玩家決策紀錄與解鎖知識卡', 'Decision Log & Unlocked Knowledge Cards')}
            </h3>
            <button
              type="button"
              onClick={onOpenKnowledge}
              className="px-3 py-1.5 rounded-md bg-[#F6F3EC] text-[#23395B] text-xs font-medium hover:bg-[#E8E2D5] cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 tabular-nums"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t(`知識卡 (${unlockedCheckpoints.length})`, `Cards (${unlockedCheckpoints.length})`)}</span>
            </button>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            {decisions.length === 0 ? (
              <p className="text-xs text-[#64748B] py-2">
                {t('尚未記錄關鍵決策選項。', 'No key decision records logged yet.')}
              </p>
            ) : (
              decisions.map((d, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#FAF7F0] flex items-center justify-between gap-3">
                  <span className="text-[#1B263B]">{t(d.choiceLabel.zh, d.choiceLabel.en)}</span>
                  <span className={`text-xs font-medium shrink-0 ${d.wasRecommended ? 'text-[#059669]' : 'text-[#B45309]'}`}>
                    {d.wasRecommended ? t('合宜回應', 'Recommended') : t('曾反思調整', 'Reflected & Retried')}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="pt-2 border-t border-[#1B263B]/10 space-y-1.5">
            <div className="text-xs font-semibold text-[#64748B]">
              {t('已解鎖知識卡摘要', 'Unlocked Knowledge Summaries')}
            </div>
            <div className="flex flex-wrap gap-2">
              {unlockedCheckpoints.map((cp) => (
                <button
                  key={cp.id}
                  type="button"
                  onClick={onOpenKnowledge}
                  className="text-xs text-left px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5] cursor-pointer"
                >
                  {t(cp.title.zh, cp.title.en)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Character Growth Summary */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[#1B263B]">{t('角色成長摘要', 'Character Growth Summary')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {characterGrowthSummaries.map((c, idx) => (
            <div key={idx} className="bg-white border border-[#1B263B]/10 rounded-xl p-4 space-y-2">
              <div className="font-bold text-sm text-[#23395B]">{t(c.name.zh, c.name.en)}</div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{t(c.summary.zh, c.summary.en)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Reflection (Optional & Safe) */}
      <section className="bg-white border border-[#1B263B]/15 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#23395B] font-bold text-lg">
            <Sparkles className="w-5 h-5" />
            <h2>{t('學習反思（可自由選填或跳過）', 'Learning Reflection (Optional — You May Skip)')}</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B]">
            {t(
              '請就遊戲情境寫下你的想法即可，切勿揭露或輸入自己或他人的真實性別平等事件經歷或個人隱私。',
              'Reflect on the fictional game scenarios only—please do not disclose any real-life personal incidents or private details.'
            )}
          </p>
        </div>

        <div className="space-y-4">
          {REFLECTION_QUESTIONS.map((q) => (
            <div key={q.id} className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#1B263B]">
                {t(q.prompt.zh, q.prompt.en)}
              </label>
              <textarea
                rows={2}
                disabled={reflectionStatus !== 'editing'}
                value={reflections[q.id]}
                onChange={(e) => setReflections((prev) => ({ ...prev, [q.id]: e.target.value }))}
                placeholder={t('在此寫下你的學習反思（選填）...', 'Write your reflection here (optional)...')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#1B263B]/15 text-sm text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30 disabled:opacity-70"
              />
            </div>
          ))}
        </div>

        {reflectionStatus === 'saved' && (
          <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#059669]/30 text-sm text-[#065F46] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>
              {t('已保留你的學習反思筆記於本次瀏覽階段中。謝謝你的陪伴與思考！', 'Your reflection notes have been saved for this session. Thank you for engaging thoughtfully!')}
            </span>
          </div>
        )}

        {reflectionStatus === 'skipped' && (
          <div className="p-3.5 rounded-xl bg-[#F6F3EC] text-sm text-[#475569]">
            {t('你已選擇略過填寫反思。隨時可點擊「重新遊玩」再度體驗不同選擇。', 'You skipped the reflection inputs. Feel free to play again anytime to explore different choices.')}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            {reflectionStatus === 'editing' && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playPositive();
                    setReflectionStatus('saved');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#3A6B5C] text-white text-sm font-semibold hover:bg-[#2E5549] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('儲存學習反思', 'Save Reflection')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setReflectionStatus('skipped');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#1B263B]/15 text-sm font-medium text-[#475569] hover:text-[#1B263B] cursor-pointer whitespace-nowrap"
                >
                  {t('略過反思', 'Skip Reflection')}
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onRestart();
            }}
            className="px-6 py-2.5 rounded-xl bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('重新遊玩', 'Play Again')}</span>
          </button>
        </div>
      </section>

      {/* Final Educational Disclaimer */}
      <footer className="p-4 rounded-xl bg-[#EFEAE0] border border-[#1B263B]/10 flex items-start gap-3 text-xs text-[#475569]">
        <ShieldAlert className="w-4 h-4 text-[#23395B] shrink-0 mt-0.5" />
        <p className="leading-relaxed">{t(ETHICAL_DISCLAIMER.zh, ETHICAL_DISCLAIMER.en)}</p>
      </footer>
    </main>
  );
};
