import { useState, useEffect, useMemo } from 'react';
import scenarioScriptRaw from './data/scenario_script_bilingual.json';
import {
  AppView,
  CheckpointCard,
  Language,
  PlayerDecisionRecord,
  PlayerTrackRecord,
  SceneData,
  ScoreBreakdownItem,
  ScoreDelta,
  SoundSettings,
  SubtitleMode,
} from './types/game';
import { TopBar } from './components/TopBar';
import { TitleScreen } from './components/TitleScreen';
import { VisualNovelStage } from './components/VisualNovelStage';
import { EndingDashboard } from './components/EndingDashboard';
import { CampusMapModal } from './components/CampusMapModal';
import { TimelineModal } from './components/TimelineModal';
import { KnowledgeModal } from './components/KnowledgeModal';
import { CharacterModal } from './components/CharacterModal';
import { ActivityCompletionMeta } from './components/InteractiveActivities';
import { calculateScoreTotals, determineEnding } from './utils/scoreEngine';
import { soundFx } from './utils/soundFx';

const SCENES = scenarioScriptRaw as SceneData[];
const STORAGE_KEY = 'after_the_truth_save_v2';

interface SavedProgress {
  view: AppView;
  currentSceneId: string;
  completedSceneIds: string[];
  completedActivitySceneIds: string[];
  resolvedDecisionSceneIds: string[];
  awardedScoreKeys: string[];
  scoreBreakdown: ScoreBreakdownItem[];
  decisions: PlayerDecisionRecord[];
  unlockedCheckpointIds: string[];
  hadInitialErrorRetry: boolean;
  activityMistakeKeys: string[];
  mistakeCheckpointIds: string[];
  correctedCheckpointIds: string[];
  madeMistake: boolean;
  correctedMistakes: boolean;
  listeningSupport: boolean;
  objectiveReporting: boolean;
  evidenceLearning: boolean;
  appropriateCompanionship: boolean;
  emotionalSupport: boolean;
  gecUnderstood: boolean;
  protectiveUnderstood: boolean;
  gecChannelChoice: 'dec2_a' | 'dec2_b' | null;
  protectiveMeasuresSelected: string[];
  optionShuffleSeed: number;
}

const createOptionShuffleSeed = (): number =>
  Math.floor(Math.random() * 1_000_000_000) + 1;

const DEFAULT_PROGRESS: SavedProgress = {
  view: 'TITLE',
  currentSceneId: 'scene_1_1',
  completedSceneIds: [],
  completedActivitySceneIds: [],
  resolvedDecisionSceneIds: [],
  awardedScoreKeys: [],
  scoreBreakdown: [],
  decisions: [],
  unlockedCheckpointIds: [],
  hadInitialErrorRetry: false,
  activityMistakeKeys: [],
  mistakeCheckpointIds: [],
  correctedCheckpointIds: [],
  madeMistake: false,
  correctedMistakes: false,
  listeningSupport: false,
  objectiveReporting: false,
  evidenceLearning: false,
  appropriateCompanionship: false,
  emotionalSupport: false,
  gecUnderstood: false,
  protectiveUnderstood: false,
  gecChannelChoice: null,
  protectiveMeasuresSelected: [],
  optionShuffleSeed: createOptionShuffleSeed(),
};

