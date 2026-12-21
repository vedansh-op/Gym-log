import { z } from "zod";

export const usernameSchema = z.string().trim().toLowerCase().min(3).max(20).regex(/^[a-z0-9_]+$/, "Use only lowercase letters, numbers, and underscores.");
export const passwordSchema = z.string().min(8, "Password must be at least 8 characters.");
export const signupSchema = z.object({ username: usernameSchema, displayName: z.string().trim().min(1).max(60), password: passwordSchema });
export const loginSchema = z.object({ username: usernameSchema, password: z.string().min(1) });
export const adminPasswordSchema = z.object({ userId: z.string().uuid(), password: passwordSchema });
