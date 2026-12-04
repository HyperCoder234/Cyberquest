
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock3,
  Compass,
  Flame,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  TrendingUp,
  Zap,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";

import useAuthStore from "../../store/authStore";
import { getUserProgress } from "../../services/progressAPI";

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value) || 0);

const getInitials = (username = "Cyber Warrior") =>
  username
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "CW";

const StatCard = ({ title, value, subtitle, icon: Icon, iconClass, iconBg }) => (
  <article className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100/50 sm:p-6">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-semibold text-slate-500">{title}</p>
        <h3 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          {value}
        </h3>
        <p className="mt-2 text-xs font-medium text-slate-400">{subtitle}</p>
      </div>

      <div className={`rounded-2xl p-3 ${iconBg}`}>
        <Icon size={23} className={iconClass} />
      </div>
    </div>
  </article>
);

const ProgressBar = ({ value, color = "bg-indigo-600" }) => {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      className="h-2.5 overflow-hidden rounded-full bg-slate-100"
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuthStore();

  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const fetchProgress = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getUserProgress();

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to fetch your progress."
        );
      }

      setProgress(response.data || {});
    } catch (err) {
      console.error("Dashboard progress error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load dashboard progress."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProgress();
  }, [fetchProgress]);

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to log out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  const stats = progress?.stats || {};
  const recentActivity = progress?.recentActivity || [];
  const completedMissions = progress?.completedMissionDetails || [];

  const totalXP = stats.totalXP ?? user?.xp ?? 0;
  const currentLevel = stats.currentLevel ?? user?.level ?? 1;
  const completedCount = stats.completedMissions ?? 0;
  const totalMissions = stats.totalMissions ?? 0;

  const levelPercentage = Math.min(
    100,
    Math.max(0, stats.levelProgressPercentage ?? 0)
  );

  const completionPercentage = Math.min(
    100,
    Math.max(0, stats.completionPercentage ?? 0)
  );

  const xpRemaining = stats.xpNeededForNextLevel ?? 1000;

  const displayName = user?.username || "Cyber Warrior";

  const nextLevelXP = useMemo(() => {
    return formatNumber(xpRemaining);
  }, [xpRemaining]);

  const navigationItems = [
    {
      label: "Overview",
      icon: LayoutDashboard,
      path: "/dashboard",
      active: true,
    },
    {
      label: "Mission Explorer",
      icon: Compass,
      path: "/missions",
    },
  ];

  return (
    <div className="cq-page-background min-h-screen text-slate-800">

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-10">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight text-slate-900">
                CyberQuest<span className="text-indigo-600">.</span>
              </h1>
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-slate-400">
                Cybersecurity Academy
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    item.active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-black text-white">
                {getInitials(displayName)}
              </div>

              <div className="hidden lg:block">
                <p className="max-w-36 truncate text-sm font-bold text-slate-800">
                  {displayName}
                </p>
                <p className="text-xs text-slate-400">
                  Level {currentLevel} Warrior
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((previous) => !previous)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="hidden items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50 sm:flex"
            >
              {loggingOut ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <LogOut size={16} />
              )}
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
            <div className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
              >
                <LogOut size={18} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-[1500px] px-5 py-9 sm:px-8 sm:py-12 lg:px-10">

        {/* WELCOME BANNER */}
        <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-7 text-white shadow-xl shadow-indigo-200/60 sm:p-10 lg:p-12">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-40 right-48 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-indigo-50">
                <Sparkles size={15} />
                YOUR COMMAND CENTER
              </div>

              <h1 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Welcome back,
                <span className="mt-1 block text-cyan-200">
                  {displayName}!
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                Every challenge makes you stronger. Keep learning,
                complete your missions and build the skills to defend
                the digital world.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/missions"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-black text-indigo-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
                >
                  <Compass size={18} />
                  Explore Missions
                  <ArrowRight size={17} />
                </Link>

                <div className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white">
                  <Flame size={18} className="text-amber-300" />
                  Keep Your Momentum
                </div>
              </div>
            </div>

            <div className="relative flex min-w-[190px] items-center justify-center lg:mr-8">
              <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-[10px] border-white/15 bg-white/10 shadow-2xl backdrop-blur-sm sm:h-48 sm:w-48">
                <Trophy size={34} className="mb-2 text-amber-300" />
                <p className="text-4xl font-black">{currentLevel}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[2px] text-indigo-100">
                  Current Level
                </p>
              </div>

              <div className="absolute -right-2 top-2 rounded-xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Zap size={17} className="text-amber-300" />
                  <span className="text-sm font-black">
                    {formatNumber(totalXP)} XP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ERROR STATE */}
        {!loading && error && (
          <section className="mt-8 rounded-2xl border border-rose-200 bg-rose-50 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-rose-100 p-2 text-rose-600">
                  <AlertCircle size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-rose-800">
                    Unable to load your progress
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-rose-600">
                    {error}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={fetchProgress}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
            </div>
          </section>
        )}

        {/* LOADING STATE */}
        {loading ? (
          <section className="mt-8">
            <div className="mb-5 flex items-center gap-3 text-sm font-semibold text-slate-500">
              <RefreshCw size={18} className="animate-spin text-indigo-600" />
              Loading your command center...
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>

            <div className="mt-6 h-52 animate-pulse rounded-2xl border border-slate-200 bg-white" />
          </section>
        ) : (
          <>
            {/* STATISTICS */}
            <section className="mt-9">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[2px] text-indigo-600">
                    Performance Overview
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900">
                    Your Training Stats
                  </h2>
                </div>

                <span className="text-xs font-medium text-slate-400">
                  Updated from your latest progress
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                  title="Total Experience"
                  value={formatNumber(totalXP)}
                  subtitle="XP earned across missions"
                  icon={Zap}
                  iconClass="text-amber-600"
                  iconBg="bg-amber-50"
                />

                <StatCard
                  title="Current Level"
                  value={`Level ${currentLevel}`}
                  subtitle={`${nextLevelXP} XP until next level`}
                  icon={Trophy}
                  iconClass="text-indigo-600"
                  iconBg="bg-indigo-50"
                />

                <StatCard
                  title="Missions Completed"
                  value={`${completedCount}/${totalMissions}`}
                  subtitle="Successfully completed missions"
                  icon={Target}
                  iconClass="text-emerald-600"
                  iconBg="bg-emerald-50"
                />
              </div>
            </section>

            {/* PROGRESS PANELS */}
            <section className="mt-8 grid gap-5 xl:grid-cols-2">

              {/* LEVEL PROGRESS */}
              <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-indigo-600">
                      <TrendingUp size={19} />
                      <span className="text-xs font-black uppercase tracking-[1.5px]">
                        Level Progress
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-black text-slate-900">
                      Level {currentLevel}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Your journey to the next rank
                    </p>
                  </div>

                  <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600">
                    <Award size={25} />
                  </div>
                </div>

                <div className="mt-8 flex items-end justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-600">
                    {formatNumber(stats.xpInCurrentLevel ?? 0)} / 1000 XP
                  </p>

                  <p className="text-2xl font-black text-indigo-600">
                    {levelPercentage}%
                  </p>
                </div>

                <div className="mt-3">
                  <ProgressBar value={levelPercentage} />
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-indigo-50/70 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-600">
                    Remaining for next level
                  </span>
                  <span className="text-sm font-black text-indigo-700">
                    {nextLevelXP} XP
                  </span>
                </div>
              </article>

              {/* MISSION PROGRESS */}
              <article className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-emerald-600">
                      <Target size={19} />
                      <span className="text-xs font-black uppercase tracking-[1.5px]">
                        Mission Progress
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-black text-slate-900">
                      Training Completion
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      Your overall learning progress
                    </p>
                  </div>

                  <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                    <CheckCircle2 size={25} />
                  </div>
                </div>

                <div className="mt-8 flex items-end justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-600">
                    {completedCount} of {totalMissions} missions
                  </p>

                  <p className="text-2xl font-black text-emerald-600">
                    {completionPercentage}%
                  </p>
                </div>

                <div className="mt-3">
                  <ProgressBar
                    value={completionPercentage}
                    color="bg-emerald-500"
                  />
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-600">
                    Missions remaining
                  </span>
                  <span className="text-sm font-black text-emerald-700">
                    {Math.max(0, totalMissions - completedCount)}
                  </span>
                </div>
              </article>
            </section>

            {/* NEXT MISSION CTA */}
            <section className="relative mt-8 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-7 sm:p-9">
              <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-indigo-100/70 blur-2xl" />

              <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <div className="mb-3 flex items-center gap-2 text-indigo-600">
                    <Sparkles size={18} />
                    <span className="text-xs font-black uppercase tracking-[1.5px]">
                      Your Next Challenge Awaits
                    </span>
                  </div>

                  <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                    Ready to level up?
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    Explore cybersecurity missions, test your knowledge
                    and earn experience points as you progress.
                  </p>
                </div>

                <Link
                  to="/missions"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-black text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700"
                >
                  Browse Missions
                  <ArrowRight size={18} />
                </Link>
              </div>
            </section>

            {/* RECENT ACTIVITY */}
            <section className="mt-10">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                    <Activity size={21} />
                  </div>

                  <div>
                    <h2 className="text-xl font-black text-slate-900">
                      Recent Activity
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Your latest completed missions
                    </p>
                  </div>
                </div>

                <Link
                  to="/missions"
                  className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                >
                  View missions
                  <ArrowRight size={15} />
                </Link>
              </div>

              {recentActivity.length > 0 ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={`${activity.missionSlug}-${index}`}
                      className={`flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center ${
                        index !== recentActivity.length - 1
                          ? "border-b border-slate-100"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                          <CheckCircle2 size={23} />
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-800">
                            {activity.missionTitle}
                          </h3>

                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <Clock3 size={13} />
                            {formatDate(activity.completedAt)}
                            {activity.category && (
                              <>
                                <span>•</span>
                                <span className="capitalize">
                                  {activity.category.replaceAll("-", " ")}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 pl-16 sm:pl-0">
                        <div>
                          <p className="text-xs text-slate-400">Score</p>
                          <p className="mt-1 font-black text-emerald-600">
                            {activity.percentage}%
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-400">XP Earned</p>
                          <p className="mt-1 font-black text-amber-600">
                            +{formatNumber(activity.xpAwarded)} XP
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
                    <BookOpen size={27} />
                  </div>

                  <h3 className="mt-4 font-black text-slate-800">
                    Your journey starts here
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    You haven't completed any missions yet. Start your
                    first challenge and your activity will appear here.
                  </p>

                  <Link
                    to="/missions"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                  >
                    Find Your First Mission
                    <ArrowRight size={17} />
                  </Link>
                </div>
              )}
            </section>

            {/* COMPLETED MISSIONS */}
            <section className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-amber-50 p-2.5 text-amber-600">
                  <Trophy size={21} />
                </div>

                <div>
                  <h2 className="text-xl font-black text-slate-900">
                    Mission Achievements
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Your completed cybersecurity challenges
                  </p>
                </div>
              </div>

              {completedMissions.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {completedMissions.map((item) => (
                    <article
                      key={item.id}
                      className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 text-amber-600">
                          <Award size={24} />
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-emerald-700">
                          <CheckCircle2 size={12} />
                          Completed
                        </span>
                      </div>

                      <h3 className="mt-5 text-lg font-black text-slate-900">
                        {item.mission?.title || "Completed Mission"}
                      </h3>

                      <p className="mt-1 text-xs font-semibold capitalize text-slate-400">
                        {item.mission?.category?.replaceAll("-", " ") || "Mission"}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                            Score
                          </p>
                          <p className="mt-1 text-sm font-black text-slate-800">
                            {item.score}/{item.totalPoints}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                            Result
                          </p>
                          <p className="mt-1 text-sm font-black text-emerald-600">
                            {item.percentage}%
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                            XP Earned
                          </p>
                          <p className="mt-1 text-sm font-black text-amber-600">
                            +{formatNumber(item.xpAwarded)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-400">
                        <Clock3 size={14} />
                        {formatDate(item.completedAt)}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
                  <Trophy size={30} className="mx-auto text-slate-300" />
                  <p className="mt-3 font-bold text-slate-700">
                    No achievements yet
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Complete missions to build your achievement collection.
                  </p>
                </div>
              )}
            </section>
          </>
        )}

        {/* FOOTER */}
        <footer className="mt-14 flex flex-col justify-between gap-3 border-t border-slate-200 py-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} CyberQuest. Learn. Practice. Defend.
          </p>

          <Link
            to="/missions"
            className="inline-flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-800"
          >
            Continue Learning
            <ArrowRight size={14} />
          </Link>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;
