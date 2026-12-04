
import mongoose from "mongoose";

import Mission from "../models/Mission.js";
import User from "../models/User.js";
import UserProgress from "../models/UserProgress.js";

// =====================================================
// ANSWER HELPERS
// =====================================================

const normalizeAnswer = (answer) => {
  if (Array.isArray(answer)) {
    return answer.map((item) => item.trim()).sort();
  }

  return typeof answer === "string" ? answer.trim() : answer;
};

const answersMatch = (submitted, correct) => {
  const normalizedSubmitted = normalizeAnswer(submitted);
  const normalizedCorrect = normalizeAnswer(correct);

  if (
    Array.isArray(normalizedSubmitted) &&
    Array.isArray(normalizedCorrect)
  ) {
    return (
      normalizedSubmitted.length === normalizedCorrect.length &&
      normalizedSubmitted.every(
        (value, index) => value === normalizedCorrect[index]
      )
    );
  }

  return normalizedSubmitted === normalizedCorrect;
};

const createError = (message, statusCode = 400) => {
  return Object.assign(new Error(message), { statusCode });
};

// =====================================================
// MCQ VALIDATION
// =====================================================

const validateMCQSubmission = (mission, answers) => {
  if (
    !Array.isArray(answers) ||
    answers.length !== mission.questions.length
  ) {
    throw createError("Please answer all mission questions.");
  }

  const submittedMap = new Map();

  for (const answer of answers) {
    if (
      !answer ||
      !mongoose.isValidObjectId(answer.questionId) ||
      typeof answer.selectedAnswer !== "string" ||
      !answer.selectedAnswer.trim()
    ) {
      throw createError("Invalid answer submission.");
    }

    const questionId = answer.questionId.toString();

    if (submittedMap.has(questionId)) {
      throw createError(
        "Duplicate question answers are not allowed."
      );
    }

    submittedMap.set(questionId, answer.selectedAnswer.trim());
  }

  let score = 0;
  let totalPoints = 0;

  const evaluatedAnswers = [];

  for (const question of mission.questions) {
    const questionId = question._id.toString();

    if (!submittedMap.has(questionId)) {
      throw createError(
        "One or more questions are unanswered."
      );
    }

    const selectedAnswer = submittedMap.get(questionId);

    if (!question.options.includes(selectedAnswer)) {
      throw createError(
        "Invalid option submitted for a question."
      );
    }

    const isCorrect =
      selectedAnswer === question.correctAnswer;

    const pointsEarned = isCorrect ? question.points : 0;

    totalPoints += question.points;
    score += pointsEarned;

    evaluatedAnswers.push({
      questionId: question._id,
      selectedAnswer,
      isCorrect,
      pointsEarned,
    });
  }

  return {
    score,
    totalPoints,
    evaluatedAnswers,
  };
};

// =====================================================
// SIMULATION VALIDATION
// =====================================================

const validateSimulationSubmission = (mission, tasks) => {
  const simulationTasks = mission.simulation?.tasks || [];

  if (
    !Array.isArray(tasks) ||
    tasks.length !== simulationTasks.length
  ) {
    throw createError(
      "Please complete all simulation tasks."
    );
  }

  const submittedMap = new Map();

  for (const task of tasks) {
    if (
      !task ||
      typeof task.taskId !== "string" ||
      !task.taskId.trim() ||
      !(
        typeof task.selectedAnswer === "string" ||
        (
          Array.isArray(task.selectedAnswer) &&
          task.selectedAnswer.length > 0 &&
          task.selectedAnswer.every(
            (item) => typeof item === "string"
          )
        )
      )
    ) {
      throw createError(
        "Invalid simulation task submission."
      );
    }

    const taskId = task.taskId.trim();

    if (submittedMap.has(taskId)) {
      throw createError(
        "Duplicate simulation tasks are not allowed."
      );
    }

    submittedMap.set(taskId, task.selectedAnswer);
  }

  let score = 0;
  let totalPoints = 0;

  const evaluatedTasks = [];

  for (const task of simulationTasks) {
    const taskId = task.taskId;

    if (!submittedMap.has(taskId)) {
      throw createError(
        "One or more simulation tasks are unanswered."
      );
    }

    const selectedAnswer = submittedMap.get(taskId);

    const selectedValues = Array.isArray(selectedAnswer)
      ? selectedAnswer
      : [selectedAnswer];

    if (
      !Array.isArray(task.options) ||
      selectedValues.some(
        (value) => !task.options.includes(value)
      )
    ) {
      throw createError(
        "Invalid option submitted for a simulation task."
      );
    }

    const isCorrect = answersMatch(
      selectedAnswer,
      task.correctAnswer
    );

    const pointsEarned = isCorrect ? task.points : 0;

    totalPoints += task.points;
    score += pointsEarned;

    evaluatedTasks.push({
      taskId,
      selectedAnswer,
      isCorrect,
      pointsEarned,
    });
  }

  return {
    score,
    totalPoints,
    evaluatedTasks,
  };
};

// =====================================================
// SUBMIT CHALLENGE
// =====================================================

