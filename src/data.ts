import { UserProfile, MicroTask, ChatMessage } from "./types";

export const INITIAL_USER: UserProfile = {
  name: "Alex Rivera",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1cy1zVYfHRCEL6_HyMIG3OISZpBwmNMHb1gRUxODAXegl5KPgcHrEGaTRVq6CGHgSkKHiUxKw2ruKPROn6ftqqdF5G6xPCoE33fXaZUjDrYGSvAuGDM5mrhylDMN1ERPHKeg0bU-PZLikTAkmotU6tzhuuOHDE-Ig2qV2yWUJIOebROJe4KFLPaTjgNGkgPRfvzh666TjdO1BXneF0MU5egvXi85cwYKEmP_QvfU02oF7Ny7CYi4ust6W4meY8blbw9OQ-1vgrNc",
  level: 24,
  xp: 3450,
  xpToNextLevel: 5000,
  streakDays: 12,
  todayFocus: "Organic Chem",
  todayProgressPct: 75,
};

export const INITIAL_TASKS: MicroTask[] = [
  {
    id: "task-1",
    title: "Master Alkenes Electrophilic Addition Mechanisms",
    xp: 150,
    estimatedMins: 30,
    category: "Deep Work",
    completed: true,
  },
  {
    id: "task-2",
    title: "Review Carbocation Stability Ranking (1Â°, 2Â°, 3Â°)",
    xp: 100,
    estimatedMins: 20,
    category: "Review",
    completed: true,
  },
  {
    id: "task-3",
    title: "Solve 5 Synthesis Practice Problems from Chapter 8",
    xp: 200,
    estimatedMins: 45,
    category: "Practice",
    completed: false,
  },
  {
    id: "task-4",
    title: "Flashcard Drill: Reagent Quick-Recall (SN1 vs SN2)",
    xp: 80,
    estimatedMins: 15,
    category: "Review",
    completed: false,
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "m-1",
    sender: "ai",
    text: "Hello Alex! ð I noticed you're at 75% for Today's Focus in **Organic Chem**. Ready to tackle those synthesis practice problems to maintain your 12-day streak?",
    timestamp: "10:15 AM",
  },
];

export const LEADERBOARD_STUDENTS = [
  { rank: 1, name: "Elena Rostova", level: 31, xp: 14200, streak: 45, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaK5JlCJOxZKDYshyf4NE-eJZkXNOvyQGM4QI0zY4E0mkVoblFIU9t_uvrzTDLe69AYFr3ZcmZ3V_T5etJh_tYlyIHDTrpY2aosDWP8X5PzyhLQ1NEXkFC9dAWDDPhslxeSim84_HsNA9wQ-juFM5vJEGeBVFW4oAAlltaG0kcJlqEWsBtC7thNOIHG6ybmwSyXyZt65EW0w95eWDJw-XTOXzUR6L9qpJuEr3ZuFf7ae3T6kWeRFJ-LrbA8gUAnlnjJN2b1BP7IRc" },
  { rank: 2, name: "Marcus Chen", level: 29, xp: 12850, streak: 28, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBy2qBxaXWaXYnMKIZ7IW0O3fJSSbX4t00URVKYaYi6xtivFlbx7W8bTfYE6j8MnFmwtuUvbGFnmV-N-YPlVkEGF1Qtoi6-onpM7iNWAZzB1RE2v9DcTI7eV1Q_-NVkrgcU9rwV7nrFPVQgtsKkI6-6WuwUyeHxfCvIW0oCye5NM7CU_lkNmwBINjsfpwkUZFq4lMb4iOV3zHE3zd00k4ATvArQrDYQOKYLhsvJnsJkYO8MWm2HNmkJsPUkDKwUZ8Tze4V_iJ1RIMM" },
  { rank: 3, name: "Alex Rivera (You)", level: 24, xp: 3450, streak: 12, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1cy1zVYfHRCEL6_HyMIG3OISZpBwmNMHb1gRUxODAXegl5KPgcHrEGaTRVq6CGHgSkKHiUxKw2ruKPROn6ftqqdF5G6xPCoE33fXaZUjDrYGSvAuGDM5mrhylDMN1ERPHKeg0bU-PZLikTAkmotU6tzhuuOHDE-Ig2qV2yWUJIOebROJe4KFLPaTjgNGkgPRfvzh666TjdO1BXneF0MU5egvXi85cwYKEmP_QvfU02oF7Ny7CYi4ust6W4meY8blbw9OQ-1vgrNc" },
  { rank: 4, name: "Samira Patel", level: 23, xp: 3100, streak: 9, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
  { rank: 5, name: "Kenji Takahashi", level: 21, xp: 2750, streak: 14, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
];
