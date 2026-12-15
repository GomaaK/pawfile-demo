export type Owner = {
  slug: string;
  name: string;
  avatar: string;
  bio: string;
  memberSince: string;
  location: string;
  assessment: { score: number; total: number; label: string };
  journey: { date: string; title: string; description: string }[];
  dogSlugs: string[];
};

export type Dog = {
  slug: string;
  name: string;
  emoji: string;
  breed: string;
  age?: string;
  ownerSlug?: string;
  personality: string[];
  hero: string;
  trainer?: string;
  sessions?: TrainingSession[];
  commands?: Command[];
  issues?: BehaviorIssue[];
  routine?: RoutineItem[];
  beforeAfter?: { area: string; before: string; after: string }[];
  report?: ReportSection[];
  gallery?: { tab: string; emoji: string; caption: string }[];
  trainerNote?: string;
  /** Real, trainer-built profile (not a mock). */
  real?: boolean;
  photo?: string;
  about?: string;
  skills?: Skill[];
  media?: MediaItem[];
  guides?: { slug: string; title: string; body: string }[];
};

export type SkillStatus = "Learning" | "Practising" | "Solid";

export type Skill = {
  slug: string;
  name: string;
  status: SkillStatus;
  summary: string;
  dos: string[];
  donts: string[];
  homework: string[];
};

export type MediaItem = {
  key: string;
  ext: string;
  title: string;
  kind: "video" | "audio";
  secs: number;
  skill: string | null;
  points: string[];
};

export type TrainingSession = {
  date: string;
  title: string;
  focus: string;
  notes: string;
};

export type Command = {
  name: string;
  meaning: string;
  signal: string;
  level: "beginner" | "intermediate" | "advanced";
  progress: number;
};

export type BehaviorIssue = {
  title: string;
  description: string;
  progress: number;
  status: "In Progress" | "Improving" | "Resolved";
};

export type RoutineItem = {
  time: string;
  emoji: string;
  activity: string;
};

export type ReportSection = {
  heading: string;
  body: string;
};

export type Trainer = {
  slug: string;
  name: string;
  title: string;
  emoji: string;
  bio: string;
  specialties: string[];
  methodology: string;
  portfolio: { dog: string; emoji: string; before: string; after: string }[];
  programs: { name: string; duration: string; description: string }[];
};

export type AssessmentQuestion = {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};
