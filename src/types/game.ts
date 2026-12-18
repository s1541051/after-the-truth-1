export type Language = 'zh' | 'en';

export type SubtitleMode = 'dual' | 'zh' | 'en';

export type CharacterId =
  | 'xiao_yu'
  | 'xiao_xun'
  | 'safety_officer'
  | 'gec_officer'
  | 'housing_counselor'
  | 'committee_member'
  | 'student_counselor'
  | 'other_student'
  | 'narrator';

export type Expression =
  | 'default'
  | 'happy'
  | 'sad'
  | 'serious'
  | 'thinking'
  | 'supportive'
  | 'sympathetic'
  | 'worried'
  | 'angry'
  | 'surprised'
  | 'confused';

export type BackgroundId =
  | 'dormitory_room'
  | 'campus_safety'
  | 'gec_office'
  | 'consultation_room'
  | 'student_affairs'
  | 'housing_office'
  | 'interview_room'
  | 'counseling_center';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface CharacterProfile {
  id: Exclude<CharacterId, 'narrator'>;
  number: string;
  name: BilingualText;
  age: BilingualText;
  identity: BilingualText;
  role: BilingualText;
  appearance: BilingualText;
  personality: BilingualText;
  innerConflict: BilingualText;
  growthArc: BilingualText;
  speakingStyle: BilingualText;
  accentColor: string;
  surfaceTint: string;
  availableExpressions: Expression[];
}

export interface DialogueLine {
  id: string;
  speaker: CharacterId;
  expression: Expression;
  secondaryCharacter?: Exclude<CharacterId, 'narrator'>;
  secondaryExpression?: Expression;
  dialogue_zh: string;
  dialogue_en: string;
  ambientCue?: BilingualText;
}

export interface ScoreDelta {
  procedural?: number;
  rights?: number;
  progress?: number;
}

export interface ChoiceOption {
  id: string;
  label: BilingualText;
  text: BilingualText;
  isRecommended: boolean;
  isBlockingError?: boolean; // true if player should reflect & retry (never permanent fail)
  feedbackTitle: BilingualText;
  feedbackPoints: BilingualText[];
  scoreKey?: string;
  scoreDelta?: ScoreDelta;
  scoreReason?: BilingualText;
  nextDialogueFollowup?: DialogueLine[];
}

export type InteractiveActivityType =
  | 'safety_form'
  | 'channel_comparison'
  | 'evidence_lab'
  | 'protective_measures'
  | 'counseling_reflection';

export interface CheckpointCard {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  keyPoints: BilingualText[];
  legalReminder?: BilingualText;
}

export interface SceneData {
  stage_id: 'stage_1' | 'stage_2' | 'stage_3' | 'stage_4';
  stage_title: BilingualText;
  scene_id: string;
  scene_number: string;
  title: BilingualText;
  location: BilingualText;
  mapLocationId: BackgroundId;
  background: BackgroundId;
  ambientAudioLabel?: BilingualText;
  bannerNotice?: BilingualText;
  characters: Exclude<CharacterId, 'narrator'>[];
  sceneDescription: BilingualText;
  dialogue: DialogueLine[];
  decisionTitle?: BilingualText;
  decisionPrompt?: BilingualText;
  choices?: ChoiceOption[];
  interactiveActivity?: InteractiveActivityType;
  postActivityDialogue?: DialogueLine[];
  checkpoint?: CheckpointCard;
  sceneCompletionScoreKey?: string;
  sceneCompletionProgress?: number;
  sceneCompletionReason?: BilingualText;
  next_scene: string | null;
}

export interface CampusLocation {
  id: BackgroundId;
  name: BilingualText;
  unitTag: BilingualText;
  purpose: BilingualText;
  duties: BilingualText[];
  relatedSceneIds: string[];
  mapCoords: { x: number; y: number };
  locationNote: BilingualText;
}

export interface TimelineNode {
  id: string;
  order: number;
  title: BilingualText;
  purpose: BilingualText;
  roles: BilingualText;
  playerTasks: BilingualText;
  rights: BilingualText;
  notes: BilingualText;
  relatedSceneId: string;
}

export interface StatutoryDeadline {
  id: string;
  period: BilingualText;
  title: BilingualText;
  appliesTo: BilingualText;
  clarification: BilingualText;
}

export interface GlossaryEntry {
  zh: string;
  en: string;
  explanation: BilingualText;
}

export interface ScoreBreakdownItem {
  id: string;
  dimension: 'procedural' | 'rights' | 'progress';
  points: number;
  reason: BilingualText;
}

export interface PlayerDecisionRecord {
  sceneId: string;
  choiceId: string;
  choiceLabel: BilingualText;
  wasRecommended: boolean;
  timestamp: number;
}

export interface PlayerTrackRecord {
  proceduralScore: number;
  rightsScore: number;
  progressScore: number;
  madeMistake: boolean;
  correctedMistakes: boolean;
  correctedMistakeCount: number;
  listeningSupport: boolean;
  objectiveReporting: boolean;
  evidenceLearning: boolean;
  appropriateCompanionship: boolean;
  emotionalSupport: boolean;
  gecUnderstood: boolean;
  protectiveUnderstood: boolean;
  gecChannelChoice: 'dec2_a' | 'dec2_b' | null;
  protectiveMeasuresSelected: string[];
}

export interface EndingData {
  id: 'A' | 'B' | 'C' | 'D';
  codeName: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  storyParagraphs: BilingualText[];
  takeaway: BilingualText;
  qualificationCriteria: BilingualText;
  illustrationAlt: BilingualText;
  colorScheme: string;
}

export interface SoundSettings {
  enabled: boolean;
  volume: number;
}

export type AppView = 'TITLE' | 'PLAYING' | 'ENDING';