export default function App() {
  const [subtitleMode, setSubtitleMode] = useState<SubtitleMode>('dual');
  const language: Language = subtitleMode === 'en' ? 'en' : 'zh';
  const dualSubtitles = subtitleMode === 'dual';
  const [soundSettings, setSoundSettings] = useState<SoundSettings>({
    enabled: true,
    volume: 0.45,
  });

  const [progress, setProgress] = useState<SavedProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedProgress>;
        if (parsed && parsed.currentSceneId) {
          return {
            ...DEFAULT_PROGRESS,
            ...parsed,
            optionShuffleSeed:
              typeof parsed.optionShuffleSeed === 'number' && parsed.optionShuffleSeed > 0
                ? parsed.optionShuffleSeed
                : createOptionShuffleSeed(),
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return {
      ...DEFAULT_PROGRESS,
      optionShuffleSeed: createOptionShuffleSeed(),
    };
  });

  const [openModal, setOpenModal] = useState<
    null | 'map' | 'timeline' | 'knowledge' | 'characters'
  >(null);

  useEffect(() => {
    soundFx.setSettings(soundSettings);
  }, [soundSettings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const allCheckpoints = useMemo<CheckpointCard[]>(
    () => SCENES.map((s) => s.checkpoint).filter((c): c is CheckpointCard => Boolean(c)),
    []
  );

  const unlockedCheckpoints = useMemo(
    () => allCheckpoints.filter((c) => progress.unlockedCheckpointIds.includes(c.id)),
    [allCheckpoints, progress.unlockedCheckpointIds]
  );

  const scores = useMemo(
    () => calculateScoreTotals(progress.scoreBreakdown),
    [progress.scoreBreakdown]
  );

  const playerTrack = useMemo<PlayerTrackRecord>(
    () => ({
      proceduralScore: scores.procedural,
      rightsScore: scores.rights,
      progressScore: scores.progress,
      madeMistake: progress.madeMistake,
      correctedMistakes: progress.correctedMistakes,
      correctedMistakeCount: progress.correctedCheckpointIds.length,
      listeningSupport: progress.listeningSupport,
      objectiveReporting: progress.objectiveReporting,
      evidenceLearning: progress.evidenceLearning,
      appropriateCompanionship: progress.appropriateCompanionship,
      emotionalSupport: progress.emotionalSupport,
      gecUnderstood: progress.gecUnderstood,
      protectiveUnderstood: progress.protectiveUnderstood,
      gecChannelChoice: progress.gecChannelChoice,
      protectiveMeasuresSelected: progress.protectiveMeasuresSelected,
    }),
    [scores, progress]
  );

  const currentScene = useMemo(
    () => SCENES.find((s) => s.scene_id === progress.currentSceneId) ?? SCENES[0],
    [progress.currentSceneId]
  );

  const ending = useMemo(() => determineEnding(playerTrack), [playerTrack]);

  const handleAwardScore = (
    key: string,
    delta: ScoreDelta,
    reason: { zh: string; en: string }
  ) => {
    setProgress((prev) => {
      if (prev.awardedScoreKeys.includes(key)) return prev;

      const newItems: ScoreBreakdownItem[] = [];
      if (delta.procedural) {
        newItems.push({
          id: `${key}_proc`,
          dimension: 'procedural',
          points: delta.procedural,
          reason,
        });
      }
      if (delta.rights) {
        newItems.push({
          id: `${key}_rights`,
          dimension: 'rights',
          points: delta.rights,
          reason,
        });
      }
      if (delta.progress) {
        newItems.push({
          id: `${key}_prog`,
          dimension: 'progress',
          points: delta.progress,
          reason,
        });
      }

      return {
        ...prev,
        awardedScoreKeys: [...prev.awardedScoreKeys, key],
        scoreBreakdown: [...prev.scoreBreakdown, ...newItems],
      };
    });
  };

  const handleRecordDecision = (record: PlayerDecisionRecord, hadErrorAttempt: boolean) => {
    setProgress((prev) => {
      const decisions = [...prev.decisions, record];

      if (hadErrorAttempt) {
        const mistakeKey = `mistake_${record.sceneId}`;
        const mistakeCheckpointIds = prev.mistakeCheckpointIds.includes(record.sceneId)
          ? prev.mistakeCheckpointIds
          : [...prev.mistakeCheckpointIds, record.sceneId];

        let awardedScoreKeys = prev.awardedScoreKeys;
        let scoreBreakdown = prev.scoreBreakdown;
        if (!awardedScoreKeys.includes(mistakeKey)) {
          const reason = {
            zh: '初次決策出現不適當傾向，已顯示反思提醒並記錄於學習歷程。',
            en: 'Initial choice carried an unhelpful approach; reflection feedback shown and recorded.',
          };
          awardedScoreKeys = [...awardedScoreKeys, mistakeKey];
          scoreBreakdown = [
            ...scoreBreakdown,
            { id: `${mistakeKey}_proc`, dimension: 'procedural', points: -6, reason },
            { id: `${mistakeKey}_rights`, dimension: 'rights', points: -6, reason },
          ];
        }

        return {
          ...prev,
          decisions,
          hadInitialErrorRetry: true,
          madeMistake: true,
          mistakeCheckpointIds,
          awardedScoreKeys,
          scoreBreakdown,
        };
      }

      const isFixForScene =
        prev.mistakeCheckpointIds.includes(record.sceneId) &&
        !prev.correctedCheckpointIds.includes(record.sceneId);
      const correctedCheckpointIds = isFixForScene
        ? [...prev.correctedCheckpointIds, record.sceneId]
        : prev.correctedCheckpointIds;

      const resolvedDecisionSceneIds = !prev.resolvedDecisionSceneIds.includes(record.sceneId)
        ? [...prev.resolvedDecisionSceneIds, record.sceneId]
        : prev.resolvedDecisionSceneIds;

      let listeningSupport = prev.listeningSupport;
      if (record.choiceId === 'dec1_b') listeningSupport = true;
      if (record.choiceId === 'dec1_c') listeningSupport = false;

      let gecUnderstood = prev.gecUnderstood;
      let gecChannelChoice = prev.gecChannelChoice;
      if (record.choiceId === 'dec2_a' || record.choiceId === 'dec2_b') {
        gecUnderstood = true;
        gecChannelChoice = record.choiceId;
      }

      let appropriateCompanionship = prev.appropriateCompanionship;
      if (record.choiceId === 'dec4_b') appropriateCompanionship = true;

      return {
        ...prev,
        decisions,
        resolvedDecisionSceneIds,
        correctedCheckpointIds,
        correctedMistakes: correctedCheckpointIds.length > 0,
        listeningSupport,
        gecUnderstood,
        gecChannelChoice,
        appropriateCompanionship,
      };
    });
  };

  const handleRecordActivityMistake = (activityKey: string) => {
    setProgress((prev) => {
      const mistakeKey = `mistake_${activityKey}`;
      const mistakeCheckpointIds = prev.mistakeCheckpointIds.includes(activityKey)
        ? prev.mistakeCheckpointIds
        : [...prev.mistakeCheckpointIds, activityKey];

      let awardedScoreKeys = prev.awardedScoreKeys;
      let scoreBreakdown = prev.scoreBreakdown;
      if (!awardedScoreKeys.includes(mistakeKey)) {
        const reason = {
          zh: '演練初次嘗試包含疏漏，經系統提醒後開放修正並記錄於學習歷程。',
          en: 'Initial practice attempt had an error; guided reflection shown and logged.',
        };
        awardedScoreKeys = [...awardedScoreKeys, mistakeKey];
        scoreBreakdown = [
          ...scoreBreakdown,
          { id: `${mistakeKey}_proc`, dimension: 'procedural', points: -6, reason },
          { id: `${mistakeKey}_rights`, dimension: 'rights', points: -6, reason },
        ];
      }

      return {
        ...prev,
        hadInitialErrorRetry: true,
        madeMistake: true,
        mistakeCheckpointIds,
        awardedScoreKeys,
        scoreBreakdown,
        activityMistakeKeys: prev.activityMistakeKeys.includes(activityKey)
          ? prev.activityMistakeKeys
          : [...prev.activityMistakeKeys, activityKey],
      };
    });
  };

  const handleCompleteActivity = (
    sceneId: string,
    activityKey?: string,
    meta?: ActivityCompletionMeta
  ) => {
    setProgress((prev) => {
      const completedActivitySceneIds = prev.completedActivitySceneIds.includes(sceneId)
        ? prev.completedActivitySceneIds
        : [...prev.completedActivitySceneIds, sceneId];

      let correctedCheckpointIds = prev.correctedCheckpointIds;
      let objectiveReporting = prev.objectiveReporting;
      let evidenceLearning = prev.evidenceLearning;
      let protectiveUnderstood = prev.protectiveUnderstood;
      let protectiveMeasuresSelected = prev.protectiveMeasuresSelected;
      let emotionalSupport = prev.emotionalSupport;

      if (activityKey === 'activity_safety_form') {
        if (meta?.branch === 'empathy_pause') {
          objectiveReporting = false;
        } else {
          objectiveReporting = true;
          if (
            prev.mistakeCheckpointIds.includes('activity_safety_form') &&
            !correctedCheckpointIds.includes('activity_safety_form')
          ) {
            correctedCheckpointIds = [...correctedCheckpointIds, 'activity_safety_form'];
          }
        }
      }

      if (activityKey === 'activity_evidence_lab') {
        if (meta?.branch === 'empathy_pause') {
          evidenceLearning = false;
        } else {
          evidenceLearning = true;
          if (
            prev.mistakeCheckpointIds.includes('activity_evidence_lab') &&
            !correctedCheckpointIds.includes('activity_evidence_lab')
          ) {
            correctedCheckpointIds = [...correctedCheckpointIds, 'activity_evidence_lab'];
          }
        }
      }

      if (activityKey === 'activity_protective_measures') {
        protectiveUnderstood = true;
        protectiveMeasuresSelected = meta?.selectedMeasures ?? prev.protectiveMeasuresSelected;
      }

      if (activityKey === 'activity_counseling') {
        emotionalSupport = meta?.branch !== 'procedure_only';
      }

      return {
        ...prev,
        completedActivitySceneIds,
        correctedCheckpointIds,
        correctedMistakes: correctedCheckpointIds.length > 0,
        objectiveReporting,
        evidenceLearning,
        protectiveUnderstood,
        protectiveMeasuresSelected,
        emotionalSupport,
      };
    });
  };

  const handleUnlockCheckpoint = (checkpointId: string) => {
    setProgress((prev) => ({
      ...prev,
      unlockedCheckpointIds: prev.unlockedCheckpointIds.includes(checkpointId)
        ? prev.unlockedCheckpointIds
        : [...prev.unlockedCheckpointIds, checkpointId],
    }));
  };

  const handleAdvanceScene = (nextSceneId: string | null) => {
    setProgress((prev) => {
      const activeScene = SCENES.find((s) => s.scene_id === prev.currentSceneId) ?? SCENES[0];
      const completedSceneIds = prev.completedSceneIds.includes(activeScene.scene_id)
        ? prev.completedSceneIds
        : [...prev.completedSceneIds, activeScene.scene_id];

      let awardedScoreKeys = prev.awardedScoreKeys;
      let scoreBreakdown = prev.scoreBreakdown;

      if (
        activeScene.sceneCompletionScoreKey &&
        activeScene.sceneCompletionProgress &&
        activeScene.sceneCompletionReason &&
        !awardedScoreKeys.includes(activeScene.sceneCompletionScoreKey)
      ) {
        awardedScoreKeys = [...awardedScoreKeys, activeScene.sceneCompletionScoreKey];
        scoreBreakdown = [
          ...scoreBreakdown,
          {
            id: `${activeScene.sceneCompletionScoreKey}_prog`,
            dimension: 'progress',
            points: activeScene.sceneCompletionProgress,
            reason: activeScene.sceneCompletionReason,
          },
        ];
      }

      if (!nextSceneId) {
        return {
          ...prev,
          view: 'ENDING',
          completedSceneIds,
          awardedScoreKeys,
          scoreBreakdown,
        };
      }

      return {
        ...prev,
        view: 'PLAYING',
        currentSceneId: nextSceneId,
        completedSceneIds,
        awardedScoreKeys,
        scoreBreakdown,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewGame = () => {
    setProgress({
      ...DEFAULT_PROGRESS,
      view: 'PLAYING',
      currentSceneId: 'scene_1_1',
      optionShuffleSeed: createOptionShuffleSeed(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeGame = () => {
    setProgress((prev) => ({
      ...prev,
      view: prev.completedSceneIds.includes('scene_4_2') ? 'ENDING' : 'PLAYING',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSceneFromMap = (sceneId: string) => {
    setProgress((prev) => ({
      ...prev,
      view: 'PLAYING',
      currentSceneId: sceneId,
    }));
  };

  const hasSavedProgress =
    progress.completedSceneIds.length > 0 ||
    progress.decisions.length > 0 ||
    progress.currentSceneId !== 'scene_1_1';

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#1B263B] flex flex-col">
      <TopBar
        language={language}
        subtitleMode={subtitleMode}
        onChangeSubtitleMode={(mode) => {
          soundFx.playClick();
          setSubtitleMode(mode);
        }}
        soundEnabled={soundSettings.enabled}
        onToggleSound={() => {
          const next = { ...soundSettings, enabled: !soundSettings.enabled };
          setSoundSettings(next);
          soundFx.setSettings(next);
        }}
        onOpenMap={() => {
          soundFx.playClick();
          setOpenModal('map');
        }}
        onOpenTimeline={() => {
          soundFx.playClick();
          setOpenModal('timeline');
        }}
        onOpenKnowledge={() => {
          soundFx.playClick();
          setOpenModal('knowledge');
        }}
        onOpenCharacters={() => {
          soundFx.playClick();
          setOpenModal('characters');
        }}
        onReturnTitle={() => {
          soundFx.playClick();
          setProgress((prev) => ({ ...prev, view: 'TITLE' }));
        }}
        onRestart={handleStartNewGame}
        showGameActions={progress.view !== 'TITLE'}
      />

      <div className="flex-1">
        {progress.view === 'TITLE' && (
          <TitleScreen
            language={language}
            hasSavedProgress={hasSavedProgress}
            onStartNewGame={handleStartNewGame}
            onResumeGame={handleResumeGame}
            onOpenCharacters={() => setOpenModal('characters')}
            onOpenMap={() => setOpenModal('map')}
            onOpenTimeline={() => setOpenModal('timeline')}
            soundSettings={soundSettings}
            onChangeSoundSettings={setSoundSettings}
          />
        )}

        {progress.view === 'PLAYING' && (
          <VisualNovelStage
            scene={currentScene}
            language={language}
            dualSubtitles={dualSubtitles}
            subtitleMode={subtitleMode}
            onChangeSubtitleMode={(mode) => {
              soundFx.playClick();
              setSubtitleMode(mode);
            }}
            optionShuffleSeed={progress.optionShuffleSeed}
            scores={scores}
            playerTrack={playerTrack}
            mistakeCheckpointIds={progress.mistakeCheckpointIds}
            awardedScoreKeys={progress.awardedScoreKeys}
            completedActivitySceneIds={progress.completedActivitySceneIds}
            resolvedDecisionSceneIds={progress.resolvedDecisionSceneIds}
            onAwardScore={handleAwardScore}
            onRecordDecision={handleRecordDecision}
            onRecordActivityMistake={handleRecordActivityMistake}
            onUnlockCheckpoint={handleUnlockCheckpoint}
            onCompleteActivity={handleCompleteActivity}
            onAdvanceScene={handleAdvanceScene}
          />
        )}

        {progress.view === 'ENDING' && (
          <EndingDashboard
            language={language}
            ending={ending}
            scores={scores}
            playerTrack={playerTrack}
            scoreBreakdown={progress.scoreBreakdown}
            scenes={SCENES}
            completedSceneIds={progress.completedSceneIds}
            decisions={progress.decisions}
            unlockedCheckpoints={unlockedCheckpoints}
            onOpenTimeline={() => setOpenModal('timeline')}
            onOpenMap={() => setOpenModal('map')}
            onOpenKnowledge={() => setOpenModal('knowledge')}
            onRestart={handleStartNewGame}
          />
        )}
      </div>

      {/* Modals */}
      <CampusMapModal
        isOpen={openModal === 'map'}
        onClose={() => setOpenModal(null)}
        language={language}
        currentLocationId={progress.view === 'PLAYING' ? currentScene.mapLocationId : undefined}
        completedSceneIds={progress.completedSceneIds}
        onNavigateScene={handleNavigateSceneFromMap}
      />
      <TimelineModal
        isOpen={openModal === 'timeline'}
        onClose={() => setOpenModal(null)}
        language={language}
        completedSceneIds={progress.completedSceneIds}
        currentSceneId={progress.view === 'PLAYING' ? currentScene.scene_id : undefined}
      />
      <KnowledgeModal
        isOpen={openModal === 'knowledge'}
        onClose={() => setOpenModal(null)}
        language={language}
        allCheckpoints={allCheckpoints}
        unlockedCheckpointIds={progress.unlockedCheckpointIds}
      />
      <CharacterModal
        isOpen={openModal === 'characters'}
        onClose={() => setOpenModal(null)}
        language={language}
      />
    </div>
  );
}
