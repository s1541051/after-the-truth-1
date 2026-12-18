import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ChevronLeft,
  SkipForward,
  CheckCircle2,
  AlertTriangle,
  Info,
  Volume2,
  BookOpen,
  History,
  Eye,
  Maximize2,
} from 'lucide-react';
import {
  ChoiceOption,
  DialogueLine,
  Language,
  PlayerDecisionRecord,
  PlayerTrackRecord,
  SceneData,
  ScoreDelta,
  SubtitleMode,
} from '../types/game';
import { CHARACTERS } from '../data/characters';
import { SceneBackdrop } from './SceneBackdrop';
import { CharacterPortrait } from './CharacterPortrait';
import { ActivityCompletionMeta, InteractiveActivities } from './InteractiveActivities';
import { ScoreTotals } from '../utils/scoreEngine';
import { soundFx } from '../utils/soundFx';
import { formatChoiceLabelForSlot, orderSceneChoices } from '../utils/optionRandomizer';

interface VisualNovelStageProps {
  scene: SceneData;
  language: Language;
  dualSubtitles: boolean;
  subtitleMode: SubtitleMode;
  onChangeSubtitleMode: (mode: SubtitleMode) => void;
  optionShuffleSeed: number;
  scores: ScoreTotals;
  playerTrack: PlayerTrackRecord;
  mistakeCheckpointIds: string[];
  awardedScoreKeys: string[];
  completedActivitySceneIds: string[];
  resolvedDecisionSceneIds: string[];
  onAwardScore: (key: string, delta: ScoreDelta, reason: { zh: string; en: string }) => void;
  onRecordDecision: (record: PlayerDecisionRecord, hadErrorAttempt: boolean) => void;
  onRecordActivityMistake?: (activityKey: string) => void;
  onUnlockCheckpoint: (checkpointId: string) => void;
  onCompleteActivity: (sceneId: string, activityKey?: string, meta?: ActivityCompletionMeta) => void;
  onAdvanceScene: (nextSceneId: string | null) => void;
}

type StagePhase =
  | 'MAIN_DIALOGUE'
  | 'INTERACTIVE_OR_DECISION'
  | 'FOLLOWUP_DIALOGUE'
  | 'POST_ACTIVITY_DIALOGUE'
  | 'CHECKPOINT';