export const submitChallenge = async (req, res, next) => {
  const { slug } = req.params;
  const userId = req.user._id;

  const session = await mongoose.startSession();

  try {
    // Find mission and include hidden correct answers.
    const mission = await Mission.findOne({
      slug,
      isPublished: true,
    }).select(
      "+questions.correctAnswer +simulation.tasks.correctAnswer"
    );

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found.",
      });
    }

    // ================================================
    // EVALUATE SUBMISSION
    // ================================================

    let score = 0;
    let totalPoints = 0;
    let evaluatedAnswers = [];
    let evaluatedTasks = [];

    if (mission.challengeMode === "mcq") {
      if (!mission.questions?.length) {
        return res.status(400).json({
          success: false,
          message: "This MCQ mission has no questions configured.",
        });
      }

      const result = validateMCQSubmission(
        mission,
        req.body.answers
      );

      score = result.score;
      totalPoints = result.totalPoints;
      evaluatedAnswers = result.evaluatedAnswers;
    } else if (mission.challengeMode === "simulation") {
      if (!mission.simulation?.tasks?.length) {
        return res.status(400).json({
          success: false,
          message: "This simulation has no tasks configured.",
        });
      }

      const result = validateSimulationSubmission(
        mission,
        req.body.tasks
      );

      score = result.score;
      totalPoints = result.totalPoints;
      evaluatedTasks = result.evaluatedTasks;
    } else {
      return res.status(400).json({
        success: false,
        message: "Unsupported challenge mode.",
      });
    }

    // ================================================
    // CALCULATE SCORE
    // ================================================

    const percentage =
      totalPoints > 0
        ? Math.round((score / totalPoints) * 100)
        : 0;

    const passed = percentage >= mission.passingScore;

    // Failed attempts are NOT saved.
    // This allows users to retry without creating progress records.
    if (!passed) {
      return res.status(200).json({
        success: true,
        message: "Challenge not passed. You can try again.",
        data: {
          mission: {
            title: mission.title,
            slug: mission.slug,
            campaignLevel: mission.campaignLevel,
            challengeMode: mission.challengeMode,
          },
          score,
          totalPoints,
          percentage,
          passingScore: mission.passingScore,
          xpAwarded: 0,
          passed: false,
          retryAllowed: true,
          progress: null,
        },
      });
    }

    // ================================================
    // SAVE SUCCESSFUL COMPLETION
    // ================================================

    let progress = null;
    let updatedUser = null;
    let xpAwarded = 0;

    await session.withTransaction(async () => {
      // Check existing progress inside the transaction.
      const existingProgress = await UserProgress.findOne({
        user: userId,
        mission: mission._id,
      }).session(session);

      // A previously passed mission cannot award XP again.
      if (
        existingProgress &&
        existingProgress.percentage >= mission.passingScore
      ) {
        throw createError(
          "You have already completed this mission.",
          409
        );
      }

      const user = await User.findById(userId).session(session);

      if (!user) {
        throw createError(
          "User account not found.",
          404
        );
      }

      // If an old failed record exists with XP already awarded,
      // do not award that XP a second time.
      const previousXPAwarded = Number(
        existingProgress?.xpAwarded || 0
      );

      const shouldAwardXP = previousXPAwarded <= 0;

      xpAwarded = shouldAwardXP
        ? mission.xpReward
        : previousXPAwarded;

      if (shouldAwardXP) {
        user.xp = (Number(user.xp) || 0) + mission.xpReward;

        user.completedMissions =
          (Number(user.completedMissions) || 0) + 1;

        // Player XP level is separate from campaign level.
        user.level = Math.floor(user.xp / 1000) + 1;
      }

      await user.save({ session });

      const progressData = {
        user: userId,
        mission: mission._id,
        campaignLevel: mission.campaignLevel,
        challengeMode: mission.challengeMode,
        score,
        totalPoints,
        percentage,
        xpAwarded,
        answers: evaluatedAnswers,
        simulationAnswers: evaluatedTasks,
        completedAt: new Date(),
      };

      if (existingProgress) {
        // IMPORTANT:
        // Update an old failed record instead of inserting another one.
        // This respects the unique { user, mission } index.
        existingProgress.set(progressData);

        progress = await existingProgress.save({
          session,
        });
      } else {
        const [createdProgress] = await UserProgress.create(
          [progressData],
          { session }
        );

        progress = createdProgress;
      }

      updatedUser = user;
    });

    // ================================================
    // SUCCESS RESPONSE
    // ================================================

    return res.status(200).json({
      success: true,
      message: "Challenge completed successfully!",
      data: {
        mission: {
          title: mission.title,
          slug: mission.slug,
          campaignLevel: mission.campaignLevel,
          challengeMode: mission.challengeMode,
        },
        score,
        totalPoints,
        percentage,
        passingScore: mission.passingScore,
        xpAwarded,
        passed: true,
        retryAllowed: false,
        player: {
          xp: updatedUser.xp,
          level: updatedUser.level,
          completedMissions: updatedUser.completedMissions,
        },
        progress,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already completed this mission.",
      });
    }

    if (error.statusCode) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  } finally {
    await session.endSession();
  }
};
