import React, { useEffect, useState } from 'react';
import { X, MapPin, CheckCircle2, CircleDot, ArrowRight } from 'lucide-react';
import { CAMPUS_LOCATIONS } from '../data/glossary_bilingual';
import { BackgroundId, CampusLocation, Language } from '../types/game';
import { soundFx } from '../utils/soundFx';

interface CampusMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currentLocationId?: BackgroundId;
  completedSceneIds: string[];
  onNavigateScene?: (sceneId: string) => void;
}

export const CampusMapModal: React.FC<CampusMapModalProps> = ({
  isOpen,
  onClose,
  language,
  currentLocationId,
  completedSceneIds,
  onNavigateScene,
}) => {
  const [selectedLoc, setSelectedLoc] = useState<CampusLocation>(
    CAMPUS_LOCATIONS.find((l) => l.id === currentLocationId) ?? CAMPUS_LOCATIONS[0]
  );

  useEffect(() => {
    if (isOpen && currentLocationId) {
      const matched = CAMPUS_LOCATIONS.find((l) => l.id === currentLocationId);
      if (matched) setSelectedLoc(matched);
    }
  }, [isOpen, currentLocationId]);

  if (!isOpen) return null;

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  const isLocationCompleted = (loc: CampusLocation) =>
    loc.relatedSceneIds.every((id) => completedSceneIds.includes(id));

  const isLocationCurrent = (loc: CampusLocation) => loc.id === currentLocationId;

  return (
    <div className="fixed inset-0 z-50 bg-[#1B263B]/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F0] border border-[#1B263B]/15 rounded-2xl max-w-6xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#1B263B]/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-bold text-[#1B263B]">
              {t('國立彰化師範大學 進德校區｜校園資源地圖', 'NCUE Jinde Campus | Resource Map')}
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              {t(
                '標示進德校區各支持單位實際位置（白沙大樓 1F/2F、綜合中心 2F 及宿舍區；訪談空間依個案保密排定）。',
                'Verified NCUE Jinde Campus unit locations (Baisha 1F/2F, Comprehensive Center 2F & Dorm Zone; interview rooms are assigned confidentially).'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('關閉', 'Close')}
            className="p-2 rounded-lg text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/5 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 custom-scrollbar">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-7 space-y-3">
            <div className="bg-white border border-[#1B263B]/15 rounded-xl overflow-hidden shadow-xs">
              <div className="relative w-full">
                <img
                  src="/assets/aistudio/268721983_1141f9a5.jpg"
                  alt={t('國立彰化師範大學進德校區校園平面圖', 'NCUE Jinde Campus Map')}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block select-none"
                />

                {/* Interactive Unit Pins overlaid proportionally */}
                {CAMPUS_LOCATIONS.map((loc, idx) => {
                  const completed = isLocationCompleted(loc);
                  const current = isLocationCurrent(loc);
                  const active = selectedLoc.id === loc.id;

                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedLoc(loc);
                      }}
                      title={t(loc.name.zh, loc.name.en)}
                      style={{ left: `${loc.mapCoords.x}%`, top: `${loc.mapCoords.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 shadow-md whitespace-nowrap ${
                        active
                          ? 'px-2 py-1 bg-[#23395B] text-[#FAF7F0] border-[#FAF7F0] scale-110 z-30'
                          : current
                            ? 'px-1.5 py-0.5 bg-white text-[#23395B] border-[#23395B] ring-2 ring-[#23395B]/30 z-20'
                            : completed
                              ? 'px-1.5 py-0.5 bg-[#ECFDF5]/95 text-[#065F46] border-[#059669] z-10'
                              : 'px-1.5 py-0.5 bg-[#FAF7F0]/95 text-[#1B263B] border-[#1B263B]/35 hover:border-[#23395B] z-10'
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                      ) : current ? (
                        <MapPin className="w-3 h-3 shrink-0" />
                      ) : (
                        <span className="font-mono-num text-[10px] opacity-85">0{idx + 1}</span>
                      )}
                      {active && <span>{t(loc.name.zh, loc.name.en)}</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Map Legend Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#475569] bg-white px-3.5 py-2.5 rounded-xl border border-[#1B263B]/10">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#23395B]" />
                  {t('目前位置', 'Current')}
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                  {t('已完成', 'Completed')}
                </span>
                <span className="flex items-center gap-1">
                  <CircleDot className="w-3.5 h-3.5 text-[#64748B]" />
                  {t('待完成', 'Pending')}
                </span>
              </div>
              <span className="text-[#64748B]">
                {t('點擊地圖標記或下方單位按鈕切換檢視', 'Click map pins or unit buttons below')}
              </span>
            </div>

            {/* Quick Clickable Unit Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CAMPUS_LOCATIONS.map((loc, idx) => {
                const active = selectedLoc.id === loc.id;
                const completed = isLocationCompleted(loc);
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedLoc(loc);
                    }}
                    className={`px-2.5 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#23395B] text-[#FAF7F0] border-[#23395B]'
                        : completed
                          ? 'bg-[#ECFDF5] text-[#065F46] border-[#059669]/30 hover:border-[#059669]'
                          : 'bg-white text-[#334155] border-[#1B263B]/12 hover:border-[#23395B]'
                    }`}
                  >
                    <span className="font-mono-num text-[10px] opacity-75 shrink-0">0{idx + 1}</span>
                    <span className="truncate font-medium">{t(loc.name.zh, loc.name.en)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Inspector Details Panel */}
          <div className="lg:col-span-5 bg-white border border-[#1B263B]/10 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="border-b border-[#1B263B]/10 pb-3">
                <div className="text-xs text-[#64748B] flex items-center gap-2">
                  <span>{t(selectedLoc.unitTag.zh, selectedLoc.unitTag.en)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isLocationCompleted(selectedLoc)
                      ? t('已完成探索', 'Completed')
                      : isLocationCurrent(selectedLoc)
                        ? t('目前所在單位', 'Current Location')
                        : t('尚未完成', 'Pending')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#1B263B] mt-1">
                  {t(selectedLoc.name.zh, selectedLoc.name.en)}
                </h3>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#475569]">{t('核心功能', 'Primary Purpose')}</div>
                <p className="text-sm text-[#334155] leading-relaxed">
                  {t(selectedLoc.purpose.zh, selectedLoc.purpose.en)}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#475569]">{t('單位基本職責', 'Unit Responsibilities')}</div>
                <ul className="space-y-1.5 text-sm text-[#334155]">
                  {selectedLoc.duties.map((duty, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#3A6B5C] font-bold">•</span>
                      <span>{t(duty.zh, duty.en)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#64748B] bg-[#F6F3EC] p-3 rounded-lg leading-relaxed">
                {t(selectedLoc.locationNote.zh, selectedLoc.locationNote.en)}
              </p>
            </div>

            {onNavigateScene && selectedLoc.relatedSceneIds.some((id) => completedSceneIds.includes(id)) && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onNavigateScene(selectedLoc.relatedSceneIds[0]);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-lg bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t('回顧此單位劇情場景', 'Revisit Scene at This Unit')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
