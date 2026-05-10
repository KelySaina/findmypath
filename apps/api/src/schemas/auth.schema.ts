import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain uppercase")
    .regex(/[a-z]/, "Must contain lowercase")
    .regex(/[0-9]/, "Must contain a number"),
  firstName: z.string().min(1).max(50),
  lastName: z.string().min(1).max(50),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const onboardingSchema = z.object({
  currentRole: z.enum(["FRONTEND","BACKEND","FULLSTACK","DEVOPS","MOBILE","DATA_SCIENCE","AI_ML","CYBER_SECURITY","CLOUD","DATABASE","QA","GAME_DEV","SYSTEM_DESIGN","OTHER"]).optional(),
  targetRole: z.enum(["FRONTEND","BACKEND","FULLSTACK","DEVOPS","MOBILE","DATA_SCIENCE","AI_ML","CYBER_SECURITY","CLOUD","DATABASE","QA","GAME_DEV","SYSTEM_DESIGN","OTHER"]),
  experienceLevel: z.enum(["BEGINNER","INTERMEDIATE","ADVANCED","EXPERT"]),
  preferredLearningStyle: z.enum(["VISUAL","READING","HANDS_ON","VIDEO","MIXED"]),
  weeklyHoursAvailable: z.number().int().min(1).max(80),
  goals: z.array(z.string()).max(10).optional().default([]),
  learningGoals: z.array(z.string()).max(10).optional(),
  knownTechnologies: z.array(z.string()).max(50),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});
