import React, { useState } from 'react';
import { Play, RotateCcw, Users, BookOpen, HelpCircle, Volume2, ShieldAlert } from 'lucide-react';
import { Language, SoundSettings } from '../types/game';
import { SceneBackdrop } from './SceneBackdrop';
import { CharacterPortrait } from './CharacterPortrait';
import { ETHICAL_DISCLAIMER } from '../data/glossary_bilingual';
import { soundFx } from '../utils/soundFx';

interface TitleScreenProps {
  language: Language;
  hasSavedProgress: boolean;
  onStartNewGame: () => void;
  onResumeGame: () => void;
  onOpenCharacters: () => void;
  onOpenMap: () => void;
  onOpenTimeline: () => void;
  soundSettings: SoundSettings;
  onChangeSoundSettings: (next: SoundSettings) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  language,
  hasSavedProgress,
  onStartNewGame,
  onResumeGame,
  onOpenCharacters,
  onOpenMap,
  onOpenTimeline,
  soundSettings,
  onChangeSoundSettings,
}) => {
  const [infoTab, setInfoTab] = useState<'about' | 'howto' | 'sound'>('about');
  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  const learningGoals = [
    { zh: '1. 說明旁觀者陪伴當事人的基本原則', en: '1. Explain core principles of supportive bystander companionship' },
    { zh: '2. 理解校安通報與正式申請調查的差異', en: '2. Distinguish Campus Safety Notification from formal Investigation Applications' },
    { zh: '3. 練習使用客觀、中立的語言描述事件', en: '3. Practice writing objective, neutral event descriptions' },
    { zh: '4. 認識數位對話證據保全的基本概念', en: '4. Understand proper preservation of chat records and context' },
    { zh: '5. 了解宿舍及課業保護措施的可能選項', en: '5. Explore interim housing and academic protective measures' },
    { zh: '6. 理解調查訪談中陪伴者的適當角色', en: '6. Recognize appropriate companion conduct during interviews' },
    { zh: '7. 認識心理支持及後續輔導資源', en: '7. Discover ongoing psychological counseling resources' },
    { zh: '8. 了解校園性別平等事件處理流程架構', en: '8. Grasp the overall campus gender incident handling framework' },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-[#1B263B]/10 rounded-2xl overflow-hidden shadow-xs">
        {/* Left Narrative Column */}
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-[#64748B] flex flex-wrap items-center gap-2">
              <span>{t('校園性別平等互動式文字 RPG 模擬器', 'Interactive Campus Gender Equality RPG')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('約 20–30 分鐘', 'Approx. 20–30 mins')}</span>
            </div>

            <div className="space-y-2">
              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B263B] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {t('說出口之後', 'After The Truth')}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#3A6B5C]">
                {t('After The Truth — 陪伴、傾聽與權益之路', 'Standing Beside Someone Without Taking Over')}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#334155] leading-relaxed max-w-xl">
              {t(
                '你將扮演大二宿舍房長「小宇」，在察覺室友「小薰」因性別氣質遭受群組嘲笑與宿舍排擠後，陪伴她一步步走進校安中心、性平會、宿舍輔導室、調查訪談室與諮商中心。',
                'Step into the role of sophomore dorm leader Xiao Yu. When your roommate Xiao Xun faces mockery over her gender expression and dorm exclusion, accompany her across campus resources—from initial listening to formal procedures and counseling.'
              )}
            </p>

            <blockquote className="p-4 rounded-xl bg-[#F6F3EC] text-sm text-[#1B263B] font-medium leading-relaxed">
              {t(
                '「真正的幫助，不是替別人決定，而是讓對方知道自己並不孤單，也有權利為自己發聲。」',
                '“True help is not deciding for someone—it is letting them know they are not alone and have every right to speak for themselves.”'
              )}
            </blockquote>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              {hasSavedProgress ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playPositive();
                      onResumeGame();
                    }}
                    className="px-6 py-3 rounded-xl bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>{t('繼續目前進度', 'Continue Game')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playClick();
                      onStartNewGame();
                    }}
                    className="px-5 py-3 rounded-xl border border-[#1B263B]/20 text-[#1B263B] text-sm font-semibold hover:bg-[#F6F3EC] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t('重新開始遊戲', 'Start New Game')}</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playPositive();
                    onStartNewGame();
                  }}
                  className="px-7 py-3.5 rounded-xl bg-[#23395B] text-[#FAF7F0] text-sm sm:text-base font-semibold hover:bg-[#1B263B] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  <span>{t('開始遊戲 Start Game', 'Start Game')}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onOpenCharacters();
                }}
                className="px-4 py-3 rounded-xl border border-[#1B263B]/15 text-[#334155] text-sm font-medium hover:text-[#1B263B] hover:bg-[#F6F3EC] transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Users className="w-4 h-4" />
                <span>{t('角色介紹 (8位)', 'Characters (8)')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Visual Stage Preview */}
        <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[400px] lg:min-h-full overflow-hidden">
          <SceneBackdrop
            background="campus_courtyard"
            altText={t('國立彰化師範大學進德校區椰林大道與白沙大樓', 'NCUE Jinde Campus Coconut Palm Avenue and Baisha Building')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B263B]/75 via-[#1B263B]/15 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 flex items-end justify-center gap-3 sm:gap-6 px-4 pointer-events-none">
            <CharacterPortrait characterId="xiao_yu" expression="supportive" language={language} size="md" className="sm:w-48 sm:h-64" />
            <CharacterPortrait characterId="xiao_xun" expression="default" language={language} size="md" className="sm:w-48 sm:h-64" />
          </div>
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-xs text-white/95">
            <span className="bg-[#1B263B]/75 backdrop-blur-xs px-3 py-1.5 rounded-lg">
              {t('國立彰化師範大學進德校區｜虛構情境模擬', 'NCUE Jinde Campus · Fictional Simulation')}
            </span>
          </div>
        </div>
      </section>

      {/* Info Tabs Section: About / How to Play / Sound Settings */}
      <section className="bg-white border border-[#1B263B]/10 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B263B]/10 pb-4">
          <div className="flex items-center gap-1 p-1 bg-[#F6F3EC] rounded-xl text-sm">
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setInfoTab('about');
              }}
              className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                infoTab === 'about' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569] hover:text-[#1B263B]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('遊戲介紹與目標', 'About the Game')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setInfoTab('howto');
              }}
              className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                infoTab === 'howto' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569] hover:text-[#1B263B]'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>{t('操作說明', 'How to Play')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setInfoTab('sound');
              }}
              className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                infoTab === 'sound' ? 'bg-white text-[#1B263B] shadow-xs' : 'text-[#475569] hover:text-[#1B263B]'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span>{t('音效設定', 'Sound Settings')}</span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#475569]">
            <button
              type="button"
              onClick={onOpenMap}
              className="hover:text-[#1B263B] underline underline-offset-4 cursor-pointer"
            >
              {t('預覽校園地圖 (8個單位)', 'Preview Campus Map')}
            </button>
            <button
              type="button"
              onClick={onOpenTimeline}
              className="hover:text-[#1B263B] underline underline-offset-4 cursor-pointer"
            >
              {t('查看法規時間軸參考', 'View Timeline Guide')}
            </button>
          </div>
        </div>

        {infoTab === 'about' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#334155]">
              {learningGoals.map((goal, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#FAF7F0] border border-[#1B263B]/8">
                  {t(goal.zh, goal.en)}
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#F6F3EC] border border-[#1B263B]/10 flex items-start gap-3 text-xs sm:text-sm text-[#475569]">
              <ShieldAlert className="w-5 h-5 text-[#23395B] shrink-0 mt-0.5" />
              <p className="leading-relaxed">{t(ETHICAL_DISCLAIMER.zh, ETHICAL_DISCLAIMER.en)}</p>
            </div>
          </div>
        )}

        {infoTab === 'howto' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div className="p-4 rounded-xl bg-[#FAF7F0] space-y-2">
              <div className="font-bold text-[#23395B]">{t('01. 閱讀對話與傾聽', '01. Read & Listen')}</div>
              <p className="text-[#475569] leading-relaxed">
                {t(
                  '點擊「下一句」推進八個校園場景，觀察不同角色（含當事人、行政人員與事件相關同學）的表情與立場；右上角可隨時切換中英文。',
                  'Advance through 8 campus scenes, observing expressions across all 8 characters. Switch between Traditional Chinese and English anytime in the top bar.'
                )}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F0] space-y-2">
              <div className="font-bold text-[#3A6B5C]">{t('02. 決策與實務演練', '02. Decisions & Forms')}</div>
              <p className="text-[#475569] leading-relaxed">
                {t(
                  '在四個關鍵決策點與表單練習中做出選擇。若選到不適當的回應，系統會顯示說明並讓你重新思考，不會永久失敗卡關。',
                  'Make choices at 4 key decisions and complete interactive forms. Non-recommended choices provide immediate educational feedback with unlimited retries.'
                )}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#FAF7F0] space-y-2">
              <div className="font-bold text-[#6D597A]">{t('03. 地圖、時間軸與結算', '03. Map, Timeline & Ending')}</div>
              <p className="text-[#475569] leading-relaxed">
                {t(
                  '隨時點擊上方選單開啟校園示意地圖、九步驟時間軸與已解鎖知識卡。完成所有階段後，將獲得三維學習評分、專屬結局與反思回饋。',
                  'Open the schematic Campus Map, 9-step Timeline, and unlocked Knowledge Cards anytime. Finish all stages for your 3D score breakdown and ending.'
                )}
              </p>
            </div>
          </div>
        )}

        {infoTab === 'sound' && (
          <div className="max-w-md space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1B263B]">
                {t('互動提示音效 (Web Audio)', 'Interactive UI Audio (Web Audio)')}
              </span>
              <button
                type="button"
                onClick={() => {
                  const next = { ...soundSettings, enabled: !soundSettings.enabled };
                  onChangeSoundSettings(next);
                  soundFx.setSettings(next);
                  if (next.enabled) soundFx.playPositive();
                }}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  soundSettings.enabled ? 'bg-[#23395B] text-white' : 'bg-[#E2E8F0] text-[#475569]'
                }`}
              >
                {soundSettings.enabled ? t('已開啟 On', 'Enabled') : t('已靜音 Muted', 'Muted')}
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-[#475569]">
                <span>{t('音量 Volume', 'Volume')}</span>
                <span className="font-mono-num">{Math.round(soundSettings.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={soundSettings.volume}
                onChange={(e) => {
                  const next = { ...soundSettings, volume: Number(e.target.value) };
                  onChangeSoundSettings(next);
                  soundFx.setSettings(next);
                }}
                className="w-full accent-[#23395B] cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => soundFx.playPositive()}
              className="px-4 py-2 rounded-lg border border-[#1B263B]/15 text-xs font-semibold text-[#1B263B] hover:bg-[#F6F3EC] cursor-pointer"
            >
              {t('試聽提示音', 'Test Sound')}
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
