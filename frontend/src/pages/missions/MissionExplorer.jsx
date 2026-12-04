import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  Shield,
  Lock,
  Users,
  AlertTriangle,
  FileSearch,
  Network,
  Globe,
  Clock3,
  Zap,
  ArrowRight,
  RefreshCw,
  Target,
  BookOpen,
  SlidersHorizontal,
  X,
  Sparkles,
  Trophy,
  Compass,
  CheckCircle2,
  LockKeyhole,
  Play,
  Crosshair,
  ChevronDown,
  ChevronUp,
  Layers3,
  Radar,
  ShieldCheck,
  Swords,
} from "lucide-react";

import { getAllMissions } from "../../services/missionAPI";
import { getUserProgress } from "../../services/progressAPI";

const categoryIcons = {
  phishing: Shield,
  "password-security": Lock,
  "social-engineering": Users,
  "incident-response": AlertTriangle,
  "log-analysis": FileSearch,
  "network-fundamentals": Network,
  "web-vulnerabilities": Globe,
};

const categoryLabels = {
  phishing: "Phishing",
  "password-security": "Password Security",
  "social-engineering": "Social Engineering",
  "incident-response": "Incident Response",
  "log-analysis": "Log Analysis",
  "network-fundamentals": "Network Fundamentals",
  "web-vulnerabilities": "Web Vulnerabilities",
};

const difficultyStyles = {
  beginner: "border-emerald-100 bg-emerald-50 text-emerald-700",
  intermediate: "border-amber-100 bg-amber-50 text-amber-700",
  advanced: "border-rose-100 bg-rose-50 text-rose-700",
};

const campaignLevels = [
  {
    level: 1,
    name: "Cyber Awareness",
    subtitle: "Recognize the threats around you",
    description:
      "Build your foundation by identifying phishing attempts, suspicious behaviour and common digital risks.",
    mode: "MCQ TRAINING",
    icon: Shield,
    accent: "from-sky-500 to-blue-600",
    soft: "bg-sky-50 text-sky-700",
    passingScore: 70,
    reward: 100,
  },
  {
    level: 2,
    name: "Security Fundamentals",
    subtitle: "Master the essential defence skills",
    description:
      "Strengthen your understanding of passwords, social engineering and network security fundamentals.",
    mode: "MCQ TRAINING",
    icon: Lock,
    accent: "from-violet-500 to-purple-600",
    soft: "bg-violet-50 text-violet-700",
    passingScore: 70,
    reward: 150,
  },
  {
    level: 3,
    name: "Threat Hunter",
    subtitle: "Investigate suspicious digital activity",
    description:
      "Inspect suspicious emails, audit password practices and uncover social engineering attempts through visual simulations.",
    mode: "VISUAL SIMULATIONS",
    icon: Radar,
    accent: "from-amber-500 to-orange-600",
    soft: "bg-amber-50 text-amber-700",
    passingScore: 70,
    reward: 200,
  },
  {
    level: 4,
    name: "Network Defender",
    subtitle: "Analyse and defend network environments",
    description:
      "Investigate network traffic and suspicious logs to identify malicious activity and protect infrastructure.",
    mode: "INTERACTIVE SIMULATIONS",
    icon: Network,
    accent: "from-cyan-500 to-teal-600",
    soft: "bg-cyan-50 text-cyan-700",
    passingScore: 70,
    reward: 250,
  },
  {
    level: 5,
    name: "Elite Incident Responder",
    subtitle: "Handle high-pressure security incidents",
    description:
      "Apply your skills to incident response and web application security investigations.",
    mode: "ELITE SIMULATIONS",
    icon: Swords,
    accent: "from-rose-500 to-red-600",
    soft: "bg-rose-50 text-rose-700",
    passingScore: 80,
    reward: 300,
  },
];

const unwrap = (response) => {
  let value = response;

  for (let i = 0; i < 3; i += 1) {
    if (!value || typeof value !== "object" || Array.isArray(value)) break;

    if (value.success === false) {
      throw new Error(value.message || "The request could not be completed.");
    }

    if (value.data !== undefined) {
      value = value.data;
      continue;
    }

    break;
  }

  return value;
};

const getMissionList = (response) => {
  const candidates = [
    response?.data,
    response?.missions,
    response?.data?.missions,
    response?.data?.data,
    response,
  ];

  return candidates.find(Array.isArray) || [];
};

