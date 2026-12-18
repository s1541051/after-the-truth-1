import React, { useMemo, useState } from 'react';
import { Check, AlertCircle, ShieldCheck, FileText, Scale, Smartphone, HeartHandshake } from 'lucide-react';
import { InteractiveActivityType, Language, ScoreDelta } from '../types/game';
import { soundFx } from '../utils/soundFx';
import { getBalancedBinarySlots, shuffleWithSeed } from '../utils/optionRandomizer';

export interface ActivityCompletionMeta {
  branch?: 'full' | 'empathy_pause' | 'procedure_only';
  selectedMeasures?: string[];
}

interface InteractiveActivitiesProps {
  type: InteractiveActivityType;
  language: Language;
  alreadyCompleted: boolean;
  hasActivityMistake?: boolean;
  optionShuffleSeed?: number;
  embedded?: boolean;
  onComplete: (
    scoreKey: string,
    delta: ScoreDelta,
    reason: { zh: string; en: string },
    meta?: ActivityCompletionMeta
  ) => void;
  onRecordActivityMistake?: (activityKey: string) => void;
}

export const InteractiveActivities: React.FC<InteractiveActivitiesProps> = ({
  type,
  language,
  alreadyCompleted,
  hasActivityMistake = false,
  optionShuffleSeed = 1,
  embedded = false,
  onComplete,
  onRecordActivityMistake,
}) => {
  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);
  const containerClass = embedded
    ? 'space-y-4'
    : 'bg-[#FAF7F0] border border-[#1B263B]/15 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm';

  // Safety Form State (1.2)
  const [eventDate, setEventDate] = useState('2026-10-14 (Evening)');
  const [eventLocation, setEventLocation] = useState(
    language === 'zh' ? '學生宿舍區及班級通訊群組（模擬情境）' : 'Student Dormitory & Class Group Chat (Simulated)'
  );
  const [eventType, setEventType] = useState('gender_expression');
  const [involvedParties, setInvolvedParties] = useState(
    language === 'zh' ? '當事人：小薰（大一）／相關同學：同住宿生活圈學生' : 'Person Involved: Xiao Xun / Fellow dorm classmates'
  );
  const [extraNotes, setExtraNotes] = useState(
    language === 'zh' ? '當事人表示目前對返回宿舍感到焦慮，需評估住宿與支持資源。' : 'Student expressed anxiety returning to dorm; requests resource overview.'
  );
  const [selectedStatement, setSelectedStatement] = useState<'subjective' | 'objective' | null>(
    alreadyCompleted ? 'objective' : null
  );
  const [formFeedback, setFormFeedback] = useState<'none' | 'error' | 'success'>(alreadyCompleted ? 'success' : 'none');

  // Channel Comparison State (2.1)
  const [selectedChannelTab, setSelectedChannelTab] = useState<'all' | 'apply' | 'report'>('all');

  // Evidence Preservation State (2.2)
  const [selectedEvidenceIds, setSelectedEvidenceIds] = useState<string[]>(
    alreadyCompleted ? ['full_context', 'backup_raw', 'log_witness', 'no_edit', 'no_share'] : []
  );
  const [evidenceFeedback, setEvidenceFeedback] = useState<'none' | 'error' | 'success'>(
    alreadyCompleted ? 'success' : 'none'
  );

  // Protective Measures State (3.1)
  const [selectedMeasures, setSelectedMeasures] = useState<string[]>(
    alreadyCompleted ? ['dorm_flex', 'contact_safety'] : []
  );
  const [measureSubmitted, setMeasureSubmitted] = useState(alreadyCompleted);

  // Counseling Reflection State (4.1)
  const [heaviestPart, setHeaviestPart] = useState('dorm_evening');
  const [supportWanted, setSupportWanted] = useState('regular_checkin');
  const [counselingDone, setCounselingDone] = useState(alreadyCompleted);

  const orderedSafetyStatements = useMemo(() => {
    const subjective = {
      id: 'subjective' as const,
      isCorrect: false,
      zh: '「某某同學性格惡劣，故意在宿舍霸凌小薰。」',
      en: '"So-and-so is malicious and intentionally bullying Xiao Xun in the dorm."',
    };
    const objective = {
      id: 'objective' as const,
      isCorrect: true,
      zh: '「於 X 月 X 日宿舍群組中，出現針對當事人性別氣質之不當言語，並伴隨宿舍生活排擠行為。」',
      en: '"On [Date], improper language targeting the student’s gender expression appeared in the dormitory group chat, accompanied by social exclusion in the dormitory."',
    };
    const correctSlot = getBalancedBinarySlots(optionShuffleSeed).scene_1_2;
    return correctSlot === 0 ? [objective, subjective] : [subjective, objective];
  }, [optionShuffleSeed]);

  const evidenceItems = useMemo(
    () =>
      shuffleWithSeed(
        [
          {
            id: 'full_context',
            correct: true,
            label: {
              zh: '完整保留對話畫面，包含發言者顯示名稱、時間日期及前後上下文。',
              en: 'Preserve complete conversation screenshots including display names, timestamps, dates, and surrounding context.',
            },
          },
          {
            id: 'crop_only',
            correct: false,
            label: {
              zh: '只裁切出一兩句最刺耳的文字，把發話者頭像與前後對話全部剪掉。',
              en: 'Crop out only one or two harsh lines while removing sender names, timestamps, and surrounding context.',
            },
          },
          {
            id: 'backup_raw',
            correct: true,
            label: {
              zh: '保留原始對話檔案或匯出紀錄，並妥善備份。',
              en: 'Keep the original chat files or exports and create secure backups.',
            },
          },
          {
            id: 'log_witness',
            correct: true,
            label: {
              zh: '記錄事件發生的時間、地點及可能的目擊者。',
              en: 'Record dates, locations, and possible witnesses of related incidents.',
            },
          },
          {
            id: 'no_edit',
            correct: true,
            label: {
              zh: '不自行修改、潤飾或加工原始資料內容。',
              en: 'Do not alter, edit, or retouch any original material.',
            },
          },
          {
            id: 'share_social',
            correct: false,
            label: {
              zh: '將私人對話截圖轉貼到其他社群平台公審，讓大家幫忙評理。',
              en: 'Repost private chat screenshots onto social media so others can judge.',
            },
          },
          {
            id: 'no_share',
            correct: true,
            label: {
              zh: '不任意散布私人對話或他人個人資訊，僅供正當程序使用。',
              en: 'Do not distribute private conversations or personal info unnecessarily.',
            },
          },
        ],
        optionShuffleSeed,
        0x7f4a7c15
      ),
    [optionShuffleSeed]
  );

  const [safetyMode, setSafetyMode] = useState<'none' | 'objective' | 'empathy_pause'>(
    alreadyCompleted ? 'objective' : 'none'
  );
  const [evidenceMode, setEvidenceMode] = useState<'none' | 'full' | 'empathy_pause'>(
    alreadyCompleted ? 'full' : 'none'
  );
  const [counselingMode, setCounselingMode] = useState<'none' | 'full' | 'procedure_only'>(
    alreadyCompleted ? 'full' : 'none'
  );

  if (type === 'safety_form') {
    const handleFormSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedStatement) return;
      if (selectedStatement !== 'objective') {
        soundFx.playReflect();
        setFormFeedback('error');
        onRecordActivityMistake?.('activity_safety_form');
        return;
      }
      soundFx.playPositive();
      setFormFeedback('success');
      setSafetyMode('objective');
      const delta: ScoreDelta = hasActivityMistake
        ? { procedural: 11, rights: 0, progress: 20 }
        : { procedural: 20, rights: 5, progress: 20 };
      onComplete(
        'activity_safety_form',
        delta,
        {
          zh: hasActivityMistake
            ? '修正後改選客觀、中立且可核對的事實陳述（已完成錯誤修正）。'
            : '於校安事件模擬通報表中選擇客觀、中立且可核對的事實陳述。',
          en: hasActivityMistake
            ? 'Corrected statement to objective, verifiable facts (mistake corrected).'
            : 'Selected an objective, verifiable statement in the Campus Safety Notification simulation.',
        },
        { branch: 'full' }
      );
    };

    const handleEmpathyPauseSafety = () => {
      soundFx.playPositive();
      setFormFeedback('success');
      setSafetyMode('empathy_pause');
      onComplete(
        'activity_safety_form',
        { rights: 12, progress: 20 },
        {
          zh: '依當事人情緒承受度先進行口頭諮詢與安撫陪伴，暫緩書面通報演練。',
          en: 'Prioritized verbal consultation and emotional reassurance first, deferring written form practice.',
        },
        { branch: 'empathy_pause' }
      );
    };

    return (
      <form
        onSubmit={handleFormSubmit}
        className={
          embedded
            ? 'space-y-4'
            : 'bg-[#FAF7F0] border border-[#1B263B]/15 rounded-xl p-5 sm:p-6 space-y-5 shadow-sm'
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#1B263B]/10 pb-3">
          <div>
            <div className="flex items-center gap-2 text-[#23395B] font-semibold text-base">
              <FileText className="w-4 h-4 shrink-0" />
              <span>{t('模擬校安事件通報表與客觀陳述練習', 'Simulated Campus Safety Notification & Statement Practice')}</span>
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              {t(
                '教育模擬專用表單，非彰師大正式行政文件，請勿輸入真實個人敏感資料。',
                'Educational simulation only — not an official university form. Do not enter real personal data.'
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#475569]">{t('事件日期 Event Date', 'Event Date')}</span>
            <input
              type="text"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#475569]">{t('事件地點 Event Location', 'Event Location')}</span>
            <input
              type="text"
              value={eventLocation}
              onChange={(e) => setEventLocation(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#475569]">{t('事件類型 Incident Category', 'Incident Category')}</span>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30"
            >
              <option value="gender_expression">{t('疑似性別氣質不當言語／排擠', 'Suspected Gender Expression Remarks / Exclusion')}</option>
              <option value="safety_concern">{t('宿舍生活安全關懷事件', 'Dormitory Safety & Support Concern')}</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#475569]">{t('相關人員 Involved Parties', 'Involved Parties')}</span>
            <input
              type="text"
              value={involvedParties}
              onChange={(e) => setInvolvedParties(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30"
            />
          </label>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[#1B263B]">
            {t('事件經過描述練習（請比較並選擇較適當的寫法）：', 'Event Description Practice (Compare and select the appropriate wording):')}
          </div>

          {orderedSafetyStatements.map((stmt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedStatement === stmt.id;
            return (
              <button
                key={stmt.id}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setSelectedStatement(stmt.id);
                  setFormFeedback('none');
                }}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? formFeedback === 'none'
                      ? 'bg-[#EAF0F6] border-[#23395B] text-[#1B263B]'
                      : stmt.isCorrect
                        ? 'bg-[#EFF6F3] border-[#3A6B5C] text-[#1B263B]'
                        : 'bg-[#FFF5F5] border-[#C53030]/50 text-[#1B263B]'
                    : 'bg-white border-[#1B263B]/15 hover:border-[#23395B]/40 text-[#334155]'
                }`}
              >
                <div className="text-xs font-semibold text-[#475569] mb-1">
                  {t(`寫法 ${letter}`, `Option ${letter}`)}
                </div>
                <div className="text-sm">{t(stmt.zh, stmt.en)}</div>
              </button>
            );
          })}
        </div>

        <label className="block space-y-1 text-sm">
          <span className="text-xs font-medium text-[#475569]">{t('其他補充資料 Additional Notes', 'Additional Notes')}</span>
          <textarea
            rows={2}
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B] focus:outline-none focus:ring-2 focus:ring-[#23395B]/30"
          />
        </label>

        {formFeedback === 'error' && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 text-sm text-[#991B1B]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{t('包含主觀評價與未經查證的推論', 'Contains subjective judgment and unverified speculation')}</p>
              <p className="mt-0.5 text-xs">
                {t(
                  '「性格惡劣」、「故意」屬於個人情緒評價或主觀臆測，在調查釐清前應改寫為可核對的時間、地點與具體行為描述。請改選另一份客觀、可核對事實的寫法。',
                  'Words like "malicious" or "intentionally" are subjective assumptions. Record verifiable dates, locations, and observable behaviors instead—select the objective wording option.'
                )}
              </p>
            </div>
          </div>
        )}

        {formFeedback === 'success' && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#ECFDF5] border border-[#059669]/30 text-sm text-[#065F46]">
            <Check className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              {safetyMode === 'empathy_pause' ? (
                <>
                  <p className="font-semibold">
                    {t('已記錄先陪伴安撫、暫緩書面演練｜權益保障 +12 · 流程進度 +20', 'Verbal Reassurance Recorded | Rights +12 · Progress +20')}
                  </p>
                  <p className="mt-0.5 text-xs">
                    {t(
                      '尊重當事人步調先行安撫，未完成客觀事實描述演練（objectiveReporting = false）。',
                      'Respected her emotional pace first; objective statement lab deferred.'
                    )}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-semibold">
                    {hasActivityMistake
                      ? t('已修正為客觀陳述｜程序合規性 +11 · 流程進度 +20', 'Corrected to Objective Statement | Procedural +11 · Progress +20')
                      : t('完成客觀陳述練習｜程序合規性 +20 · 權益保障 +5 · 流程進度 +20', 'Objective Statement Verified | Procedural +20 · Rights +5 · Progress +20')}
                  </p>
                  <p className="mt-0.5 text-xs">
                    {t(
                      '客觀陳述應盡量記錄可以確認的時間、地點、言語及行為，避免加入未經確認的推測或個人評價。',
                      'Objective statements capture verifiable times, places, words, and behaviors without unconfirmed assumptions.'
                    )}
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handleEmpathyPauseSafety}
            disabled={formFeedback === 'success'}
            className="px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium border border-[#6D597A]/40 text-[#6D597A] bg-white hover:bg-[#F5F2F7] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {t('先以安撫陪伴為主（暫緩書面通報演練）', 'Focus on Emotional Reassurance (Defer Written Practice)')}
          </button>

          <button
            type="submit"
            disabled={!selectedStatement || formFeedback === 'success'}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#23395B] text-[#FAF7F0] hover:bg-[#1B263B] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {formFeedback === 'success'
              ? t('已提交模擬通報', 'Simulation Submitted')
              : t('確認提交模擬通報表', 'Submit Simulated Form')}
          </button>
        </div>
      </form>
    );
  }

  if (type === 'channel_comparison') {
    const rows = [
      {
        dim: { zh: '提出者身分', en: 'Filer Identity' },
        apply: {
          zh: '事件被害人（當事人）或法定代理人',
          en: 'Person directly affected (or legal guardian)',
        },
        report: {
          zh: '非被害人之第三人（例如同學、目擊者、教師等）',
          en: 'Third party who learned of the incident (peer, witness, faculty)',
        },
      },
      {
        dim: { zh: '適用情境', en: 'Applicable Context' },
        apply: {
          zh: '當事人經諮詢後，決定正式請求學校啟動性平調查程序',
          en: 'Affected student chooses to formally request an investigation',
        },
        report: {
          zh: '知悉疑似校園性別事件之他人向學校舉發',
          en: 'Someone else alerts the school to a suspected campus gender incident',
        },
      },
      {
        dim: { zh: '程序差異', en: 'Procedural Differences' },
        apply: {
          zh: '由申請人具名提出，性平會審查受理後組成調查小組並書面通知進度',
          en: 'Filed by applicant; GEC conducts intake review and sends written notices',
        },
        report: {
          zh: '依規定進行形式審查與啟動確認；是否徵詢被害人意見依個案與法規辦理',
          en: 'Reviewed under statutory intake rules; consultation with affected person follows law',
        },
      },
      {
        dim: { zh: '相關權益與救濟', en: 'Rights & Appeals' },
        apply: {
          zh: '依法享有受訪陳述、申請保護措施、閱覽/陳述意見及不服申復等完整當事人程序權利',
          en: 'Full party rights including interview participation, protective measures, and reconsideration requests',
        },
        report: {
          zh: '不同身分之檢舉人於處理通知與救濟資格上依現行法規有不同規定，不可一概認定毫無權利',
          en: 'Notice and appeal rights vary by current law and reporter status—not automatically zero',
        },
      },
      {
        dim: { zh: '注意事項', en: 'Important Notes' },
        apply: {
          zh: '是否申請完全尊重當事人意願；不應以是否提告作為衡量勇敢的標準',
          en: 'Fully respects the student’s choice; never treat formal filing as a test of bravery',
        },
        report: {
          zh: '若欲代朋友檢舉前，仍應先考量當事人安全、隱私與自主權；相關條文請以現行《性平法》及校規為準',
          en: 'Consider the friend’s safety, privacy, and autonomy first; verify exact rules under current law',
        },
      },
    ];

    return (
      <div className={containerClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#3A6B5C] font-semibold text-base">
            <Scale className="w-4 h-4 shrink-0" />
            <span>{t('「申請調查」與「檢舉」制度比較表', 'Comparison: Application for Investigation vs. Reporting')}</span>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#1B263B]/5 rounded-lg text-xs">
            {(['all', 'apply', 'report'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setSelectedChannelTab(tab);
                }}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedChannelTab === tab ? 'bg-white text-[#1B263B] shadow-sm' : 'text-[#475569] hover:text-[#1B263B]'
                }`}
              >
                {tab === 'all' ? t('並排比較', 'Compare Both') : tab === 'apply' ? t('申請調查', 'Application') : t('檢舉', 'Reporting')}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#1B263B]/15 text-[#475569]">
                <th className="py-2.5 pr-4 font-semibold w-28 sm:w-36">{t('比較項目', 'Dimension')}</th>
                {(selectedChannelTab === 'all' || selectedChannelTab === 'apply') && (
                  <th className="py-2.5 px-3 font-semibold text-[#23395B]">
                    {t('申請調查 Application for Investigation', 'Application for Investigation')}
                  </th>
                )}
                {(selectedChannelTab === 'all' || selectedChannelTab === 'report') && (
                  <th className="py-2.5 pl-3 font-semibold text-[#6D597A]">
                    {t('檢舉 Reporting', 'Reporting')}
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1B263B]/10">
              {rows.map((row, idx) => (
                <tr key={idx} className="align-top">
                  <td className="py-3 pr-4 font-semibold text-[#1B263B]">{t(row.dim.zh, row.dim.en)}</td>
                  {(selectedChannelTab === 'all' || selectedChannelTab === 'apply') && (
                    <td className="py-3 px-3 text-[#334155] leading-relaxed">{t(row.apply.zh, row.apply.en)}</td>
                  )}
                  {(selectedChannelTab === 'all' || selectedChannelTab === 'report') && (
                    <td className="py-3 pl-3 text-[#334155] leading-relaxed">{t(row.report.zh, row.report.en)}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#64748B]">
          {t(
            '法規備註：實際受理資格、通知義務與申復權利，請依現行《性別平等教育法》及各校正式規定核對。閱覽完畢後，請點擊「下一步：情境決策」選擇要探討的方向。',
            'Legal Note: Specific eligibility, written notice rules, and appeal rights follow current laws and school regulations. Click Next to proceed to the decision step.'
          )}
        </p>
      </div>
    );
  }

  if (type === 'evidence_lab') {
    const toggleItem = (id: string) => {
      if (evidenceFeedback === 'success') return;
      soundFx.playClick();
      setEvidenceFeedback('none');
      setSelectedEvidenceIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    };

    const verifyEvidence = () => {
      const correctIds = evidenceItems.filter((i) => i.correct).map((i) => i.id);
      const wrongSelected = selectedEvidenceIds.some((id) => !correctIds.includes(id));
      const allCorrectSelected = correctIds.every((id) => selectedEvidenceIds.includes(id));

      if (wrongSelected || !allCorrectSelected) {
        soundFx.playReflect();
        setEvidenceFeedback('error');
        onRecordActivityMistake?.('activity_evidence_lab');
        return;
      }

      soundFx.playPositive();
      setEvidenceFeedback('success');
      setEvidenceMode('full');
      const delta: ScoreDelta = hasActivityMistake
        ? { procedural: 11, rights: 4 }
        : { procedural: 20, rights: 10 };
      onComplete(
        'activity_evidence_lab',
        delta,
        {
          zh: hasActivityMistake
            ? '修正後完整辨識並確認數位對話證據保全之五項標準原則。'
            : '正確辨識並完成數位對話證據保全之五項標準原則。',
          en: hasActivityMistake
            ? 'Corrected and identified all five evidence preservation best practices.'
            : 'Correctly identified all five evidence preservation best practices.',
        },
        { branch: 'full' }
      );
    };

    const pauseEvidenceForEmpathy = () => {
      soundFx.playPositive();
      setEvidenceFeedback('success');
      setEvidenceMode('empathy_pause');
      onComplete(
        'activity_evidence_lab',
        { rights: 12 },
        {
          zh: '顧及當事人反覆檢視傷害內容的壓力，先暫緩整理截圖並保留自主決定空間。',
          en: 'Deferred screenshot review to avoid emotional overload, keeping control with the student.',
        },
        { branch: 'empathy_pause' }
      );
    };

    return (
      <div className={containerClass}>
        <div className="flex items-center gap-2 text-[#23395B] font-semibold text-base">
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>{t('證據保全互動演練｜辨識正確留存方式', 'Evidence Preservation Lab | Select Proper Practices')}</span>
        </div>

        {/* Simulated Mock Chat Preview */}
        <div className="bg-white border border-[#1B263B]/10 rounded-lg p-3.5 space-y-2 text-xs">
          <div className="flex items-center justify-between text-[#64748B] border-b border-[#1B263B]/10 pb-1.5">
            <span className="font-medium text-[#1B263B]">{t('宿舍同樓層群組（模擬範例畫面）', 'Dorm Floor Chat (Simulated Preview)')}</span>
            <span className="font-mono-num">2026/10/14 22:41</span>
          </div>
          <div className="space-y-1.5 text-[#334155]">
            <p><span className="font-semibold text-[#1B263B]">{t('同學甲：', 'Peer A: ')}</span>{t('「幹嘛每天都那樣穿，說話也怪怪的哈哈」', '"Why dress like that every day, talks kinda weird haha"')}</p>
            <p><span className="font-semibold text-[#1B263B]">{t('同學乙：', 'Peer B: ')}</span>{t('「明天分組自己避開喔」', '"Avoid sitting near them for tomorrow’s group work"')}</p>
          </div>
          <p className="text-[11px] text-[#64748B]">
            {t('提示：保留完整對話視窗、時間戳記與上下發言脈絡，比僅複製純文字更有參考價值。', 'Tip: Keeping full chat screen with usernames, timestamps, and surrounding context is far clearer than plain copied text.')}
          </p>
        </div>

        <p className="text-xs font-medium text-[#475569]">
          {t('請勾選「所有正確的」證據保全做法（共 5 項）：', 'Check ALL proper evidence preservation actions (5 total):')}
        </p>

        <div className="space-y-2">
          {evidenceItems.map((item) => {
            const checked = selectedEvidenceIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left text-sm transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#EAF0F6] border-[#23395B] text-[#1B263B]'
                    : 'bg-white border-[#1B263B]/15 text-[#334155] hover:border-[#23395B]/40'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    checked ? 'bg-[#23395B] border-[#23395B] text-white' : 'border-[#94A3B8] bg-white'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" />}
                </span>
                <span>{t(item.label.zh, item.label.en)}</span>
              </button>
            );
          })}
        </div>

        {evidenceFeedback === 'error' && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 text-xs sm:text-sm text-[#991B1B]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {t(
                '部分選項需要再檢查！請留意「僅裁切片段」會失去前後脈絡，而「轉貼社群公審」則會違反保密原則並造成二次風險。請選齊 5 項正確操作。',
                'Check your selections carefully! Cropping out context weakens records, and posting privately to social media violates confidentiality. Select the 5 proper practices.'
              )}
            </span>
          </div>
        )}

        {evidenceFeedback === 'success' && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#ECFDF5] border border-[#059669]/30 text-xs sm:text-sm text-[#065F46]">
            <Check className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {evidenceMode === 'empathy_pause'
                ? t(
                    '已記錄先暫緩檢視截圖，優先照護當事人情緒負擔｜當事人權益保障 +12',
                    'Deferred evidence review to protect emotional wellbeing | Victim Rights +12'
                  )
                : hasActivityMistake
                  ? t(
                      '已修正完成！完整保留上下文、原始檔與紀錄｜程序合規性 +11 · 權益保障 +4',
                      'Corrected & Verified! Context and backups preserved | Procedural +11 · Rights +4'
                    )
                  : t(
                      '演練完成！完整保留上下文、原始檔與紀錄，不修改且不散布｜程序合規性 +20 · 權益保障 +10',
                      'Lab Complete! Context, backups, and privacy preserved | Procedural +20 · Rights +10'
                    )}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={pauseEvidenceForEmpathy}
            disabled={evidenceFeedback === 'success'}
            className="px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium border border-[#6D597A]/40 text-[#6D597A] bg-white hover:bg-[#F5F2F7] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {t('先暫緩整理截圖（優先照顧情緒負擔）', 'Defer Screenshot Review (Reduce Stress First)')}
          </button>

          <button
            type="button"
            onClick={verifyEvidence}
            disabled={evidenceFeedback === 'success'}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#23395B] text-[#FAF7F0] hover:bg-[#1B263B] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {evidenceFeedback === 'success'
              ? t('已完成證據保全確認', 'Verification Complete')
              : t('確認證據保全檢查', 'Verify Selections')}
          </button>
        </div>
      </div>
    );
  }

  if (type === 'protective_measures') {
    const measures = [
      {
        id: 'dorm_flex',
        title: { zh: '1. 宿舍床位彈性調整 Dorm Relocation', en: '1. Dorm Relocation Flexibility' },
        desc: {
          zh: '協助小薰評估是否需要調整住宿寢室或樓層空間（依意願申請，不強迫搬離）。',
          en: 'Assess whether room or floor adjustments are desired without forcing relocation.',
        },
      },
      {
        id: 'academic_seating',
        title: { zh: '2. 課業與座位彈性安排 Academic & Seating Adjustments', en: '2. Academic & Seating Adjustments' },
        desc: {
          zh: '協調共同課程之分組名單、座位距離或必要時之請假彈性協助。',
          en: 'Coordinate class grouping, seating distance, or attendance flexibility where needed.',
        },
      },
      {
        id: 'contact_safety',
        title: { zh: '3. 校園接觸與安全安排 Campus Contact & Safety Arrangements', en: '3. Campus Contact & Safety Arrangements' },
        desc: {
          zh: '依照個別需求評估適當的公共空間接觸管理與緊急聯絡機制。',
          en: 'Assess tailored campus contact management and safety check-in protocols.',
        },
      },
      {
        id: 'defer_now',
        title: { zh: '4. 目前先了解選項，暫不提出特定調整', en: '4. Review options only; defer specific requests for now' },
        desc: {
          zh: '尊重當事人現階段維持原有作息的意願，日後有需要可隨時再向學校提出（不扣分）。',
          en: 'Respect the student’s wish to keep current routines for now; requests can be made later (zero penalty).',
        },
      },
    ];

    const toggleMeasure = (id: string) => {
      if (measureSubmitted) return;
      soundFx.playClick();
      if (id === 'defer_now') {
        setSelectedMeasures((prev) => (prev.includes('defer_now') ? [] : ['defer_now']));
        return;
      }
      setSelectedMeasures((prev) => {
        const filtered = prev.filter((m) => m !== 'defer_now');
        return filtered.includes(id) ? filtered.filter((m) => m !== id) : [...filtered, id];
      });
    };

    const submitMeasures = () => {
      if (selectedMeasures.length === 0) return;
      soundFx.playPositive();
      setMeasureSubmitted(true);
      onComplete(
        'activity_protective_measures',
        { rights: 25, procedural: 15 },
        {
          zh: selectedMeasures.includes('defer_now')
            ? '依當事人意願暫緩提出調整並充分尊重選擇（不扣分）。'
            : '依當事人實際需求評估保護措施選項，尊重選擇且不強加負擔。',
          en: selectedMeasures.includes('defer_now')
            ? 'Respected the student’s wish to defer specific adjustments (zero penalty).'
            : 'Assessed protective measure options centered on actual student needs and autonomy.',
        },
        { branch: 'full', selectedMeasures }
      );
    };

    return (
      <div className={containerClass}>
        <div className="flex items-center gap-2 text-[#7B6148] font-semibold text-base">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{t('緊急保護措施需求評估表（多重勾選）', 'Interim Protective Measures Assessment (Multiple Selection)')}</span>
        </div>

        <p className="text-xs text-[#475569] leading-relaxed">
          {t(
            '重要原則：保護措施需依當事人實際需求評估，並非所有項目皆自動核准，也不應強制當事人承擔所有變動；選擇暫不提出特定措施同樣受到尊重。',
            'Key Rule: Measures are evaluated around actual student needs—neither automatically approved nor forced. Choosing to defer requests is equally respected.'
          )}
        </p>

        <div className="space-y-2.5">
          {measures.map((m) => {
            const checked = selectedMeasures.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleMeasure(m.id)}
                className={`w-full flex items-start gap-3 p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  checked
                    ? 'bg-[#F5EFE8] border-[#7B6148] text-[#1B263B]'
                    : 'bg-white border-[#1B263B]/15 text-[#334155] hover:border-[#7B6148]/50'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    checked ? 'bg-[#7B6148] border-[#7B6148] text-white' : 'border-[#94A3B8] bg-white'
                  }`}
                >
                  {checked && <Check className="w-3 h-3" />}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[#1B263B]">{t(m.title.zh, m.title.en)}</div>
                  <div className="text-xs text-[#64748B] mt-0.5">{t(m.desc.zh, m.desc.en)}</div>
                </div>
              </button>
            );
          })}
        </div>

        {measureSubmitted && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#ECFDF5] border border-[#059669]/30 text-xs sm:text-sm text-[#065F46]">
            <Check className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {t(
                '已提交需求評估紀錄｜當事人權益保障 +25 · 程序合規性 +15',
                'Needs Assessment Logged | Victim Rights +25 · Procedural +15'
              )}
            </span>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={submitMeasures}
            disabled={selectedMeasures.length === 0 || measureSubmitted}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#23395B] text-[#FAF7F0] hover:bg-[#1B263B] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {measureSubmitted
              ? t('已記錄需求評估', 'Assessment Saved')
              : t('提交保護措施評估', 'Submit Assessment')}
          </button>
        </div>
      </div>
    );
  }

  // counseling_reflection
  const submitCounseling = () => {
    soundFx.playPositive();
    setCounselingDone(true);
    setCounselingMode('full');
    onComplete(
      'activity_counseling',
      { procedural: 10, rights: 20 },
      {
        zh: '陪同進行諮商中心開放式需求探索，建立持續性心理支持連結。',
        en: 'Completed Counseling Center open-ended support exploration, building ongoing emotional care.',
      },
      { branch: 'full' }
    );
  };

  const submitProcedureOnlyCounseling = () => {
    soundFx.playPositive();
    setCounselingDone(true);
    setCounselingMode('procedure_only');
    onComplete(
      'activity_counseling',
      { procedural: 10, rights: 0, progress: 5 },
      {
        zh: '領取諮商聯絡窗口與預約資訊，將重點放於後續程序追蹤。',
        en: 'Collected counseling contact info while focusing primarily on upcoming administrative follow-up.',
      },
      { branch: 'procedure_only' }
    );
  };

  return (
    <div className={containerClass}>
      <div className="flex items-center gap-2 text-[#4A7C59] font-semibold text-base">
        <HeartHandshake className="w-4 h-4 shrink-0" />
        <span>{t('心理師開放式對話｜探索持續支持方向', 'Counselor Open-Ended Prompts | Exploring Ongoing Support')}</span>
      </div>

      <div className="space-y-4 text-sm">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#1B263B]">
            {t('心理師提問 1：「最近的生活有沒有哪個部分讓你覺得比較辛苦？」', 'Counselor Prompt 1: "Which part of daily life feels heaviest lately?"')}
          </label>
          <select
            value={heaviestPart}
            disabled={counselingDone}
            onChange={(e) => setHeaviestPart(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B]"
          >
            <option value="dorm_evening">
              {t('晚上回到宿舍時容易緊張，擔心遇見相關同學的眼神與氛圍', 'Feeling tense returning to the dorm at night and worrying about awkward encounters')}
            </option>
            <option value="group_work">
              {t('課堂分組與社交場合中，會懷疑自己是不是又被議論', 'Feeling anxious during class group work and wondering if peers are talking behind my back')}
            </option>
            <option value="self_doubt">
              {t('夜深安靜時容易反覆自責，擔心是不是自己太敏感', 'Self-doubt late at night, worrying whether I was being too sensitive')}
            </option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-[#1B263B]">
            {t('心理師提問 2：「接下來你希望獲得什麼樣的支持？」', 'Counselor Prompt 2: "What kind of support would help you going forward?"')}
          </label>
          <select
            value={supportWanted}
            disabled={counselingDone}
            onChange={(e) => setSupportWanted(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B263B]/15 text-[#1B263B]"
          >
            <option value="regular_checkin">
              {t('每週固定一次的個別諮商會談，讓自己有安心說話的空間', 'Weekly individual counseling sessions as a safe, unhurried space to talk')}
            </option>
            <option value="pace_and_peer">
              {t('在維持日常課業步調的同時，有朋友與學校資源作為穩定後盾', 'Steady support from friends and campus resources while maintaining normal class routines')}
            </option>
            <option value="resource_access">
              {t('知道即使未來程序結束，隨時仍能回來預約諮商', 'Knowing I can always return for counseling even after administrative steps conclude')}
            </option>
          </select>
        </div>
      </div>

      {counselingDone && (
        <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#ECFDF5] border border-[#059669]/30 text-xs sm:text-sm text-[#065F46]">
          <Check className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            {counselingMode === 'procedure_only'
              ? t(
                  '已領取諮商中心聯絡資訊並了解預約方式，待未來需要時隨時聯繫｜程序合規性 +10 · 進度 +5',
                  'Collected Counseling Center contact card for future use | Procedural +10 · Progress +5'
                )
              : t(
                  '心理師：「無論目前在程序的哪個階段，諮商中心的大門都為你敞開。」｜權益保障 +20 · 程序合規性 +10',
                  'Counselor: "Wherever you are in the process, our door remains open." | Rights +20 · Procedural +10'
                )}
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={submitProcedureOnlyCounseling}
          disabled={counselingDone}
          className="px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium border border-[#23395B]/30 text-[#23395B] bg-white hover:bg-[#EAF0F6]/50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {t('僅領取聯絡資訊、暫專注後續行政程序', 'Collect Contact Card Only & Focus on Procedures')}
        </button>

        <button
          type="button"
          onClick={submitCounseling}
          disabled={counselingDone}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#4A7C59] text-white hover:bg-[#3B6448] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          {counselingDone ? t('已完成諮商對話', 'Reflection Saved') : t('回應心理師並建立持續支持', 'Share Response & Build Ongoing Care')}
        </button>
      </div>
    </div>
  );
};
