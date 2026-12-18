import { EndingData, PlayerTrackRecord, ScoreBreakdownItem } from '../types/game';
import { ENDINGS } from '../data/glossary_bilingual';

export interface ScoreTotals {
  procedural: number;
  rights: number;
  progress: number;
}

export function calculateScoreTotals(breakdown: ScoreBreakdownItem[]): ScoreTotals {
  let procedural = 0;
  let rights = 0;
  let progress = 0;

  for (const item of breakdown) {
    if (item.dimension === 'procedural') procedural += item.points;
    if (item.dimension === 'rights') rights += item.points;
    if (item.dimension === 'progress') progress += item.points;
  }

  return {
    procedural: Math.max(0, Math.min(100, procedural)),
    rights: Math.max(0, Math.min(100, rights)),
    progress: Math.max(0, Math.min(100, progress)),
  };
}

export function determineEnding(track: PlayerTrackRecord): EndingData {
  const {
    proceduralScore,
    rightsScore,
    progressScore,
    madeMistake,
    correctedMistakes,
    correctedMistakeCount,
    listeningSupport,
    objectiveReporting,
    evidenceLearning,
    appropriateCompanionship,
    emotionalSupport,
    gecUnderstood,
    protectiveUnderstood,
  } = track;

  // Ending A: Mature Supportive Companion (All 8 criteria required, takes top priority)
  const qualifiesA =
    proceduralScore >= 80 &&
    rightsScore >= 80 &&
    progressScore >= 60 &&
    listeningSupport &&
    objectiveReporting &&
    evidenceLearning &&
    appropriateCompanionship &&
    emotionalSupport;

  if (qualifiesA) {
    return ENDINGS.A;
  }

  // Ending B: Understanding the Process
  const qualifiesB =
    proceduralScore >= 80 &&
    progressScore >= 80 &&
    objectiveReporting &&
    evidenceLearning &&
    gecUnderstood &&
    protectiveUnderstood;

  // Ending C: Support and Understanding
  const qualifiesC =
    rightsScore >= 80 &&
    listeningSupport &&
    appropriateCompanionship &&
    emotionalSupport;

  if (qualifiesB && qualifiesC) {
    // Choose the more fitting specialist ending based on score focus
    return proceduralScore > rightsScore ? ENDINGS.B : ENDINGS.C;
  }

  if (qualifiesB) {
    return ENDINGS.B;
  }

  if (qualifiesC) {
    return ENDINGS.C;
  }

  // Ending D: Continuing to Learn (requires genuine mistakes + at least 2 corrected actions, and not A/B/C)
  const qualifiesD =
    madeMistake &&
    correctedMistakes &&
    correctedMistakeCount >= 2;

  if (qualifiesD) {
    return ENDINGS.D;
  }

  // Fallback for incomplete/rushed sessions without >=2 corrected mistakes:
  // Never trigger Continuing to Learn (D) unless madeMistake & correctedMistakes & >=2 corrections.
  const empathyPoints =
    rightsScore +
    (listeningSupport ? 15 : 0) +
    (appropriateCompanionship ? 15 : 0) +
    (emotionalSupport ? 15 : 0);
  const processPoints =
    proceduralScore +
    (objectiveReporting ? 15 : 0) +
    (evidenceLearning ? 15 : 0) +
    (gecUnderstood ? 10 : 0);

  return processPoints > empathyPoints ? ENDINGS.B : ENDINGS.C;
}
