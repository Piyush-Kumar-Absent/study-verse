export type NavigationTab = "home" | "planner" | "assistant" | "tasks" | "gamification" | "pricing" | "community";

export interface MicroTask {
  id: string;
  title: string;
  xp: number;
  estimatedMins: number;
  category: "Deep Work" | "Review" | "Practice";
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streakDays: number;
  todayFocus: string;
  todayProgressPct: number;
}

export interface StudyPlan {
  subject: string;
  examDate: string;
  dailyHours: number;
  roadmapMarkdown: string;
}
