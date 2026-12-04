
import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    selectedAnswer: {
      type: String,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
    pointsEarned: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const simulationAnswerSchema = new mongoose.Schema(
  {
    taskId: {
      type: String,
      required: true,
    },
    selectedAnswer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
    pointsEarned: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const userProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    mission: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mission",
      required: true,
    },

    campaignLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    challengeMode: {
      type: String,
      enum: ["mcq", "simulation"],
      required: true,
    },

    score: {
      type: Number,
      required: true,
      min: 0,
    },

    totalPoints: {
      type: Number,
      required: true,
      min: 0,
    },

    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },

    xpAwarded: {
      type: Number,
      required: true,
      min: 0,
    },

    answers: {
      type: [answerSchema],
      default: [],
    },

    simulationAnswers: {
      type: [simulationAnswerSchema],
      default: [],
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// A user can complete each mission only once.
userProgressSchema.index(
  { user: 1, mission: 1 },
  { unique: true }
);

userProgressSchema.index({
  user: 1,
  campaignLevel: 1,
  completedAt: -1,
});

const UserProgress = mongoose.model(
  "UserProgress",
  userProgressSchema
);

export default UserProgress;
