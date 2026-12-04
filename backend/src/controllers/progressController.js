
import UserProgress from "../models/UserProgress.js";
import Mission from "../models/Mission.js";

const CAMPAIGN_LEVELS = [
  {
    level: 1,
    title: "Cyber Awareness",
    subtitle: "Learn to identify common cyber threats.",
    difficulty: "Beginner",
    xpReward: 100,
  },
  {
    level: 2,
    title: "Security Fundamentals",
    subtitle: "Master essential security practices.",
    difficulty: "Intermediate",
    xpReward: 150,
  },
  {
    level: 3,
    title: "Threat Hunter",
    subtitle: "Investigate suspicious digital evidence.",
    difficulty: "Intermediate",
    xpReward: 200,
  },
  {
    level: 4,
    title: "Network Defender",
    subtitle: "Analyse network activity and system logs.",
    difficulty: "Advanced",
    xpReward: 250,
  },
  {
    level: 5,
    title: "Elite Incident Responder",
    subtitle: "Handle a complete simulated cyber incident.",
    difficulty: "Expert",
    xpReward: 300,
  },
];

export const getUserProgress = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [missions, userProgress] = await Promise.all([
      Mission.find({ isPublished: true })
        .select(
          "title slug description category difficulty campaignLevel challengeMode passingScore xpReward estimatedTime objectives order"
        )
        .sort({ campaignLevel: 1, order: 1 })
        .lean(),

      UserProgress.find({ user: userId })
        .populate(
          "mission",
          "title slug category difficulty campaignLevel challengeMode xpReward estimatedTime"
        )
        .sort({ completedAt: -1 })
        .lean(),
    ]);

    const validProgress = userProgress.filter(
      (item) => item.mission
    );

    const completedMissionIds = new Set(
      validProgress.map((item) => item.mission._id.toString())
    );

    const totalXP = Number(req.user.xp) || 0;
    const currentLevel = Number(req.user.level) || 1;

    const xpPerLevel = 1000;
    const xpInCurrentLevel = totalXP % xpPerLevel;
    const xpNeededForNextLevel = xpPerLevel - xpInCurrentLevel;

    const completedMissions = validProgress.length;
    const totalMissions = missions.length;

    const completionPercentage =
      totalMissions > 0
        ? Math.round(
            (completedMissions / totalMissions) * 100
          )
        : 0;

    // Build campaign level progress.
    const campaign = CAMPAIGN_LEVELS.map((level) => {
      const levelMissions = missions.filter(
        (mission) => mission.campaignLevel === level.level
      );

      const completedLevelMissions = levelMissions.filter(
        (mission) =>
          completedMissionIds.has(mission._id.toString())
      );

      const totalLevelMissions = levelMissions.length;
      const completedCount = completedLevelMissions.length;

      const isCompleted =
        totalLevelMissions > 0 &&
        completedCount === totalLevelMissions;

      // Level 1 is available from the beginning.
      // Every next level requires all missions in the previous level.
      const previousLevel = CAMPAIGN_LEVELS.find(
        (item) => item.level === level.level - 1
      );

      const previousLevelMissions = previousLevel
        ? missions.filter(
            (mission) =>
              mission.campaignLevel === previousLevel.level
          )
        : [];

      const previousLevelCompleted =
        previousLevelMissions.length > 0 &&
        previousLevelMissions.every((mission) =>
          completedMissionIds.has(mission._id.toString())
        );

      const isUnlocked =
        level.level === 1 || previousLevelCompleted;

      const missionDetails = levelMissions.map((mission) => {
        const completed = completedMissionIds.has(
          mission._id.toString()
        );

        const progress = validProgress.find(
          (item) =>
            item.mission._id.toString() ===
            mission._id.toString()
        );

        return {
          id: mission._id,
          title: mission.title,
          slug: mission.slug,
          description: mission.description,
          category: mission.category,
          difficulty: mission.difficulty,
          challengeMode: mission.challengeMode,
          passingScore: mission.passingScore,
          xpReward: mission.xpReward,
          estimatedTime: mission.estimatedTime,
          objectives: mission.objectives,
          order: mission.order,
          isCompleted: completed,
          score: progress?.score ?? null,
          totalPoints: progress?.totalPoints ?? null,
          percentage: progress?.percentage ?? null,
          xpAwarded: progress?.xpAwarded ?? 0,
          completedAt: progress?.completedAt ?? null,
        };
      });

      let status = "locked";

      if (isCompleted) {
        status = "completed";
      } else if (isUnlocked && completedCount > 0) {
        status = "in-progress";
      } else if (isUnlocked) {
        status = "unlocked";
      }

      return {
        ...level,
        status,
        isUnlocked,
        isCompleted,
        totalMissions: totalLevelMissions,
        completedMissions: completedCount,
        completionPercentage:
          totalLevelMissions > 0
            ? Math.round(
                (completedCount / totalLevelMissions) * 100
              )
            : 0,
        missions: missionDetails,
      };
    });

    const unlockedLevels = campaign.filter(
      (level) => level.isUnlocked
    ).length;

    const completedLevels = campaign.filter(
      (level) => level.isCompleted
    ).length;

    const activeCampaignLevel =
      campaign.find(
        (level) =>
          level.isUnlocked && !level.isCompleted
      )?.level ?? 5;

    const recentActivity = validProgress
      .slice(0, 5)
      .map((item) => ({
        missionTitle: item.mission.title,
        missionSlug: item.mission.slug,
        campaignLevel: item.mission.campaignLevel,
        category: item.mission.category,
        score: item.score,
        totalPoints: item.totalPoints,
        percentage: item.percentage,
        xpAwarded: item.xpAwarded,
        completedAt: item.completedAt,
      }));

    const completedMissionDetails = validProgress.map(
      (item) => ({
        id: item._id,
        mission: item.mission,
        campaignLevel: item.campaignLevel,
        challengeMode: item.challengeMode,
        score: item.score,
        totalPoints: item.totalPoints,
        percentage: item.percentage,
        xpAwarded: item.xpAwarded,
        completedAt: item.completedAt,
      })
    );

    return res.status(200).json({
      success: true,
      message: "User campaign progress fetched successfully.",
      data: {
        stats: {
          totalXP,
          currentLevel,
          completedMissions,
          totalMissions,
          completionPercentage,
          xpInCurrentLevel,
          xpNeededForNextLevel,
          levelProgressPercentage: Math.round(
            (xpInCurrentLevel / xpPerLevel) * 100
          ),
        },

        campaignStats: {
          totalLevels: CAMPAIGN_LEVELS.length,
          unlockedLevels,
          completedLevels,
          activeCampaignLevel,
        },

        campaign,

        completedMissionDetails,
        recentActivity,
      },
    });
  } catch (error) {
    next(error);
  }
};
