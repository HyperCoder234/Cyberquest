
import { z } from "zod";

const questionSchema = z
  .object({
    questionText: z
      .string()
      .trim()
      .min(10, "Question must contain at least 10 characters")
      .max(1000),

    questionType: z
      .enum(["mcq", "true-false"])
      .default("mcq"),

    options: z
      .array(z.string().trim().min(1).max(300))
      .default([]),

    points: z.number().int().min(0).max(1000).default(10),

    explanation: z
      .string()
      .trim()
      .min(5, "Explanation is required")
      .max(2000),

    correctAnswer: z
      .string()
      .trim()
      .min(1, "Correct answer is required")
      .max(300),
  })
  .superRefine((question, ctx) => {
    if (question.questionType === "mcq") {
      if (question.options.length < 2) {
        ctx.addIssue({
          code: "custom",
          path: ["options"],
          message: "MCQ must have at least two options",
        });
      }

      if (!question.options.includes(question.correctAnswer)) {
        ctx.addIssue({
          code: "custom",
          path: ["correctAnswer"],
          message: "Correct answer must match one of the options",
        });
      }
    }

    if (question.questionType === "true-false") {
      if (
        question.correctAnswer !== "true" &&
        question.correctAnswer !== "false"
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["correctAnswer"],
          message: "True-false answer must be true or false",
        });
      }
    }
  });

export const createMissionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must contain at least 5 characters")
    .max(100),

  slug: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain lowercase letters, numbers and hyphens"
    ),

  description: z
    .string()
    .trim()
    .min(20)
    .max(1000),

  category: z.enum([
    "phishing",
    "password-security",
    "social-engineering",
    "incident-response",
    "log-analysis",
    "network-fundamentals",
    "web-vulnerabilities",
  ]),

  difficulty: z
    .enum(["beginner", "intermediate", "advanced"])
    .default("beginner"),

  xpReward: z.number().int().min(0).max(10000).default(100),

  estimatedTime: z.number().int().min(1).max(300).default(10),

  thumbnail: z.string().trim().max(500).default(""),

  objectives: z
    .array(z.string().trim().min(3).max(300))
    .max(20)
    .default([]),

  questions: z
    .array(questionSchema)
    .min(1, "At least one question is required")
    .max(50),

  isPublished: z.boolean().default(false),

  order: z.number().int().min(0).default(0),
});

export const updateMissionSchema = createMissionSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required for update"
  );