const getProgressPayload = (response) => {
  const payload = unwrap(response);

  if (Array.isArray(payload)) return {};

  return payload || {};
};

const getCompletedMissionIds = (progress) => {
  const ids = new Set();

  const addId = (item) => {
    if (!item) return;

    const missionId =
      typeof item === "string"
        ? item
        : item.mission?._id ||
          item.mission?.id ||
          item.missionId ||
          item._id;

    if (missionId) ids.add(String(missionId));
  };

  const completedCollections = [
    progress.completedMissionIds,
    progress.completedMissions,
    progress.completedMissionDetails,
    progress.progress,
    progress.recentActivity,
  ];

  completedCollections.forEach((collection) => {
    if (Array.isArray(collection)) collection.forEach(addId);
  });

  return ids;
};

const getBackendCampaignLevels = (progress) => {
  const candidates = [
    progress.campaignLevels,
    progress.campaign?.levels,
    progress.campaign?.campaignLevels,
    progress.data?.campaignLevels,
  ];

  return candidates.find(Array.isArray) || [];
};

const getLevelAccess = (
  levelNumber,
  backendLevels,
  completedMissionIds,
  missions
) => {
  const backendLevel = backendLevels.find(
    (item) => Number(item.level || item.campaignLevel) === levelNumber
  );

  const levelMissions = missions.filter(
    (mission) => Number(mission.campaignLevel) === levelNumber
  );

  const completedCount = levelMissions.filter((mission) =>
    completedMissionIds.has(String(mission._id || mission.id))
  ).length;

  const isCompleted =
    backendLevel?.isCompleted ??
    backendLevel?.completed ??
    (levelMissions.length > 0 && completedCount === levelMissions.length);

  const isUnlocked =
    backendLevel?.isUnlocked ??
    backendLevel?.unlocked ??
    (levelNumber === 1);

  return {
    isUnlocked: Boolean(isUnlocked),
    isCompleted: Boolean(isCompleted),
    completedCount:
      Number(
        backendLevel?.completedMissions ??
          backendLevel?.completedCount ??
          completedCount
      ) || 0,
    totalMissions:
      Number(backendLevel?.totalMissions ?? levelMissions.length) ||
      levelMissions.length,
  };
};

