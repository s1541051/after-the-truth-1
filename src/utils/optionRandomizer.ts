import { BilingualText, ChoiceOption } from '../types/game';

/**
 * Deterministic 32-bit PRNG (Mulberry32) seeded per playthrough so option orders
 * stay consistent if a player pauses/resumes mid-scene while varying freshly on every new game.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Balanced slot permutations for the 3 single-correct binary decisions
 * (scene_1_1, scene_1_2 safety_form, scene_3_2).
 * Every pattern guarantees both Slot A (0) and Slot B (1) contain correct answers
 * and avoids predictable all-A or all-B streaks.
 */
const BALANCED_BINARY_PATTERNS: ReadonlyArray<readonly [0 | 1, 0 | 1, 0 | 1]> = [
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 0],
  [1, 0, 1],
  [1, 1, 0],
  [0, 1, 1],
];

export interface BalancedBinarySlots {
  scene_1_1: 0 | 1;
  scene_1_2: 0 | 1;
  scene_3_2: 0 | 1;
}

export function getBalancedBinarySlots(seed: number): BalancedBinarySlots {
  const rng = mulberry32(seed ^ 0x9e3779b9);
  const idx = Math.floor(rng() * BALANCED_BINARY_PATTERNS.length);
  const [s11, s12, s32] = BALANCED_BINARY_PATTERNS[idx];
  return {
    scene_1_1: s11,
    scene_1_2: s12,
    scene_3_2: s32,
  };
}

export function shuffleWithSeed<T>(items: readonly T[], seed: number, salt = 0): T[] {
  const copy = [...items];
  const rng = mulberry32(seed ^ salt);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function orderSceneChoices(
  sceneId: string,
  choices: readonly ChoiceOption[],
  seed: number
): ChoiceOption[] {
  if (choices.length <= 1) return [...choices];

  if (choices.length === 2) {
    const slots = getBalancedBinarySlots(seed);
    if (sceneId === 'scene_1_1' || sceneId === 'scene_3_2') {
      const targetSlot = sceneId === 'scene_1_1' ? slots.scene_1_1 : slots.scene_3_2;
      const correctOpt = choices.find((c) => !c.isBlockingError);
      const wrongOpt = choices.find((c) => c.isBlockingError);
      if (correctOpt && wrongOpt) {
        return targetSlot === 0 ? [correctOpt, wrongOpt] : [wrongOpt, correctOpt];
      }
    }
    return shuffleWithSeed(choices, seed, 0x517cc1b7);
  }

  return shuffleWithSeed(choices, seed, 0x2b992dd1);
}

/**
 * Updates display prefix ("選項 A" / "Option A") to match the randomized slot index
 * while preserving the semantic subtitle and underlying option ID/scoring.
 */
export function formatChoiceLabelForSlot(
  originalLabel: BilingualText,
  slotIndex: number
): BilingualText {
  const letter = String.fromCharCode(65 + slotIndex);
  return {
    zh: originalLabel.zh.replace(/^選項\s*[A-Z]/, `選項 ${letter}`),
    en: originalLabel.en.replace(/^Option\s*[A-Z]/, `Option ${letter}`),
  };
}
