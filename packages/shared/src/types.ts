// ─── User Types ──────────────────────────────────────────
export interface UserPublic {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface UserProfile {
  currentRole: ITProfile;
  targetRole: ITProfile;
  experienceLevel: ExperienceLevel;
  preferredLearningStyle: LearningStyle;
  weeklyHoursAvailable: number;
  goals: string[];
  knownTechnologies: string[];
  bio: string | null;
  onboardingCompleted: boolean;
}

// ─── Enums (mirrored from Prisma for frontend usage) ────
export type ExperienceLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT";

export type LearningStyle = "VISUAL" | "READING" | "HANDS_ON" | "VIDEO" | "MIXED";

export type ITProfile =
  | "FRONTEND"
  | "BACKEND"
  | "FULLSTACK"
  | "DEVOPS"
  | "MOBILE"
  | "DATA_SCIENCE"
  | "AI_ML"
  | "CYBER_SECURITY"
  | "CLOUD"
  | "DATABASE"
  | "QA"
  | "GAME_DEV"
  | "SYSTEM_DESIGN"
  | "OTHER";

export type PathStatus = "ACTIVE" | "COMPLETED" | "PAUSED" | "ABANDONED";
export type NodeStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED" | "SKIPPED";
export type TopicDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
export type RoadmapCategory = "LANGUAGE" | "FRAMEWORK" | "TOOL" | "CONCEPT" | "ROLE" | "SPECIALIZATION";

// ─── Roadmap Types ───────────────────────────────────────
export interface RoadmapSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: RoadmapCategory;
  targetProfile: ITProfile;
  difficulty: TopicDifficulty;
  estimatedHours: number;
  iconUrl: string | null;
  topicCount?: number;
}

export interface RoadmapTopic {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content: string | null;
  difficulty: TopicDifficulty;
  estimatedMinutes: number;
  sortOrder: number;
  tags: string[];
  isOptional: boolean;
  resourceLinks: ResourceLink[] | null;
  children?: RoadmapTopic[];
}

export interface ResourceLink {
  title: string;
  url: string;
  type: "article" | "video" | "course" | "docs" | "github" | "tool";
}

// ─── Learning Path Types ─────────────────────────────────
export interface LearningPathSummary {
  id: string;
  title: string;
  description: string | null;
  status: PathStatus;
  progressPercent: number;
  estimatedWeeks: number;
  roadmap: RoadmapSummary;
  startedAt: string;
  completedAt: string | null;
}

export interface PathNodeDetail {
  id: string;
  sortOrder: number;
  status: NodeStatus;
  personalNotes: string | null;
  startedAt: string | null;
  completedAt: string | null;
  timeSpentMinutes: number;
  topic: RoadmapTopic;
}

// ─── Auth Types ──────────────────────────────────────────
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface OnboardingRequest {
  currentRole: ITProfile;
  targetRole: ITProfile;
  experienceLevel: ExperienceLevel;
  preferredLearningStyle: LearningStyle;
  weeklyHoursAvailable: number;
  goals: string[];
  knownTechnologies: string[];
}

// ─── API Response Types ──────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ─── Quiz Types ──────────────────────────────────────────
export interface QuizQuestionPublic {
  id: string;
  question: string;
  options: string[];
  difficulty: TopicDifficulty;
}

export interface QuizSubmission {
  questionId: string;
  selectedIndex: number;
}

export interface QuizResult {
  questionId: string;
  isCorrect: boolean;
  correctIndex: number;
  explanation: string | null;
}
