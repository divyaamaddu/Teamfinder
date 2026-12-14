import { z } from "zod";

const skill = z.object({
  name: z.string().trim().min(1).max(50),
  level: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
});

const project = z.object({
  title: z.string().trim().min(1).max(100),
  domain: z.string().trim().max(50).optional(),
  tech: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  evidence: z.string().trim().max(300).optional(),
});

const rawText = z
  .string()
  .trim()
  .min(20, "rawText must be at least 20 characters")
  .max(20000, "rawText must be at most 20000 characters");

const roles = z.array(z.string().trim().min(1).max(40)).max(10);

export const createResumeSchema = z.object({
  rawText,
  skills: z.array(skill).max(50).default([]),
  projects: z.array(project).max(20).default([]),
  roles: roles.default([]),
});

export const updateResumeSchema = z
  .object({
    rawText: rawText.optional(),
    skills: z.array(skill).max(50).optional(),
    projects: z.array(project).max(20).optional(),
    roles: roles.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "send at least one field to update",
  });