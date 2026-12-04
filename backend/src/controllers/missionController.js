
import Mission from "../models/Mission.js";
import {
  createMissionSchema,
  updateMissionSchema,
} from "../validators/missionValidators.js";

// Remove answer keys before sending mission data to clients
const getPublicMission = (mission) => {
  const data = mission.toObject();

  data.questions = data.questions.map((question) => {
    const { correctAnswer, ...publicQuestion } = question;
    return publicQuestion;
  });

  return data;
};

// GET ALL PUBLISHED MISSIONS
export const getAllMissions = async (req, res, next) => {
  try {
    const {
      category,
      difficulty,
      search,
      page = "1",
      limit = "12",
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(50, Math.max(1, Number(limit) || 12));

    const filter = {
      isPublished: true,
    };

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    if (search) {
      filter.$text = { $search: search };
    }

    const [missions, total] = await Promise.all([
      Mission.find(filter)
        .select("-questions.correctAnswer")
        .sort({ order: 1, createdAt: -1 })
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit)
        .lean(),

      Mission.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      total,
      page: currentPage,
      pages: Math.ceil(total / pageLimit),
      missions,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE PUBLISHED MISSION
export const getMissionBySlug = async (req, res, next) => {
  try {
    const mission = await Mission.findOne({
      slug: req.params.slug,
      isPublished: true,
    }).select("-questions.correctAnswer");

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found.",
      });
    }

    return res.status(200).json({
      success: true,
      mission: getPublicMission(mission),
    });
  } catch (error) {
    next(error);
  }
};

// CREATE MISSION
export const createMission = async (req, res, next) => {
  try {
    const validation = createMissionSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid mission data.",
        errors: validation.error.issues,
      });
    }

    const existingMission = await Mission.findOne({
      slug: validation.data.slug,
    });

    if (existingMission) {
      return res.status(409).json({
        success: false,
        message: "A mission with this slug already exists.",
      });
    }

    const mission = await Mission.create(validation.data);

    return res.status(201).json({
      success: true,
      message: "Mission created successfully.",
      mission: {
        _id: mission._id,
        title: mission.title,
        slug: mission.slug,
        category: mission.category,
        difficulty: mission.difficulty,
        xpReward: mission.xpReward,
        isPublished: mission.isPublished,
      },
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE MISSION
export const updateMission = async (req, res, next) => {
  try {
    const validation = updateMissionSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid mission update.",
        errors: validation.error.issues,
      });
    }

    const mission = await Mission.findById(req.params.id);

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found.",
      });
    }

    if (validation.data.slug) {
      const duplicateSlug = await Mission.findOne({
        slug: validation.data.slug,
        _id: { $ne: mission._id },
      });

      if (duplicateSlug) {
        return res.status(409).json({
          success: false,
          message: "Another mission already uses this slug.",
        });
      }
    }

    Object.assign(mission, validation.data);
    await mission.save();

    return res.status(200).json({
      success: true,
      message: "Mission updated successfully.",
      mission: {
        _id: mission._id,
        title: mission.title,
        slug: mission.slug,
        category: mission.category,
        difficulty: mission.difficulty,
        xpReward: mission.xpReward,
        isPublished: mission.isPublished,
      },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE MISSION
export const deleteMission = async (req, res, next) => {
  try {
    const mission = await Mission.findByIdAndDelete(req.params.id);

    if (!mission) {
      return res.status(404).json({
        success: false,
        message: "Mission not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Mission deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

export const getPublicMissionData = getPublicMission;