const MissionCard = ({ mission, completed, locked, onStart }) => {
  const Icon = categoryIcons[mission.category] || Shield;

  const difficultyStyle =
    difficultyStyles[mission.difficulty] ||
    "border-slate-200 bg-slate-100 text-slate-600";

  const isSimulation = mission.challengeMode === "simulation";

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 ${
        locked
          ? "border-slate-200 opacity-70"
          : "border-slate-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
      }`}
    >
      <div
        className={`h-1 w-full ${
          completed
            ? "bg-emerald-500"
            : isSimulation
              ? "bg-gradient-to-r from-amber-400 to-orange-500"
              : "bg-gradient-to-r from-indigo-500 to-violet-500"
        }`}
      />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Icon size={23} />
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            {completed && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase text-emerald-700">
                <CheckCircle2 size={12} />
                Completed
              </span>
            )}

            {!completed && locked && (
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[10px] font-black uppercase text-slate-500">
                <Lock size={11} />
                Locked
              </span>
            )}

            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] font-black uppercase ${difficultyStyle}`}
            >
              {mission.difficulty || "General"}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600">
              {categoryLabels[mission.category] ||
                mission.category?.replaceAll("-", " ") ||
                "Cybersecurity"}
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {isSimulation ? "Simulation" : "MCQ Challenge"}
            </span>
          </div>

          <h3 className="mt-2 text-lg font-black leading-snug text-slate-900">
            {mission.title || "Untitled Mission"}
          </h3>

          <p className="mt-2 line-clamp-3 min-h-[66px] text-sm leading-6 text-slate-500">
            {mission.description ||
              "Complete this cybersecurity challenge to strengthen your skills."}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
              <Zap size={15} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Reward
              </p>
              <p className="text-sm font-black text-slate-800">
                {Number(mission.xpReward) || 0} XP
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-cyan-50 p-2 text-cyan-600">
              <Clock3 size={15} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Duration
              </p>
              <p className="text-sm font-black text-slate-800">
                {Number(mission.estimatedTime) || "—"} min
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStart(mission)}
          disabled={locked || !mission.slug}
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black transition ${
            completed
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
              : locked
                ? "cursor-not-allowed bg-slate-100 text-slate-400"
                : "bg-indigo-600 text-white shadow-md shadow-indigo-100 hover:-translate-y-0.5 hover:bg-indigo-700"
          }`}
        >
          {locked ? (
            <>
              <Lock size={15} />
              Complete Previous Level
            </>
          ) : completed ? (
            <>
              <CheckCircle2 size={16} />
              Review Mission
            </>
          ) : (
            <>
              <Play size={15} />
              Enter Mission
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </article>
  );
};const CampaignLevelCard = ({
  level,
  access,
  missions,
  completedMissionIds,
  expanded,
  onToggle,
  onStart,
}) => {
  const Icon = level.icon;

  const completedMissions = missions.filter((mission) =>
    completedMissionIds.has(String(mission._id || mission.id))
  ).length;

  const totalMissions = missions.length;
  const progressPercent =
    totalMissions > 0
      ? Math.min(100, Math.round((completedMissions / totalMissions) * 100))
      : 0;

  const isLocked = !access.isUnlocked;
  const isCompleted = access.isCompleted;

  return (
    <section
      className={`overflow-hidden rounded-3xl border bg-white shadow-sm transition ${
        isLocked
          ? "border-slate-200"
          : "border-slate-200 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40"
      }`}
    >
      <div className="p-5 sm:p-7">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div
            className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${level.accent} text-white shadow-lg`}
          >
            {isLocked ? <Lock size={27} /> : <Icon size={29} />}
            <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-xs font-black text-white">
              {level.level}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[1.5px] text-indigo-600">
                Campaign Level {level.level}
              </span>

              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-black tracking-wider text-slate-500">
                {level.mode}
              </span>

              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase text-emerald-700">
                  <CheckCircle2 size={11} />
                  Completed
                </span>
              )}

              {isLocked && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[9px] font-black uppercase text-slate-500">
                  <LockKeyhole size={11} />
                  Locked
                </span>
              )}
            </div>

            <h3 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
              {level.name}
            </h3>

            <p className="mt-1 text-sm font-semibold text-slate-600">
              {level.subtitle}
            </p>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
              {level.description}
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3 md:w-48">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Missions
              </p>
              <p className="mt-1 text-lg font-black text-slate-900">
                {completedMissions}/{totalMissions}
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-3">
              <p className="text-[10px] font-bold uppercase text-amber-600">
                XP Reward
              </p>
              <p className="mt-1 text-lg font-black text-amber-700">
                {level.reward}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <span>{progressPercent}% completed</span>
            <span className="text-slate-300">•</span>
            <span>Pass mark: {level.passingScore}%</span>
          </div>

          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-black text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            {expanded ? "Hide Missions" : "View Missions"}
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isCompleted
                ? "bg-emerald-500"
                : `bg-gradient-to-r ${level.accent}`
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {isLocked && (
          <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Lock size={13} />
            Complete every mission in the previous level to unlock this level.
          </p>
        )}
      </div>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-7">
          {missions.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <BookOpen className="mx-auto text-slate-300" size={28} />
              <p className="mt-3 text-sm font-bold text-slate-600">
                No missions have been added to this level yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {missions.map((mission) => {
                const missionId = String(mission._id || mission.id);
                const completed = completedMissionIds.has(missionId);

                return (
                  <MissionCard
                    key={missionId || mission.slug}
                    mission={mission}
                    completed={completed}
                    locked={isLocked}
                    onStart={onStart}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

const MissionExplorer = () => {
  const navigate = useNavigate();

  const [missions, setMissions] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [expandedLevels, setExpandedLevels] = useState([1]);

  const fetchCampaign = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [missionsResponse, progressResponse] = await Promise.all([
        getAllMissions(),
        getUserProgress(),
      ]);

      if (missionsResponse?.success === false) {
        throw new Error(
          missionsResponse.message || "Unable to load campaign missions."
        );
      }

      const missionList = getMissionList(missionsResponse);

      if (!Array.isArray(missionList)) {
        throw new Error("The missions API returned an invalid response.");
      }

      const progressPayload = getProgressPayload(progressResponse);

      setMissions(
        missionList.filter((mission) => Number(mission.campaignLevel) >= 1)
      );
      setProgress(progressPayload);
    } catch (err) {
      console.error("Campaign loading error:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong while loading your campaign."
      );
      setMissions([]);
      setProgress({});
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCampaign();
  }, [fetchCampaign]);

  const completedMissionIds = useMemo(
    () => getCompletedMissionIds(progress),
    [progress]
  );

  const backendLevels = useMemo(
    () => getBackendCampaignLevels(progress),
    [progress]
  );

  const levelData = useMemo(
    () =>
      campaignLevels.map((level) => {
        const levelMissions = missions
          .filter(
            (mission) => Number(mission.campaignLevel) === level.level
          )
          .filter((mission) => {
            const searchTerm = search.trim().toLowerCase();

            const matchesSearch =
              !searchTerm ||
              mission.title?.toLowerCase().includes(searchTerm) ||
              mission.description?.toLowerCase().includes(searchTerm) ||
              mission.category?.toLowerCase().includes(searchTerm);

            const matchesCategory =
              category === "all" || mission.category === category;

            const matchesDifficulty =
              difficulty === "all" || mission.difficulty === difficulty;

            return matchesSearch && matchesCategory && matchesDifficulty;
          });

        return {
          ...level,
          missions: levelMissions,
          access: getLevelAccess(
            level.level,
            backendLevels,
            completedMissionIds,
            missions
          ),
        };
      }),
    [missions, backendLevels, completedMissionIds, search, category, difficulty]
  );

  const allMissionsCount = missions.length;

  const totalXP = missions.reduce(
    (total, mission) => total + (Number(mission.xpReward) || 0),
    0
  );

  const completedCount = missions.filter((mission) =>
    completedMissionIds.has(String(mission._id || mission.id))
  ).length;

  const overallProgress =
    allMissionsCount > 0
      ? Math.round((completedCount / allMissionsCount) * 100)
      : 0;

  const activeLevel =
    levelData.find((item) => item.access.isUnlocked && !item.access.isCompleted) ||
    levelData.find((item) => item.access.isUnlocked) ||
    levelData[0];

  const hasActiveFilters =
    search.trim() !== "" || category !== "all" || difficulty !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setDifficulty("all");
  };

  const toggleLevel = (levelNumber) => {
    setExpandedLevels((current) =>
      current.includes(levelNumber)
        ? current.filter((item) => item !== levelNumber)
        : [...current, levelNumber]
    );
  };

  const handleStartMission = (mission) => {
    if (!mission?.slug) return;

    const level = levelData.find(
      (item) => item.level === Number(mission.campaignLevel)
    );

    if (!level?.access.isUnlocked) return;

    navigate(`/missions/${encodeURIComponent(mission.slug)}`);
  };

  return (
    <main className="cq-page-background min-h-screen px-4 py-7 text-slate-800 sm:px-7 sm:py-9 lg:px-10">
      <div className="mx-auto max-w-[1450px]">
        <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Link to="/dashboard" className="transition hover:text-indigo-600">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-indigo-600">Campaign</span>
        </div>

        <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 p-6 text-white shadow-xl shadow-indigo-200/50 sm:p-9 lg:p-11">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border-[55px] border-white/[0.05]" />
          <div className="pointer-events-none absolute -bottom-36 right-1/3 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative z-10 grid gap-9 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-[10px] font-black uppercase tracking-[1.5px] text-cyan-200">
                <Crosshair size={14} />
                CyberQuest Training Campaign
              </div>

              <h1 className="max-w-2xl text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                Your mission.
                <span className="mt-1 block text-cyan-300">
                  Your evolution.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">
                Progress through five stages of cybersecurity training.
                Start with awareness, sharpen your skills, investigate threats
                and become an elite incident responder.
              </p>              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (activeLevel) {
                      setExpandedLevels((current) =>
                        current.includes(activeLevel.level)
                          ? current
                          : [...current, activeLevel.level]
                      );

                      document
                        .getElementById(`campaign-level-${activeLevel.level}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }
                  }}
                  disabled={loading || !activeLevel}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-black text-indigo-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-cyan-50 disabled:opacity-50"
                >
                  <Play size={16} />
                  Continue Campaign
                  <ArrowRight size={16} />
                </button>

                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Target size={16} />
                  My Dashboard
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-indigo-100">
                      Overall campaign progress
                    </p>
                    <p className="mt-2 text-3xl font-black">
                      {loading ? "—" : `${overallProgress}%`}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/15 text-cyan-200">
                    <Trophy size={25} />
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-cyan-300 transition-all duration-700"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>

                <p className="mt-2 text-[11px] font-semibold text-indigo-100">
                  {completedCount} of {allMissionsCount} missions completed
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <BookOpen size={19} className="text-cyan-200" />
                <p className="mt-3 text-2xl font-black">
                  {loading ? "—" : allMissionsCount}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-indigo-100">
                  Campaign missions
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <Zap size={19} className="text-amber-200" />
                <p className="mt-3 text-2xl font-black">
                  {loading ? "—" : totalXP}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-indigo-100">
                  Available XP
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                <Layers3 size={19} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Campaign structure
                </p>
                <p className="text-lg font-black text-slate-900">5 Levels</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                <ShieldCheck size={19} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Unlock system
                </p>
                <p className="text-lg font-black text-slate-900">
                  Sequential
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                <Trophy size={19} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Completion target
                </p>
                <p className="text-lg font-black text-slate-900">
                  Earn every badge
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-7">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-indigo-600">
                <Sparkles size={16} />
                <span className="text-[10px] font-black uppercase tracking-[1.5px]">
                  The progression path
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Campaign levels
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Complete every mission in a level to unlock the next stage.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-500 shadow-sm">
              <Compass size={15} className="text-indigo-600" />
              5 stages • Beginner to Elite
            </span>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-52 animate-pulse rounded-3xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-12 text-center">
              <AlertTriangle className="mx-auto text-rose-600" size={30} />
              <h3 className="mt-4 text-lg font-black text-rose-800">
                Couldn't load your campaign
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-rose-600">
                {error}
              </p>
              <button
                type="button"
                onClick={fetchCampaign}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {levelData.map((item) => (
                <div
                  key={item.level}
                  id={`campaign-level-${item.level}`}
                  className="scroll-mt-24"
                >
                  <CampaignLevelCard
                    level={item}
                    access={item.access}
                    missions={item.missions}
                    completedMissionIds={completedMissionIds}
                    expanded={expandedLevels.includes(item.level)}
                    onToggle={() => toggleLevel(item.level)}
                    onStart={handleStartMission}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        {!loading && !error && (
          <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5">
              <div className="mb-2 flex items-center gap-2 text-indigo-600">
                <SlidersHorizontal size={16} />
                <span className="text-[10px] font-black uppercase tracking-[1.5px]">
                  Find a mission
                </span>
              </div>

              <h2 className="text-xl font-black text-slate-900">
                Mission filters
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Search within the campaign and narrow down missions by topic.
              </p>
            </div>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search mission name, description or category..."
                aria-label="Search campaign missions"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-11 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
              <div>
                <label
                  htmlFor="campaign-category"
                  className="mb-2 block text-[10px] font-black uppercase tracking-wider text-slate-500"
                >
                  Category
                </label>
                <select
                  id="campaign-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400 focus:bg-white"
                >
                  <option value="all">All categories</option>
                  {Object.entries(categoryLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="campaign-difficulty"
                  className="mb-2 block text-[10px] font-black uppercase tracking-wider text-slate-500"
                >
                  Difficulty
                </label>
                <select
                  id="campaign-difficulty"
                  value={difficulty}
                  onChange={(event) => setDifficulty(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400 focus:bg-white"
                >
                  <option value="all">All difficulties</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>

              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className="self-end inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RefreshCw size={15} />
                Clear filters
              </button>
            </div>

            {hasActiveFilters && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                <span className="text-xs font-bold text-slate-400">
                  Active:
                </span>
                {search.trim() && (
                  <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                    {search.trim()}
                  </span>
                )}
                {category !== "all" && (
                  <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700">
                    {categoryLabels[category]}
                  </span>
                )}
                {difficulty !== "all" && (
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold capitalize text-amber-700">
                    {difficulty}
                  </span>
                )}
                <span className="text-xs font-semibold text-slate-400">
                  {levelData.reduce(
                    (count, item) => count + item.missions.length,
                    0
                  )}{" "}
                  matching missions
                </span>
              </div>
            )}
          </section>
        )}

        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 py-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} CyberQuest. Learn. Practice. Defend.
          </p>
          <Link
            to="/dashboard"
            className="font-bold text-indigo-600 transition hover:text-indigo-800"
          >
            Back to Dashboard
          </Link>
        </footer>
      </div>
    </main>
  );
};

export default MissionExplorer;