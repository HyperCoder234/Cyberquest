
import express from "express";
import { z } from "zod";

import { submitChallenge } from "../controllers/challengeController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const mcqSubmissionSchema = z
  .object({
    answers: z
      .array(
        z
          .object({
            questionId: z.string().min(1),
            selectedAnswer: z.string().trim().min(1).max(500),
          })
          .strict()
      )
      .min(1)
      .max(100),
  })
  .strict();

const simulationSubmissionSchema = z
  .object({
    tasks: z
      .array(
        z
          .object({
            taskId: z.string().trim().min(1).max(100),
            selectedAnswer: z.union([
              z.string().trim().min(1).max(500),
              z.array(z.string().trim().min(1).max(500)).min(1).max(50),
            ]),
          })
          .strict()
      )
      .min(1)
      .max(100),
  })
  .strict();

const validateSubmission = (req, res, next) => {
  const validation = z
    .union([
      mcqSubmissionSchema,
      simulationSubmissionSchema,
    ])
    .safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid challenge submission.",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = validation.data;
  next();
};

router.post(
  "/:slug/submit",
  authMiddleware,
  validateSubmission,
  submitChallenge
);

export default router;
