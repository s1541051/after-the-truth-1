import React, { useState } from 'react';
import { X, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { TIMELINE_NODES, STATUTORY_TIMELINES } from '../data/glossary_bilingual';
import { Language } from '../types/game';
import { soundFx } from '../utils/soundFx';

interface TimelineModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  completedSceneIds: string[];
  currentSceneId?: string;
}

export const TimelineModal: React.FC<TimelineModalProps> = ({
  isOpen,
  onClose,
  language,
  completedSceneIds,
  currentSceneId,
}) => {
  const [activeTab, setActiveTab] = useState<'process' | 'statutory'>('process');
  const [selectedNodeId, setSelectedNodeId] = useState(TIMELINE_NODES[0].id);

  if (!isOpen) return null;

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);
  const selectedNode = TIMELINE_NODES.find((n) => n.id === selectedNodeId) ?? TIMELINE_NODES[0];

  return (
    <div className="fixed inset-0 z-50 bg-[#1B263B]/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F0] border border-[#1B263B]/15 rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1B263B]/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1B263B]">
              {t('處理流程節點與法規時間軸', 'Procedural Timeline & Statutory Reference')}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#1B263B]/5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setActiveTab('process');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'process' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t('9 步驟流程節點', '9-Step Process')}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setActiveTab('statutory');
                }}
                className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'statutory' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {t('法規時間軸檢核', 'Statutory Audit')}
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
          {activeTab === 'process' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Vertical Node List */}
              <div className="lg:col-span-5 space-y-2">
                {TIMELINE_NODES.map((node) => {
                  const isCompleted = completedSceneIds.includes(node.relatedSceneId);
                  const isCurrent = currentSceneId === node.relatedSceneId;
                  const isSelected = selectedNode.id === node.id;

                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedNodeId(node.id);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-[#23395B] text-[#FAF7F0] border-[#23395B]'
                          : 'bg-white text-[#1B263B] border-[#1B263B]/10 hover:border-[#23395B]/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono-num text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-[#F6F3EC] text-[#23395B]'
                          }`}
                        >
                          {node.order}
                        </span>
                        <span className="text-sm font-semibold truncate">
                          {t(node.title.zh, node.title.en)}
                        </span>
                      </div>
                      <span
                        className={`text-xs shrink-0 flex items-center gap-1 ${
                          isSelected
                            ? 'text-white/90'
                            : isCompleted
                              ? 'text-[#059669]'
                              : isCurrent
                                ? 'text-[#23395B]'
                                : 'text-[#94A3B8]'
                        }`}
                      >
                        {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {isCompleted ? t('已完成', 'Done') : isCurrent ? t('進行中', 'Active') : t('待解鎖', 'Pending')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Detail Card */}
              <div className="lg:col-span-7 bg-white border border-[#1B263B]/10 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="border-b border-[#1B263B]/10 pb-3">
                  <div className="text-xs font-mono-num text-[#64748B]">
                    {t(`流程節點 0${selectedNode.order}`, `PROCESS NODE 0${selectedNode.order}`)}
                  </div>
                  <h3 className="text-xl font-bold text-[#1B263B] mt-1">
                    {t(selectedNode.title.zh, selectedNode.title.en)}
                  </h3>
                </div>

                <div className="space-y-3.5 text-sm">
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('主要目的', 'Primary Purpose')}</div>
                    <p className="text-[#1B263B] mt-0.5 leading-relaxed">{t(selectedNode.purpose.zh, selectedNode.purpose.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('相關角色', 'Involved Roles')}</div>
                    <p className="text-[#1B263B] mt-0.5">{t(selectedNode.roles.zh, selectedNode.roles.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('玩家需要完成的任務', 'Player Tasks')}</div>
                    <p className="text-[#1B263B] mt-0.5 leading-relaxed">{t(selectedNode.playerTasks.zh, selectedNode.playerTasks.en)}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#64748B]">{t('相關權益', 'Related Rights')}</div>
                    <p className="text-[#3A6B5C] font-medium mt-0.5 leading-relaxed">{t(selectedNode.rights.zh, selectedNode.rights.en)}</p>
                  </div>
                  <div className="bg-[#F6F3EC] p-3.5 rounded-lg">
                    <div className="text-xs font-semibold text-[#475569]">{t('注意事項', 'Important Notes')}</div>
                    <p className="text-[#334155] text-xs sm:text-sm mt-1 leading-relaxed">{t(selectedNode.notes.zh, selectedNode.notes.en)}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Mandatory Statutory Verification Notice */}
              <div className="p-4 rounded-xl bg-[#FEF9EC] border border-[#D97706]/30 flex items-start gap-3 text-sm text-[#92400E]">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    {t(
                      '法規期限待核實，請以現行法規及學校正式公告為準。',
                      'Statutory deadlines subject to verification; please refer to current laws and official university announcements.'
                    )}
                  </p>
                  <p className="text-xs leading-relaxed">
                    {t(
                      '以下時間節點僅為本專案教育企劃參考，用以理解程序先後順序與常見時程概念，不可簡化為所有案件一律適用的固定倒數；正式法律期限請依現行《性別平等教育法》、施行細則、校園性別事件防治準則及教育部／彰師大最新公告核對。',
                      'The intervals below are educational planning references showing procedural sequence—not rigid countdowns for all cases. Always check the current Gender Equity Education Act and official university notices.'
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STATUTORY_TIMELINES.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-[#1B263B]/10 rounded-xl p-5 space-y-2.5"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#23395B]">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span className="font-mono-num">{t(item.period.zh, item.period.en)}</span>
                    </div>
                    <h4 className="text-base font-bold text-[#1B263B]">
                      {t(item.title.zh, item.title.en)}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {t(item.appliesTo.zh, item.appliesTo.en)}
                    </p>
                    <p className="text-xs text-[#64748B] pt-1 border-t border-[#1B263B]/10">
                      {t(item.clarification.zh, item.clarification.en)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
