
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Shield,
  Lock,
  Users,
  AlertTriangle,
  FileSearch,
  Network,
  Globe,
  Clock3,
  Zap,
  Target,
  BookOpen,
  CheckCircle2,
  Play,
  RefreshCw,
  Sparkles,
  Trophy,
  Award,
  ShieldCheck,
  ListChecks,
} from "lucide-react";

import { getMissionBySlug } from "../../services/missionAPI";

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

const categoryStyles = {
  phishing: "bg-blue-50 text-blue-600",
  "password-security": "bg-violet-50 text-violet-600",
  "social-engineering": "bg-pink-50 text-pink-600",
  "incident-response": "bg-rose-50 text-rose-600",
  "log-analysis": "bg-amber-50 text-amber-600",
  "network-fundamentals": "bg-cyan-50 text-cyan-600",
  "web-vulnerabilities": "bg-emerald-50 text-emerald-600",
};

const difficultyStyles = {
  beginner: "border-emerald-100 bg-emerald-50 text-emerald-700",
  intermediate: "border-amber-100 bg-amber-50 text-amber-700",
  advanced: "border-rose-100 bg-rose-50 text-rose-700",
};

const MissionDetails = () => {
  const { slug } = useParams();

  const [mission, setMission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMission = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMissionBySlug(slug);

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to load mission."
        );
      }

      const missionData =
        response.data || response.mission || null;

      if (!missionData) {
        throw new Error("Mission information was not found.");
      }

      setMission(missionData);
    } catch (err) {
      console.error("Mission details error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load mission."
      );

      setMission(null);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchMission();
  }, [fetchMission]);

  if (loading) {
    return (
      <main className="cq-page-background flex min-h-screen items-center justify-center px-5">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <RefreshCw size={30} className="animate-spin" />
          </div>

          <h2 className="mt-5 text-lg font-black text-slate-800">
            Preparing Mission Briefing
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Loading mission information...
          </p>
        </div>
      </main>
    );
  }

  if (error || !mission) {
    return (
      <main className="cq-page-background flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertTriangle size={32} />
        </div>

        <h1 className="mt-6 text-2xl font-black text-slate-900">
          Mission Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
          {error ||
            "This mission does not exist or is currently unavailable."}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={fetchMission}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>

          <Link
            to="/missions"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back to Missions
          </Link>
        </div>
      </main>
    );
  }

  const Icon = categoryIcons[mission.category] || Shield;

  const iconStyle =
    categoryStyles[mission.category] || "bg-indigo-50 text-indigo-600";

  const difficultyStyle =
    difficultyStyles[mission.difficulty] ||
    "border-slate-200 bg-slate-50 text-slate-600";

  const objectives = Array.isArray(mission.objectives)
    ? mission.objectives
    : [];

  const questionCount = Array.isArray(mission.questions)
    ? mission.questions.length
    : 0;

  const xpReward = Number(mission.xpReward) || 0;
  const estimatedTime = Number(mission.estimatedTime) || 0;

  const challengePath =
    `/missions/${encodeURIComponent(slug)}/play`;

  return (
    <main className="cq-page-background min-h-screen px-5 py-8 sm:px-8 sm:py-10 lg:px-10">

      <div className="mx-auto max-w-[1200px]">

        {/* BREADCRUMB */}
        <div className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400">
          <Link
            to="/dashboard"
            className="transition hover:text-indigo-600"
          >
            Dashboard
          </Link>

          <span>/</span>

          <Link
            to="/missions"
            className="transition hover:text-indigo-600"
          >
            Mission Explorer
          </Link>

          <span>/</span>

          <span className="text-indigo-600">
            Mission Briefing
          </span>
        </div>

        {/* BACK BUTTON */}
        <Link
          to="/missions"
          className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-indigo-600"
        >
          <ArrowLeft size={17} />
          Back to Mission Explorer
        </Link>

        {/* HERO / MISSION BRIEFING */}
        <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-7 text-white shadow-xl shadow-indigo-200/60 sm:p-10 lg:p-12">

          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border-[55px] border-white/[0.06]" />

          <div className="pointer-events-none absolute -bottom-40 right-40 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative z-10">

            {/* BADGES */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white">
                <Icon size={15} />
                {categoryLabels[mission.category] ||
                  mission.category?.replaceAll("-", " ") ||
                  "Cybersecurity"}
              </span>

              <span
                className={`rounded-full border px-4 py-2 text-xs font-black capitalize ${difficultyStyle}`}
              >
                {mission.difficulty || "General"}
              </span>
            </div>

            {/* TITLE */}
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-black uppercase tracking-[2px] text-cyan-200">
                Mission Briefing
              </p>

              <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {mission.title}
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">
                {mission.description ||
                  "Prepare yourself for this cybersecurity challenge and test your knowledge."}
              </p>
            </div>

            {/* QUICK STATS */}
            <div className="mt-9 grid gap-3 sm:grid-cols-3">

              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="rounded-xl bg-amber-300/20 p-3 text-amber-200">
                  <Zap size={23} />
                </div>

                <div>
                  <p className="text-xl font-black">
                    {xpReward} XP
                  </p>
                  <p className="mt-1 text-xs font-semibold text-indigo-100">
                    XP Reward
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="rounded-xl bg-cyan-300/20 p-3 text-cyan-100">
                  <Clock3 size={23} />
                </div>

                <div>
                  <p className="text-xl font-black">
                    {estimatedTime || "—"} Min
                  </p>
                  <p className="mt-1 text-xs font-semibold text-indigo-100">
                    Estimated Time
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="rounded-xl bg-violet-300/20 p-3 text-violet-100">
                  <BookOpen size={23} />
                </div>

                <div>
                  <p className="text-xl font-black">
                    {questionCount}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-indigo-100">
                    Challenge Questions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_1fr]">

          {/* OBJECTIVES */}
          <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">

            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Target size={24} />
              </div>

              <div>
                <h2 className="text-xl font-black text-slate-900">
                  Mission Objectives
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  What you will learn in this mission
                </p>
              </div>
            </div>

            {objectives.length > 0 ? (
              <div className="space-y-4">
                {objectives.map((objective, index) => (
                  <div
                    key={`${index}-${objective}`}
                    className="group flex items-start gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-indigo-100 hover:bg-indigo-50/50"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-600 shadow-sm">
                      <CheckCircle2 size={18} />
                    </div>

                    <div>
                      <p className="mb-1 text-[10px] font-black uppercase tracking-wider text-indigo-500">
                        Objective {String(index + 1).padStart(2, "0")}
                      </p>

                      <p className="text-sm font-medium leading-6 text-slate-700">
                        {objective}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 p-6 text-center">
                <ListChecks
                  size={28}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 text-sm text-slate-500">
                  No specific objectives are available for this mission.
                </p>
              </div>
            )}
          </article>

          {/* MISSION SUMMARY */}
          <aside className="space-y-6">

            <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <BookOpen size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    Mission Summary
                  </h2>

                  <p className="text-xs text-slate-400">
                    Mission details at a glance
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <span className="text-sm text-slate-500">
                    Difficulty
                  </span>

                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold capitalize text-slate-700">
                    {mission.difficulty || "General"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <span className="text-sm text-slate-500">
                    XP Reward
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-sm font-black text-amber-600">
                    <Zap size={16} />
                    {xpReward} XP
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <span className="text-sm text-slate-500">
                    Duration
                  </span>

                  <span className="text-sm font-bold text-slate-800">
                    {estimatedTime ? `${estimatedTime} minutes` : "Not specified"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <span className="text-sm text-slate-500">
                    Questions
                  </span>

                  <span className="text-sm font-bold text-slate-800">
                    {questionCount}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-slate-500">
                    Objectives
                  </span>

                  <span className="text-sm font-bold text-slate-800">
                    {objectives.length}
                  </span>
                </div>
              </div>
            </article>

            {/* REWARD CARD */}
            <article className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-6">
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-200/30 blur-2xl" />

              <div className="relative z-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
                  <Trophy size={22} />
                </div>

                <h3 className="mt-4 text-lg font-black text-slate-900">
                  Earn Your Reward
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Complete the challenge successfully to earn the
                  mission XP reward.
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <Zap size={19} className="text-amber-600" />
                  <span className="text-2xl font-black text-amber-700">
                    {xpReward} XP
                  </span>
                </div>
              </div>
            </article>
          </aside>
        </section>

        {/* START CHALLENGE CTA */}
        <section className="relative mt-8 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-7 sm:p-9">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-indigo-100/60 blur-2xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2 text-indigo-600">
                <Sparkles size={18} />
                <span className="text-xs font-black uppercase tracking-[1.5px]">
                  Your Challenge Awaits
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Ready to Begin?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Review the objectives, prepare yourself and put your
                cybersecurity knowledge to the test.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-emerald-600" />
                  Interactive Challenge
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Award size={15} className="text-amber-600" />
                  Earn XP
                </span>
              </div>
            </div>

            <Link
              to={challengePath}
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 text-sm font-black text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              <Play size={19} />
              Start Challenge
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-slate-200 py-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} CyberQuest. Learn. Practice. Defend.
          </p>

          <Link
            to="/missions"
            className="font-bold text-indigo-600 transition hover:text-indigo-800"
          >
            Explore More Missions
          </Link>
        </footer>
      </div>
    </main>
  );
};

export default MissionDetails;
