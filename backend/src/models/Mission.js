
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: true,
      trim: true,
    },
    questionType: {
      type: String,
      enum: ["mcq", "true-false"],
      default: "mcq",
    },
    options: {
      type: [String],
      default: [],
    },
    points: {
      type: Number,
      required: true,
      min: 0,
      default: 10,
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
    },
    correctAnswer: {
      type: String,
      required: true,
      select: false,
    },
  },
  { _id: true }
);

const simulationTaskSchema = new mongoose.Schema(
  {
    taskId: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    instruction: {
      type: String,
      required: true,
      trim: true,
    },
    taskType: {
      type: String,
      enum: [
        "identify",
        "single-select",
        "multi-select",
        "sequence",
        "configure",
      ],
      required: true,
    },
    points: {
      type: Number,
      required: true,
      min: 0,
      default: 10,
    },
    options: {
      type: [String],
      default: [],
    },
    // Public visual evidence/configuration for the frontend.
    visualData: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    // Never expose expected answers through public mission APIs.
    correctAnswer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
      select: false,
    },
    explanation: {
      type: String,
      required: true,
    },
  },
  { _id: true }
);

const simulationSchema = new mongoose.Schema(
  {
    simulationType: {
      type: String,
      enum: [
        "email-investigation",
        "password-audit",
        "social-engineering",
        "network-analysis",
        "log-investigation",
        "firewall-configuration",
        "incident-response",
        "web-security",
      ],
      required: true,
    },
    introduction: {
      type: String,
      required: true,
    },
    environment: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    tasks: {
      type: [simulationTaskSchema],
      default: [],
    },
  },
  { _id: false }
);

const missionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      maxlength: 1000,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "phishing",
        "password-security",
        "social-engineering",
        "incident-response",
        "log-analysis",
        "network-fundamentals",
        "web-vulnerabilities",
      ],
    },

    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },

    // Campaign progression: separate from the user's XP level.
    campaignLevel: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      default: 1,
      index: true,
    },

    challengeMode: {
      type: String,
      enum: ["mcq", "simulation"],
      default: "mcq",
      required: true,
    },

    passingScore: {
      type: Number,
      min: 1,
      max: 100,
      default: 70,
    },

    xpReward: {
      type: Number,
      required: true,
      min: 0,
      default: 100,
    },

    estimatedTime: {
      type: Number,
      default: 10,
      min: 1,
    },

    thumbnail: {
      type: String,
      default: "",
    },

    objectives: {
      type: [String],
      default: [],
    },

    questions: {
      type: [questionSchema],
      default: [],
    },

    simulation: {
      type: simulationSchema,
      default: null,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

missionSchema.index({
  campaignLevel: 1,
  order: 1,
  isPublished: 1,
});

missionSchema.index({
  category: 1,
  difficulty: 1,
  isPublished: 1,
});

const Mission = mongoose.model("Mission", missionSchema);

export default Mission;