export const VisualNovelStage: React.FC<VisualNovelStageProps> = ({
  scene,
  language,
  dualSubtitles,
  subtitleMode,
  onChangeSubtitleMode,
  optionShuffleSeed,
  scores,
  playerTrack,
  mistakeCheckpointIds,
  awardedScoreKeys,
  completedActivitySceneIds,
  resolvedDecisionSceneIds,
  onAwardScore,
  onRecordDecision,
  onRecordActivityMistake,
  onUnlockCheckpoint,
  onCompleteActivity,
  onAdvanceScene,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [phase, setPhase] = useState<StagePhase>('MAIN_DIALOGUE');
  const [followupLines, setFollowupLines] = useState<DialogueLine[]>([]);
  const [followupIdx, setFollowupIdx] = useState(0);
  const [postIdx, setPostIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<ChoiceOption | null>(null);
  const [showLog, setShowLog] = useState(false);
  const [popupMinimized, setPopupMinimized] = useState(false);
  const [decisionModalStep, setDecisionModalStep] = useState<'activity' | 'decision'>(
    scene.interactiveActivity ? 'activity' : 'decision'
  );

  const t = (zh: string, en: string) => (language === 'zh' ? zh : en);

  // Reset local phase whenever scene changes
  useEffect(() => {
    setLineIndex(0);
    setPhase('MAIN_DIALOGUE');
    setFollowupLines([]);
    setFollowupIdx(0);
    setPostIdx(0);
    setSelectedChoice(null);
    setShowLog(false);
    setPopupMinimized(false);
    setDecisionModalStep(scene.interactiveActivity ? 'activity' : 'decision');
  }, [scene.scene_id, scene.interactiveActivity]);

  // Ensure popup reopens whenever entering an interactive, decision, or checkpoint phase
  useEffect(() => {
    if (phase === 'INTERACTIVE_OR_DECISION' || phase === 'CHECKPOINT') {
      setPopupMinimized(false);
    }
  }, [phase]);

  // Dynamically adapt main and post-activity dialogues to reflect prior player choices
  const effectiveDialogue = useMemo<DialogueLine[]>(() => {
    const base = scene.dialogue.map((line) => ({ ...line }));

    if (scene.scene_id === 'scene_1_2' && base.length > 0) {
      if (!playerTrack.listeningSupport) {
        base[0] = {
          ...base[0],
          expression: 'worried',
          dialogue_zh:
            '（小聲）小宇，雖然昨晚我們先查了學校規定跟聯絡窗口，但真的走進校安中心的時候，我心裡還是有點緊張……這樣會不會代表事情馬上就鬧大了？',
          dialogue_en:
            '(Quietly) Xiao Yu, even though we checked the campus rules first last night, walking into Campus Safety still makes me tense... Does this mean things are immediately escalating?',
        };
      } else if (mistakeCheckpointIds.includes('scene_1_1')) {
        base[0] = {
          ...base[0],
          dialogue_zh:
            '（小聲）小宇，昨晚我原本差點被嚇到，還好你後來願意先冷靜聽我慢慢說……不過現在走進校安中心，會不會代表事情已經鬧大了？',
          dialogue_en:
            '(Quietly) Xiao Yu, I was startled at first last night, so thank you for slowing down to listen... Still, does walking into Campus Safety mean things are blowing up?',
        };
      } else {
        base[0] = {
          ...base[0],
          dialogue_zh:
            '（小聲）小宇，謝謝你昨晚先耐心聽我說完……不過現在走進校安中心，會不會代表事情已經鬧大了？我其實還不確定要不要讓對方被懲處……',
          dialogue_en:
            '(Quietly) Xiao Yu, thank you for listening calmly last night... Still, does walking into Campus Safety mean things are blowing up? I am not sure I want anyone punished...',
        };
      }
    }

    if (scene.scene_id === 'scene_2_2' && base.length > 1) {
      if (playerTrack.gecChannelChoice === 'dec2_a') {
        base[1] = {
          ...base[1],
          dialogue_zh:
            '剛才我們討論「檢舉」與「申請調查」的差異時，就提到無論未來採取哪種方式，保留未經改動的原始紀錄都很重要。先看看目前手機裡還留著的部分，以及小宇那邊有沒有完整畫面。',
          dialogue_en:
            'As we just saw when comparing Reporting and Investigation Applications, keeping unaltered records matters regardless of which path is taken. Let us check what remains on your phones.',
        };
      } else if (playerTrack.gecChannelChoice === 'dec2_b') {
        base[1] = {
          ...base[1],
          dialogue_zh:
            '剛才小薰也先以當事人角度了解過「申請調查」的權益，現在先把手中紀錄妥善保存下來，未來不論是否提出正式申請，都會更有底氣。',
          dialogue_en:
            'Since Xiao Xun just reviewed her rights for an Investigation Application, organizing intact records now gives her solid clarity whenever she decides.',
        };
      }
    }

    if (scene.scene_id === 'scene_4_1' && base.length > 2) {
      if (playerTrack.madeMistake && playerTrack.correctedMistakes) {
        base[2] = {
          ...base[2],
          dialogue_zh:
            '其實我也要跟老師坦白……這幾週我中間有幾次差點因為太急或細節沒抓準而做錯決定，還好後來有停下來修正方向，但心裡也一直在反思自己能不能做得更穩重。',
          dialogue_en:
            'Honestly, Counselor, I have to admit something too... A couple of times along the way I nearly rushed ahead or missed key details before correcting myself, and I kept wondering if I was steady enough.',
        };
      }
    }

    if (scene.scene_id === 'scene_4_2' && base.length > 1) {
      if (playerTrack.madeMistake && playerTrack.correctedMistakes) {
        base[1] = {
          ...base[1],
          dialogue_zh:
            '這趟陪小薰走過的路上，我也曾因為急著保護朋友而差點做錯決定，但每一次停下來修正與學習，都讓我更明白尊重界線與程序的重要性。現在來看看我們的完整紀錄與專屬結局吧！',
          dialogue_en:
            'Along this walk with Xiao Xun, I stumbled once or twice when rushing to protect her—but pausing to adjust taught me what true respect for boundaries and process means. Let us review our journey and ending!',
        };
      } else if (!playerTrack.listeningSupport || !playerTrack.emotionalSupport) {
        base[1] = {
          ...base[1],
          dialogue_zh:
            '這段旅程讓我們紮實釐清了校安、性平、保護措施與訪談規範；如果下一次朋友需要傾訴，我也會提醒自己多留一點單純陪伴與傾聽的空間。一起來看看整段流程的結算與結局吧！',
          dialogue_en:
            'This journey gave us a firm grasp of safety, GEC, protection, and interview rules—and reminded me to also leave unhurried room for emotional listening next time. Let us check our summary and ending!',
        };
      } else if (!playerTrack.objectiveReporting || !playerTrack.evidenceLearning) {
        base[1] = {
          ...base[1],
          dialogue_zh:
            '這次我們選擇把小薰的心情與自主步調放在第一位，避免她在還沒準備好時承受過多壓力；未來若準備好走進更完整的書面程序，隨時都能再回來使用這些資源。來看看我們的結局吧！',
          dialogue_en:
            'We placed Xiao Xun’s emotional wellbeing and pace first so she never felt pressured before she was ready, while keeping campus resources open whenever she chooses. Let us view our ending!',
        };
      }
    }

    return base;
  }, [scene.scene_id, scene.dialogue, playerTrack, mistakeCheckpointIds]);

  const effectivePostDialogue = useMemo<DialogueLine[] | undefined>(() => {
    if (!scene.postActivityDialogue) return undefined;
    const base = scene.postActivityDialogue.map((line) => ({ ...line }));

    if (scene.scene_id === 'scene_1_2' && !playerTrack.objectiveReporting && base.length > 0) {
      base[0] = {
        ...base[0],
        dialogue_zh:
          '沒關係，今天先以口頭諮詢與情緒安撫為主完全合理。你們已經知道校安通報是用來啟動關懷而非強制懲處，等小薰覺得比較安心時，再依需求補寫紀錄即可。',
        dialogue_en:
          'That is completely fine—starting with gentle verbal consultation comes first. Now you know safety notification activates care rather than punishment, and written records can wait until she feels steadier.',
      };
    }

    if (scene.scene_id === 'scene_2_2' && !playerTrack.evidenceLearning && base.length > 1) {
      base[0] = {
        ...base[0],
        dialogue_zh:
          '沒關係，反覆重看令人受傷的訊息確實很消耗心力。先不急著今天整理截圖，重要的是記得別把截圖外流或刪除，等狀態比較穩定時再依照自己的節奏處理。',
        dialogue_en:
          'That is completely understandable—re-reading hurtful messages takes a heavy emotional toll. Take a pause from sorting screenshots today; just avoid deleting or leaking them until you feel ready.',
      };
      base[1] = {
        ...base[1],
        expression: 'supportive',
        secondaryExpression: 'supportive',
        dialogue_zh:
          '好，我們先收起手機休息一下，不勉強小薰在還沒準備好時一直看那些截圖。照顧好她此刻的感受更重要。',
        dialogue_en:
          'Right, let us put our phones away for now instead of forcing Xiao Xun to keep staring at those messages. Caring for how she feels right now comes first.',
      };
    }

    if (scene.scene_id === 'scene_3_1' && base.length > 0) {
      const selected = playerTrack.protectiveMeasuresSelected;
      if (selected.includes('defer_now')) {
        base[0] = {
          ...base[0],
          dialogue_zh:
            '好，你選擇目前先了解選項、暫不提出特定調整，這是完全受到尊重的決定，也不會有任何負面影響；之後如果課業或宿舍狀況改變，隨時都可以回來申請。',
          dialogue_en:
            'Understood—choosing to review options and defer specific requests for now is completely respected with zero penalty. Anytime your class or dorm needs shift, you can come right back.',
        };
      } else if (selected.length > 0) {
        const labelMapZh: Record<string, string> = {
          dorm_flex: '宿舍床位彈性',
          academic_seating: '課業與座位協調',
          contact_safety: '校園接觸安全安排',
        };
        const labelMapEn: Record<string, string> = {
          dorm_flex: 'dorm flexibility',
          academic_seating: 'class/seating adjustments',
          contact_safety: 'campus safety arrangements',
        };
        const listZh = selected.map((id) => labelMapZh[id] ?? id).join('、');
        const listEn = selected.map((id) => labelMapEn[id] ?? id).join(', ');
        base[0] = {
          ...base[0],
          dialogue_zh: `好，我們已經記下你勾選的保護需求（${listZh}）。接下來住宿服務組與學務處會依實際課表與房位協調可行安排，並隨時依照你的回饋微調。`,
          dialogue_en: `Got it—we have logged your selected requests (${listEn}). Housing Services and Student Affairs will coordinate feasibility around your classes and housing setup.`,
        };
      }
    }

    if (scene.scene_id === 'scene_4_1' && !playerTrack.emotionalSupport && base.length > 1) {
      base[0] = {
        ...base[0],
        expression: 'supportive',
        secondaryExpression: 'supportive',
        dialogue_zh:
          '沒問題，我先把諮商中心的預約聯絡卡交給你們。你們目前先把重點放在後續行政程序也很好，但記得只要想找人聊聊，綜合中心二樓隨時歡迎你們回來。',
        dialogue_en:
          'No problem at all—please keep this Counseling Center card. It is fine to focus on upcoming procedural steps right now, and our door on Comprehensive Center 2F stays open whenever you want to talk.',
      };
      base[1] = {
        ...base[1],
        dialogue_zh:
          '先把重要資源的聯絡方式收好，等所有事情告一段落、或小薰想休息說話時，我一定陪她再來一趟。',
        dialogue_en:
          'We will keep these counseling contacts handy so whenever Xiao Xun wants a quiet space to talk later, I can walk back here with her.',
      };
    }

    return base;
  }, [scene.scene_id, scene.postActivityDialogue, playerTrack]);

  const activityDone =
    !scene.interactiveActivity ||
    scene.interactiveActivity === 'channel_comparison' ||
    completedActivitySceneIds.includes(scene.scene_id);
  const decisionDone = !scene.choices || scene.choices.length === 0 || resolvedDecisionSceneIds.includes(scene.scene_id);

  let currentLine: DialogueLine | null = null;
  if (phase === 'MAIN_DIALOGUE') {
    currentLine = effectiveDialogue[lineIndex] ?? null;
  } else if (phase === 'FOLLOWUP_DIALOGUE') {
    currentLine = followupLines[followupIdx] ?? null;
  } else if (phase === 'POST_ACTIVITY_DIALOGUE') {
    currentLine = effectivePostDialogue?.[postIdx] ?? null;
  } else {
    currentLine =
      followupLines[followupLines.length - 1] ??
      effectivePostDialogue?.[effectivePostDialogue.length - 1] ??
      effectiveDialogue[effectiveDialogue.length - 1] ??
      null;
  }

  const transitionAfterMainDialogue = () => {
    if (scene.interactiveActivity || (scene.choices && scene.choices.length > 0)) {
      setPhase('INTERACTIVE_OR_DECISION');
    } else if (effectivePostDialogue && effectivePostDialogue.length > 0) {
      setPostIdx(0);
      setPhase('POST_ACTIVITY_DIALOGUE');
    } else if (scene.checkpoint) {
      onUnlockCheckpoint(scene.checkpoint.id);
      soundFx.playUnlock();
      setPhase('CHECKPOINT');
    } else {
      onAdvanceScene(scene.next_scene);
    }
  };

  const transitionAfterInteraction = () => {
    if (effectivePostDialogue && effectivePostDialogue.length > 0) {
      setPostIdx(0);
      setPhase('POST_ACTIVITY_DIALOGUE');
    } else if (scene.checkpoint) {
      onUnlockCheckpoint(scene.checkpoint.id);
      soundFx.playUnlock();
      setPhase('CHECKPOINT');
    } else {
      onAdvanceScene(scene.next_scene);
    }
  };

  const handleNextLine = () => {
    soundFx.playAdvance();
    if (phase === 'MAIN_DIALOGUE') {
      if (lineIndex + 1 < effectiveDialogue.length) {
        setLineIndex(lineIndex + 1);
      } else {
        transitionAfterMainDialogue();
      }
      return;
    }

    if (phase === 'FOLLOWUP_DIALOGUE') {
      if (followupIdx + 1 < followupLines.length) {
        setFollowupIdx(followupIdx + 1);
      } else {
        if (selectedChoice?.isBlockingError) {
          setPhase('INTERACTIVE_OR_DECISION');
        } else {
          transitionAfterInteraction();
        }
      }
      return;
    }

    if (phase === 'POST_ACTIVITY_DIALOGUE') {
      const totalPost = effectivePostDialogue?.length ?? 0;
      if (postIdx + 1 < totalPost) {
        setPostIdx(postIdx + 1);
      } else if (scene.checkpoint) {
        onUnlockCheckpoint(scene.checkpoint.id);
        soundFx.playUnlock();
        setPhase('CHECKPOINT');
      } else {
        onAdvanceScene(scene.next_scene);
      }
    }
  };

  const handleSkipDialogue = () => {
    soundFx.playClick();
    if (phase === 'MAIN_DIALOGUE') {
      transitionAfterMainDialogue();
    } else if (phase === 'FOLLOWUP_DIALOGUE') {
      if (selectedChoice?.isBlockingError) {
        setPhase('INTERACTIVE_OR_DECISION');
      } else {
        transitionAfterInteraction();
      }
    } else if (phase === 'POST_ACTIVITY_DIALOGUE') {
      if (scene.checkpoint) {
        onUnlockCheckpoint(scene.checkpoint.id);
        soundFx.playUnlock();
        setPhase('CHECKPOINT');
      } else {
        onAdvanceScene(scene.next_scene);
      }
    }
  };

  const orderedChoices = useMemo(
    () => orderSceneChoices(scene.scene_id, scene.choices ?? [], optionShuffleSeed),
    [scene.scene_id, scene.choices, optionShuffleSeed]
  );

  const handleChooseOption = (option: ChoiceOption, slotIndex: number) => {
    const displayLabel = formatChoiceLabelForSlot(option.label, slotIndex);
    setSelectedChoice(option);
    if (option.isBlockingError) {
      soundFx.playReflect();
      onRecordDecision(
        {
          sceneId: scene.scene_id,
          choiceId: option.id,
          choiceLabel: displayLabel,
          wasRecommended: false,
          timestamp: Date.now(),
        },
        true
      );
    } else {
      soundFx.playPositive();
      const hadSceneMistake = mistakeCheckpointIds.includes(scene.scene_id);
      let adjustedDelta = option.scoreDelta;
      if (hadSceneMistake && option.scoreDelta) {
        if (option.id === 'dec1_b') adjustedDelta = { rights: 9, procedural: 5 };
        if (option.id === 'dec1_c') adjustedDelta = { procedural: 10, rights: 2 };
        if (option.id === 'dec4_b') adjustedDelta = { procedural: 9, rights: 9 };
      }

      if (option.scoreKey && adjustedDelta && option.scoreReason) {
        onAwardScore(option.scoreKey, adjustedDelta, option.scoreReason);
      }
      onRecordDecision(
        {
          sceneId: scene.scene_id,
          choiceId: option.id,
          choiceLabel: displayLabel,
          wasRecommended: true,
          timestamp: Date.now(),
        },
        false
      );
      if (scene.interactiveActivity === 'channel_comparison') {
        onCompleteActivity(scene.scene_id, 'activity_channel_comparison');
      }
    }

    if (option.nextDialogueFollowup && option.nextDialogueFollowup.length > 0) {
      setFollowupLines(option.nextDialogueFollowup);
      setFollowupIdx(0);
    }
  };

  const handleActivityComplete = (
    key: string,
    delta: ScoreDelta,
    reason: { zh: string; en: string },
    meta?: ActivityCompletionMeta
  ) => {
    onAwardScore(key, delta, reason);
    onCompleteActivity(scene.scene_id, key, meta);
  };

  const speakerProfile =
    currentLine && currentLine.speaker !== 'narrator' ? CHARACTERS[currentLine.speaker] : null;
  const secondaryProfile =
    currentLine?.secondaryCharacter ? CHARACTERS[currentLine.secondaryCharacter] : null;

  // Determine left vs right placement so characters keep stable side positions across lines
  const isStaff = (id: string) =>
    ['safety_officer', 'gec_officer', 'housing_counselor', 'committee_member', 'student_counselor', 'other_student'].includes(id);

  let leftChar: { profile: (typeof CHARACTERS)['xiao_yu']; expr: NonNullable<DialogueLine['expression']>; active: boolean } | null = null;
  let rightChar: { profile: (typeof CHARACTERS)['xiao_yu']; expr: NonNullable<DialogueLine['expression']>; active: boolean } | null = null;

  if (speakerProfile && secondaryProfile && currentLine) {
    // Keep Xiao Yu on left when speaking with Xiao Xun; keep students on left and staff/other on right
    const speakerGoesRight =
      isStaff(speakerProfile.id) ||
      (speakerProfile.id === 'xiao_xun' && secondaryProfile.id === 'xiao_yu');

    if (speakerGoesRight) {
      leftChar = {
        profile: secondaryProfile,
        expr: currentLine.secondaryExpression ?? 'default',
        active: false,
      };
      rightChar = {
        profile: speakerProfile,
        expr: currentLine.expression,
        active: true,
      };
    } else {
      leftChar = {
        profile: speakerProfile,
        expr: currentLine.expression,
        active: true,
      };
      rightChar = {
        profile: secondaryProfile,
        expr: currentLine.secondaryExpression ?? 'default',
        active: false,
      };
    }
  } else if (speakerProfile && currentLine) {
    leftChar = {
      profile: speakerProfile,
      expr: currentLine.expression,
      active: true,
    };
  }

  const hasActivity = Boolean(scene.interactiveActivity);
  const hasChoices = Boolean(scene.choices && scene.choices.length > 0);
  const showActivityStep = hasActivity && (!hasChoices || decisionModalStep === 'activity');
  const showDecisionStep = hasChoices && (!hasActivity || decisionModalStep === 'decision');

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 space-y-3">
      {/* Compact Stage & 3D Score HUD */}
      <section className="bg-[#FAF7F0] border border-[#1B263B]/12 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-2">
            <span>{t(scene.stage_title.zh, scene.stage_title.en)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">
              {t(`場景 ${scene.scene_number}`, `Scene ${scene.scene_number}`)}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <h1 className="text-base sm:text-lg font-bold text-[#1B263B] truncate">
              {t(scene.title.zh, scene.title.en)}
            </h1>
            <span className="text-xs text-[#475569] truncate">
              {t(scene.location.zh, scene.location.en)}
            </span>
          </div>
        </div>

        {/* 3D Score Meters */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0 border-t lg:border-t-0 pt-2.5 lg:pt-0 border-[#1B263B]/10">
          <div className="space-y-1 min-w-[90px]">
            <div className="flex items-center justify-between text-[11px] text-[#475569]">
              <span>{t('程序合規', 'Procedural')}</span>
              <span className="font-mono-num font-semibold text-[#23395B]">{scores.procedural}%</span>
            </div>
            <div className="h-1.5 bg-[#1B263B]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#23395B] transition-all duration-300"
                style={{ width: `${scores.procedural}%` }}
              />
            </div>
          </div>

          <div className="space-y-1 min-w-[90px]">
            <div className="flex items-center justify-between text-[11px] text-[#475569]">
              <span>{t('權益保障', 'Rights')}</span>
              <span className="font-mono-num font-semibold text-[#6D597A]">{scores.rights}%</span>
            </div>
            <div className="h-1.5 bg-[#1B263B]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#6D597A] transition-all duration-300"
                style={{ width: `${scores.rights}%` }}
              />
            </div>
          </div>

          <div className="space-y-1 min-w-[90px]">
            <div className="flex items-center justify-between text-[11px] text-[#475569]">
              <span>{t('流程進度', 'Progress')}</span>
              <span className="font-mono-num font-semibold text-[#3A6B5C]">{scores.progress}%</span>
            </div>
            <div className="h-1.5 bg-[#1B263B]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#3A6B5C] transition-all duration-300"
                style={{ width: `${scores.progress}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Scene-Specific Legal / Statutory Banner Notice */}
      {scene.bannerNotice && (
        <div className="bg-[#FEF9EC] border border-[#D97706]/30 rounded-xl px-4 py-2 flex items-start gap-2.5 text-xs text-[#92400E]">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t(scene.bannerNotice.zh, scene.bannerNotice.en)}</p>
        </div>
      )}

      {/* Japanese Visual Novel Stage Frame */}
      <AnimatePresence mode="wait">
        <motion.section
          key={scene.scene_id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl overflow-hidden border border-[#1B263B]/15 bg-[#1B263B] shadow-md"
        >
          {/* 16:9 / Viewport-Fitted Visual Stage */}
          <div
            className={`relative w-full transition-all duration-300 ${
              dualSubtitles
                ? 'h-[310px] sm:h-[500px] lg:h-[min(575px,calc(100vh-205px))] min-h-[440px]'
                : 'h-[310px] sm:h-[470px] lg:h-[min(545px,calc(100vh-205px))] min-h-[420px]'
            }`}
          >
            <SceneBackdrop
              background={scene.background}
              altText={t(scene.location.zh, scene.location.en)}
            />

            {/* Top Ambient Cue & Scene Notes Toggle */}
            <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex flex-wrap items-center justify-between gap-2">
              {scene.ambientAudioLabel ? (
                <div className="bg-[#1B263B]/80 backdrop-blur-sm text-[#FAF7F0] text-xs px-3 py-1.5 rounded-lg flex items-center gap-2">
                  <Volume2 className="w-3.5 h-3.5 opacity-80" />
                  <span>{t(scene.ambientAudioLabel.zh, scene.ambientAudioLabel.en)}</span>
                </div>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-2">
                <div
                  role="group"
                  aria-label={t('字幕模式', 'Subtitle Mode')}
                  className="inline-flex items-center p-0.5 rounded-lg bg-[#1B263B]/85 backdrop-blur-sm border border-[#FAF7F0]/20"
                >
                  {(
                    [
                      { id: 'zh', label: '中文' },
                      { id: 'dual', label: language === 'en' ? 'Dual' : '雙語' },
                      { id: 'en', label: 'EN' },
                    ] as { id: SubtitleMode; label: string }[]
                  ).map((opt) => {
                    const active = subtitleMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeSubtitleMode(opt.id)}
                        aria-pressed={active}
                        className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? opt.id === 'dual'
                              ? 'bg-[#3A6B5C] text-[#FAF7F0]'
                              : 'bg-[#FAF7F0] text-[#1B263B]'
                            : 'text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setShowLog((v) => !v);
                  }}
                  className="bg-[#1B263B]/80 hover:bg-[#1B263B] backdrop-blur-sm text-[#FAF7F0] text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <History className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('場景旁白與紀錄', 'Scene Notes')}</span>
                </button>
              </div>
            </div>

            {/* Optional Scene Narrative Drawer */}
            {showLog && (
              <div className="absolute top-14 right-3.5 left-3.5 sm:left-auto sm:w-96 z-30 bg-[#FAF7F0]/95 backdrop-blur-md border border-[#1B263B]/15 rounded-xl p-4 text-xs sm:text-sm text-[#1B263B] shadow-lg space-y-2">
                <div className="font-semibold text-[#23395B]">{t('場景描述', 'Scene Context')}</div>
                <p className="text-[#334155] leading-relaxed">
                  {t(scene.sceneDescription.zh, scene.sceneDescription.en)}
                </p>
                {dualSubtitles && (
                  <p className="text-xs text-[#64748B] leading-relaxed border-t border-[#1B263B]/10 pt-2">
                    {language === 'zh' ? scene.sceneDescription.en : scene.sceneDescription.zh}
                  </p>
                )}
              </div>
            )}

            {/* Left / Right Japanese Visual Novel Character Staging (Transparent Standing Sprites) */}
            <div
              className={`absolute inset-x-0 bottom-0 flex items-end justify-between px-3 sm:px-10 lg:px-16 pointer-events-none z-10 transition-all duration-300 ${
                dualSubtitles ? 'sm:bottom-[172px] lg:bottom-[182px]' : 'sm:bottom-[138px] lg:bottom-[148px]'
              }`}
            >
              <div className="flex justify-start">
                {leftChar && (
                  <CharacterPortrait
                    key={leftChar.profile.id}
                    characterId={leftChar.profile.id}
                    expression={leftChar.expr}
                    language={language}
                    isActive={leftChar.active}
                    size="lg"
                  />
                )}
              </div>
              <div className="flex justify-end">
                {rightChar && (
                  <CharacterPortrait
                    key={rightChar.profile.id}
                    characterId={rightChar.profile.id}
                    expression={rightChar.expr}
                    language={language}
                    isActive={rightChar.active}
                    size="lg"
                  />
                )}
              </div>
            </div>

            {/* Translucent Visual Novel Dialogue Overlay (Desktop/Tablet) */}
            <div className="hidden sm:block absolute bottom-3.5 left-4 right-4 lg:left-8 lg:right-8 z-20">
              {currentLine && (
                <div className="relative">
                  {/* Floating Speaker Nameplate Tab */}
                  <div className="inline-flex items-baseline gap-2.5 px-4 py-1.5 rounded-t-xl bg-[#23395B]/95 backdrop-blur-md border border-b-0 border-[#FAF7F0]/20 text-[#FAF7F0] shadow-xs">
                    <span className="text-sm sm:text-base font-bold tracking-wide">
                      {speakerProfile
                        ? dualSubtitles
                          ? `${speakerProfile.name.zh} ${speakerProfile.name.en}`
                          : t(speakerProfile.name.zh, speakerProfile.name.en)
                        : dualSubtitles
                          ? '旁白 Narrator'
                          : t('旁白', 'Narrator')}
                    </span>
                    {speakerProfile && (
                      <span className="text-xs text-[#E2E8F0]/80">
                        {dualSubtitles
                          ? `${speakerProfile.role.zh} · ${speakerProfile.role.en}`
                          : t(speakerProfile.role.zh, speakerProfile.role.en)}
                      </span>
                    )}
                  </div>

                  {/* Translucent Deep Navy VN Dialogue Window */}
                  <div className="bg-[#1B263B]/90 backdrop-blur-md border border-[#FAF7F0]/18 rounded-b-xl rounded-tr-xl px-6 py-4 text-[#FAF7F0] shadow-lg space-y-3">
                    {phase === 'MAIN_DIALOGUE' && lineIndex === 0 && (
                      <div className="border-b border-[#FAF7F0]/12 pb-2 space-y-0.5">
                        <p className="text-xs text-[#E2E8F0] italic">
                          {t(scene.sceneDescription.zh, scene.sceneDescription.en)}
                        </p>
                        {dualSubtitles && (
                          <p className="text-[11px] text-[#94A3B8]">
                            {language === 'zh' ? scene.sceneDescription.en : scene.sceneDescription.zh}
                          </p>
                        )}
                      </div>
                    )}

                    <motion.div
                      key={currentLine.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-1.5 min-h-[60px]"
                    >
                      <p className="text-base lg:text-[17px] leading-relaxed whitespace-pre-line tracking-[0.01em] text-[#FAF7F0]">
                        {language === 'zh' ? currentLine.dialogue_zh : currentLine.dialogue_en}
                      </p>
                      {dualSubtitles && (
                        <p className="text-[13px] lg:text-sm leading-relaxed whitespace-pre-line text-[#CBD5E1]/95 border-t border-[#FAF7F0]/10 pt-1.5">
                          {language === 'zh' ? currentLine.dialogue_en : currentLine.dialogue_zh}
                        </p>
                      )}
                    </motion.div>

                    {(phase === 'MAIN_DIALOGUE' ||
                      phase === 'FOLLOWUP_DIALOGUE' ||
                      phase === 'POST_ACTIVITY_DIALOGUE') && (
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={handleSkipDialogue}
                            className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <SkipForward className="w-3.5 h-3.5" />
                            <span>{t('跳過對話', 'Skip Dialogue')}</span>
                          </button>
                          <span className="text-xs font-mono-num text-[#94A3B8]">
                            {phase === 'MAIN_DIALOGUE'
                              ? `${lineIndex + 1} / ${effectiveDialogue.length}`
                              : phase === 'FOLLOWUP_DIALOGUE'
                                ? `${followupIdx + 1} / ${followupLines.length}`
                                : `${postIdx + 1} / ${effectivePostDialogue?.length ?? 0}`}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={handleNextLine}
                          className="px-5 py-2 rounded-lg bg-[#FAF7F0] text-[#1B263B] text-sm font-semibold hover:bg-[#EFEAE0] transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>
                            {phase === 'MAIN_DIALOGUE' && lineIndex + 1 < effectiveDialogue.length
                              ? t('下一句', 'Next')
                              : phase === 'FOLLOWUP_DIALOGUE' && followupIdx + 1 < followupLines.length
                                ? t('下一句', 'Next')
                                : phase === 'POST_ACTIVITY_DIALOGUE' &&
                                    postIdx + 1 < (effectivePostDialogue?.length ?? 0)
                                  ? t('下一句', 'Next')
                                  : t('繼續下一步', 'Continue')}
                          </span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Stacked Dialogue Box (Prevents covering portraits on small screens) */}
          <div className="sm:hidden bg-[#1B263B] border-t border-[#FAF7F0]/15 p-4 text-[#FAF7F0] space-y-3">
            {phase === 'MAIN_DIALOGUE' && lineIndex === 0 && (
              <div className="border-b border-[#FAF7F0]/12 pb-2 space-y-0.5">
                <p className="text-xs text-[#E2E8F0] italic">
                  {t(scene.sceneDescription.zh, scene.sceneDescription.en)}
                </p>
                {dualSubtitles && (
                  <p className="text-[11px] text-[#94A3B8]">
                    {language === 'zh' ? scene.sceneDescription.en : scene.sceneDescription.zh}
                  </p>
                )}
              </div>
            )}
            {currentLine && (
              <div className="space-y-1.5 min-h-[84px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#F6F3EC]">
                    {speakerProfile
                      ? dualSubtitles
                        ? `${speakerProfile.name.zh} ${speakerProfile.name.en}`
                        : t(speakerProfile.name.zh, speakerProfile.name.en)
                      : dualSubtitles
                        ? '旁白 Narrator'
                        : t('旁白', 'Narrator')}
                  </span>
                  <span className="text-xs font-mono-num text-[#94A3B8]">
                    {phase === 'MAIN_DIALOGUE'
                      ? `${lineIndex + 1} / ${effectiveDialogue.length}`
                      : phase === 'FOLLOWUP_DIALOGUE'
                        ? `${followupIdx + 1} / ${followupLines.length}`
                        : `${postIdx + 1} / ${effectivePostDialogue?.length ?? 0}`}
                  </span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  {language === 'zh' ? currentLine.dialogue_zh : currentLine.dialogue_en}
                </p>
                {dualSubtitles && (
                  <p className="text-xs leading-relaxed whitespace-pre-line text-[#CBD5E1]/95 border-t border-[#FAF7F0]/10 pt-1.5">
                    {language === 'zh' ? currentLine.dialogue_en : currentLine.dialogue_zh}
                  </p>
                )}
              </div>
            )}
            {(phase === 'MAIN_DIALOGUE' ||
              phase === 'FOLLOWUP_DIALOGUE' ||
              phase === 'POST_ACTIVITY_DIALOGUE') && (
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#FAF7F0]/12">
                <button
                  type="button"
                  onClick={handleSkipDialogue}
                  className="px-3 py-2 rounded-lg text-xs text-[#CBD5E1] flex items-center gap-1"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>{t('跳過', 'Skip')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextLine}
                  className="px-4 py-2 rounded-lg bg-[#FAF7F0] text-[#1B263B] text-xs font-semibold flex items-center gap-1"
                >
                  <span>{t('下一句', 'Next')}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Reopen Popup Prompt Bar when user minimized popup to inspect the scene */}
          {(phase === 'INTERACTIVE_OR_DECISION' || phase === 'CHECKPOINT') && popupMinimized && (
            <div className="absolute inset-x-0 bottom-5 z-30 flex justify-center px-4">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  setPopupMinimized(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#3A6B5C] hover:bg-[#2F574A] text-[#FAF7F0] text-sm font-semibold shadow-xl border border-[#FAF7F0]/25 flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span>
                  {phase === 'CHECKPOINT'
                    ? t('開啟知識卡視窗', 'Reopen Knowledge Card')
                    : t('開啟互動問題視窗', 'Reopen Prompt Window')}
                </span>
              </button>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      {/* Centered Popup Modal: Interactive Activity & Decision */}
      <AnimatePresence>
        {phase === 'INTERACTIVE_OR_DECISION' && !popupMinimized && (
          <motion.div
            key={`modal-interact-${scene.scene_id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[#1B263B]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-3xl max-h-[88vh] bg-[#FAF7F0] border border-[#1B263B]/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Popup Header */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-[#1B263B]/10 bg-white/80 flex items-center justify-between gap-3 shrink-0">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#64748B] flex items-center gap-2">
                    <span className="font-mono-num">
                      {t(`場景 ${scene.scene_number}`, `Scene ${scene.scene_number}`)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {hasActivity && hasChoices
                        ? decisionModalStep === 'activity'
                          ? t('步驟 1 / 2 · 制度比較', 'Step 1 / 2 · Comparison')
                          : t('步驟 2 / 2 · 情境決策', 'Step 2 / 2 · Decision')
                        : showActivityStep
                          ? t('互動演練', 'Interactive Practice')
                          : t('情境決策', 'Decision')}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-[#1B263B] truncate">
                    {showDecisionStep && scene.decisionTitle
                      ? t(scene.decisionTitle.zh, scene.decisionTitle.en)
                      : t(scene.title.zh, scene.title.en)}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setPopupMinimized(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/6 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t('暫時收合查看場景', 'Peek Scene')}</span>
                </button>
              </div>

              {/* Popup Scrollable Body */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
                {showActivityStep && scene.interactiveActivity && (
                  <InteractiveActivities
                    type={scene.interactiveActivity}
                    language={language}
                    optionShuffleSeed={optionShuffleSeed}
                    hasActivityMistake={mistakeCheckpointIds.includes(`activity_${scene.interactiveActivity}`)}
                    embedded
                    alreadyCompleted={
                      completedActivitySceneIds.includes(scene.scene_id) ||
                      awardedScoreKeys.includes(`activity_${scene.interactiveActivity}`)
                    }
                    onComplete={handleActivityComplete}
                    onRecordActivityMistake={onRecordActivityMistake}
                  />
                )}

                {showDecisionStep && orderedChoices.length > 0 && (
                  <div className="space-y-4">
                    {scene.decisionPrompt && (
                      <div className="space-y-1">
                        <p className="text-sm sm:text-[15px] text-[#1B263B] leading-relaxed font-medium">
                          {t(scene.decisionPrompt.zh, scene.decisionPrompt.en)}
                        </p>
                        {dualSubtitles && (
                          <p className="text-xs text-[#64748B] leading-relaxed">
                            {language === 'zh' ? scene.decisionPrompt.en : scene.decisionPrompt.zh}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {orderedChoices.map((option, idx) => {
                        const isSelected = selectedChoice?.id === option.id;
                        const displayLabel = formatChoiceLabelForSlot(option.label, idx);
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => handleChooseOption(option, idx)}
                            className={`text-left p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                              isSelected
                                ? option.isBlockingError
                                  ? 'bg-[#FEF2F2] border-[#DC2626]/50 ring-2 ring-[#DC2626]/15'
                                  : 'bg-[#ECFDF5] border-[#3A6B5C] ring-2 ring-[#3A6B5C]/15'
                                : 'bg-white border-[#1B263B]/15 hover:border-[#23395B] hover:bg-[#EAF0F6]/40'
                            }`}
                          >
                            <div className="text-xs font-semibold text-[#23395B]">
                              {dualSubtitles
                                ? `${displayLabel.zh} · ${displayLabel.en}`
                                : t(displayLabel.zh, displayLabel.en)}
                            </div>
                            <div className="text-sm text-[#1B263B] leading-relaxed">
                              {t(option.text.zh, option.text.en)}
                            </div>
                            {dualSubtitles && (
                              <div className="text-xs text-[#64748B] leading-relaxed border-t border-[#1B263B]/8 pt-1.5">
                                {language === 'zh' ? option.text.en : option.text.zh}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <div
                        className={`p-4 rounded-xl border space-y-2 ${
                          selectedChoice.isBlockingError
                            ? 'bg-[#FEF2F2] border-[#DC2626]/30 text-[#991B1B]'
                            : 'bg-[#ECFDF5] border-[#3A6B5C]/30 text-[#065F46]'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-sm">
                          {selectedChoice.isBlockingError ? (
                            <AlertTriangle className="w-4 h-4 shrink-0" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          )}
                          <span>
                            {dualSubtitles
                              ? `${selectedChoice.feedbackTitle.zh} — ${selectedChoice.feedbackTitle.en}`
                              : t(selectedChoice.feedbackTitle.zh, selectedChoice.feedbackTitle.en)}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm pl-5 list-disc">
                          {selectedChoice.feedbackPoints.map((pt, i) => (
                            <li key={i} className="space-y-0.5">
                              <div>{t(pt.zh, pt.en)}</div>
                              {dualSubtitles && (
                                <div className="text-xs opacity-80">
                                  {language === 'zh' ? pt.en : pt.zh}
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                        {selectedChoice.isBlockingError ? (
                          <p className="text-xs font-semibold pt-1">
                            {t(
                              '提示：已記錄本次不適當嘗試（程序 -6 · 權益 -6，madeMistake = true），但不會導致遊戲永久失敗。請參考提醒重新選擇合適回應，以完成錯誤修正紀錄。',
                              'Note: Recorded for your learning path (Procedural -6 · Rights -6), never causing permanent failure. Review the feedback and choose an appropriate response to log a correction.'
                            )}
                          </p>
                        ) : (
                          mistakeCheckpointIds.includes(scene.scene_id) && (
                            <p className="text-xs font-semibold pt-1">
                              {t(
                                '已完成本關錯誤修正紀錄（correctedMistakes = true），本次修正依學習回饋調整加分。',
                                'Mistake correction logged (correctedMistakes = true) with learning-adjusted credit.'
                              )}
                            </p>
                          )
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Popup Footer */}
              <div className="px-4 sm:px-6 py-3.5 border-t border-[#1B263B]/10 bg-white/80 flex items-center justify-between gap-3 shrink-0">
                {hasActivity && hasChoices && decisionModalStep === 'activity' ? (
                  <>
                    <span className="text-xs text-[#64748B]">
                      {t('閱覽制度比較後，即可前往下一題決策。', 'Review the comparison, then proceed to the decision.')}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playAdvance();
                        setDecisionModalStep('decision');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t('下一步：情境決策', 'Next: Decision')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <div>
                      {hasActivity && hasChoices && decisionModalStep === 'decision' ? (
                        <button
                          type="button"
                          onClick={() => {
                            soundFx.playClick();
                            setDecisionModalStep('activity');
                          }}
                          className="px-3.5 py-2 rounded-lg text-xs font-medium text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/6 transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                          <span>{t('返回制度比較表', 'Back to Comparison')}</span>
                        </button>
                      ) : (
                        <span className="text-xs text-[#64748B]">
                          {!activityDone
                            ? t('請先完成互動活動並送出確認', 'Please complete and submit the activity first')
                            : !decisionDone || selectedChoice?.isBlockingError
                              ? t('請先選擇合適的情境決策選項', 'Please select an appropriate option to proceed')
                              : t('已完成本關確認，可繼續劇情', 'Completed! Ready to continue')}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!activityDone || !decisionDone || Boolean(selectedChoice?.isBlockingError)}
                      onClick={() => {
                        soundFx.playAdvance();
                        if (
                          selectedChoice?.nextDialogueFollowup &&
                          selectedChoice.nextDialogueFollowup.length > 0 &&
                          !selectedChoice.isBlockingError
                        ) {
                          setFollowupLines(selectedChoice.nextDialogueFollowup);
                          setFollowupIdx(0);
                          setPhase('FOLLOWUP_DIALOGUE');
                        } else {
                          transitionAfterInteraction();
                        }
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#23395B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#1B263B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t('進入下一段劇情', 'Proceed to Next Step')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Popup Modal: Checkpoint Knowledge Card */}
      <AnimatePresence>
        {phase === 'CHECKPOINT' && scene.checkpoint && !popupMinimized && (
          <motion.div
            key={`modal-checkpoint-${scene.scene_id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[#1B263B]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-2xl max-h-[86vh] bg-[#FAF7F0] border border-[#3A6B5C]/35 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="px-5 py-3.5 border-b border-[#1B263B]/10 bg-white/80 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 text-[#3A6B5C] font-bold text-sm sm:text-base min-w-0">
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <span className="truncate">
                    {dualSubtitles
                      ? `${scene.checkpoint.title.zh} / ${scene.checkpoint.title.en}`
                      : t(scene.checkpoint.title.zh, scene.checkpoint.title.en)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setPopupMinimized(true);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#475569] hover:text-[#1B263B] hover:bg-[#1B263B]/6 transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t('查看場景', 'Peek Scene')}</span>
                </button>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
                <div className="space-y-1">
                  <p className="text-sm sm:text-base font-medium text-[#1B263B] leading-relaxed">
                    {t(scene.checkpoint.summary.zh, scene.checkpoint.summary.en)}
                  </p>
                  {dualSubtitles && (
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {language === 'zh' ? scene.checkpoint.summary.en : scene.checkpoint.summary.zh}
                    </p>
                  )}
                </div>

                <ul className="space-y-2.5 text-sm text-[#334155]">
                  {scene.checkpoint.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#3A6B5C] shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div>{t(kp.zh, kp.en)}</div>
                        {dualSubtitles && (
                          <div className="text-xs text-[#64748B]">
                            {language === 'zh' ? kp.en : kp.zh}
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                {scene.checkpoint.legalReminder && (
                  <p className="text-xs text-[#64748B] bg-white p-3 rounded-lg border border-[#1B263B]/10">
                    {t(scene.checkpoint.legalReminder.zh, scene.checkpoint.legalReminder.en)}
                  </p>
                )}
              </div>

              {/* Footer */}
              <div className="px-5 py-3.5 border-t border-[#1B263B]/10 bg-white/80 flex items-center justify-between gap-3 shrink-0">
                <span className="text-xs font-mono-num text-[#64748B]">
                  {t('已收錄至知識卡庫', 'Saved to Knowledge Cards')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playPositive();
                    onAdvanceScene(scene.next_scene);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#3A6B5C] text-white text-sm font-semibold hover:bg-[#2F574A] transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {scene.next_scene === null
                      ? t('前往完整結算報告', 'View Final Report')
                      : t('前往下一個校園場景', 'Continue to Next Campus Scene')}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
