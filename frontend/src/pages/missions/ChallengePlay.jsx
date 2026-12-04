
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Zap,
  Clock3,
  ShieldCheck,
  AlertTriangle,
  LoaderCircle,
  Target,
  Sparkles,
  Award,
  BookOpen,
  ChevronRight,
  RotateCcw,
  Home,
} from "lucide-react";

import api from "../../services/api";
import { getMissionBySlug } from "../../services/missionAPI";
import useAuthStore from "../../store/authStore";

const ChallengePlay = () => {
  const { slug } = useParams();

  const fetchCurrentUser = useAuthStore(
    (state) => state.fetchCurrentUser
  );

  const [mission, setMission] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [refreshWarning, setRefreshWarning] = useState("");

  const fetchMission = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMissionBySlug(slug);

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to load this mission."
        );
      }

      const missionData =
        response.data || response.mission || null;

      if (!missionData) {
        throw new Error("Mission information was not found.");
      }

      setMission(missionData);
      setAnswers({});
      setCurrentQuestion(0);
      setResult(null);
    } catch (err) {
      console.error("Challenge loading error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load mission."
      );
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchMission();
  }, [fetchMission]);

  const questions = Array.isArray(mission?.questions)
    ? mission.questions
    : [];

  const totalQuestions = questions.length;
  const question = questions[currentQuestion];

  const answeredCount = useMemo(
    () =>
      questions.filter(
        (item) =>
          Object.prototype.hasOwnProperty.call(answers, item._id) &&
          answers[item._id] !== undefined &&
          answers[item._id] !== ""
      ).length,
    [questions, answers]
  );

  const unansweredCount = totalQuestions - answeredCount;

  const questionProgress =
    totalQuestions > 0
      ? Math.round(((currentQuestion + 1) / totalQuestions) * 100)
      : 0;

  const answerProgress =
    totalQuestions > 0
      ? Math.round((answeredCount / totalQuestions) * 100)
      : 0;

  const selectedAnswer = question
    ? answers[question._id]
    : undefined;

  const isLastQuestion = currentQuestion === totalQuestions - 1;
  const isFirstQuestion = currentQuestion === 0;

  const selectAnswer = (value) => {
    if (!question || submitting || result) return;

    setAnswers((previous) => ({
      ...previous,
      [question._id]: value,
    }));

    setError("");
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setError("");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
      setError("");
    }
  };

  const handleQuestionJump = (index) => {
    if (submitting || result) return;

    setCurrentQuestion(index);
    setError("");
  };

  const handleSubmit = async () => {
    if (submitting || result) return;

    if (answeredCount !== totalQuestions) {
      setError(
        `You still have ${unansweredCount} unanswered ${
          unansweredCount === 1 ? "question" : "questions"
        }. Please complete all questions before submitting.`
      );
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const submission = {
        answers: questions.map((item) => ({
          questionId: item._id,
          selectedAnswer: answers[item._id],
        })),
      };

      const response = await api.post(
        `/challenges/${encodeURIComponent(slug)}/submit`,
        submission
      );

      if (!response?.data?.success) {
        throw new Error(
          response?.data?.message ||
            "Challenge submission failed."
        );
      }

      const resultData =
        response.data.data || response.data.result;

      if (!resultData) {
        throw new Error(
          "The server did not return the challenge result."
        );
      }

      // Display the result immediately after successful submission.
      setResult(resultData);

      // Refresh authentication data separately.
      // A refresh failure should not hide a successfully submitted result.
      try {
        await fetchCurrentUser();
      } catch (refreshError) {
        console.error("User refresh error:", refreshError);

        setRefreshWarning(
          "Your challenge was submitted successfully, but your profile could not be refreshed. Reload your dashboard to see updated XP."
        );
      }
    } catch (err) {
      console.error("Challenge submission error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to submit your challenge."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <main className="cq-page-background flex min-h-screen items-center justify-center px-5">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <LoaderCircle size={30} className="animate-spin" />
          </div>

          <h2 className="mt-5 text-lg font-black text-slate-900">
            Preparing Your Challenge
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Loading questions and mission information...
          </p>
        </div>
      </main>
    );
  }

  // MISSION ERROR
  if (error && !mission) {
    return (
      <main className="cq-page-background flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertTriangle size={32} />
        </div>

        <h1 className="mt-6 text-2xl font-black text-slate-900">
          Unable to Load Challenge
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
          {error}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={fetchMission}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
          >
            <RotateCcw size={16} />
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

  // EMPTY MISSION
  if (!mission || totalQuestions === 0) {
    return (
      <main className="cq-page-background flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
          <BookOpen size={30} />
        </div>

        <h1 className="mt-6 text-2xl font-black text-slate-900">
          No Questions Available
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
          This mission does not currently have any challenge questions.
        </p>

        <Link
          to="/missions"
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
        >
          Back to Missions
        </Link>
      </main>
    );
  }

  // RESULT SCREEN
  if (result) {
    const percentage = Math.min(
      100,
      Math.max(0, Number(result.percentage) || 0)
    );

    const passed = Boolean(result.passed);

    return (
      <main className="cq-page-background flex min-h-screen items-center justify-center px-5 py-10">
        <section className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl shadow-indigo-100/60">

          {/* RESULT HEADER */}
          <div
            className={`relative overflow-hidden px-7 py-10 text-center text-white sm:px-10 ${
              passed
                ? "bg-gradient-to-br from-indigo-700 to-violet-600"
                : "bg-gradient-to-br from-slate-700 to-slate-800"
            }`}
          >
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[40px] border-white/[0.06]" />

            <div className="relative z-10">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-amber-300">
                {passed ? (
                  <Trophy size={40} />
                ) : (
                  <Target size={40} />
                )}
              </div>

              <p className="mt-6 text-xs font-black uppercase tracking-[2px] text-indigo-100">
                Challenge Submitted
              </p>

              <h1 className="mt-3 text-3xl font-black sm:text-4xl">
                {passed ? "Excellent Work!" : "Challenge Completed"}
              </h1>

              <p className="mt-3 text-sm text-indigo-100">
                {mission.title}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-9">

            {/* SCORE */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
              <p className="text-xs font-black uppercase tracking-[1.5px] text-slate-400">
                Your Final Score
              </p>

              <p
                className={`mt-3 text-5xl font-black ${
                  passed ? "text-indigo-600" : "text-slate-700"
                }`}
              >
                {percentage}%
              </p>

              <p className="mt-2 text-sm font-semibold text-slate-500">
                {result.score} / {result.totalPoints} points
              </p>

              <div
                className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200"
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    passed ? "bg-indigo-600" : "bg-amber-500"
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>

            {/* RESULT STATS */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-600">
                  <Zap size={23} />
                </div>

                <p className="mt-3 text-2xl font-black text-amber-700">
                  +{Number(result.xpAwarded) || 0}
                </p>

                <p className="mt-1 text-xs font-bold text-amber-700/70">
                  XP Earned
                </p>
              </div>

              <div
                className={`rounded-2xl border p-5 text-center ${
                  passed
                    ? "border-emerald-100 bg-emerald-50"
                    : "border-rose-100 bg-rose-50"
                }`}
              >
                <div
                  className={`mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white ${
                    passed ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {passed ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <XCircle size={23} />
                  )}
                </div>

                <p
                  className={`mt-3 text-xl font-black ${
                    passed ? "text-emerald-700" : "text-rose-700"
                  }`}
                >
                  {passed ? "Passed" : "Not Passed"}
                </p>

                <p
                  className={`mt-1 text-xs font-bold ${
                    passed ? "text-emerald-700/70" : "text-rose-700/70"
                  }`}
                >
                  Mission Status
                </p>
              </div>
            </div>

            {/* REFRESH WARNING */}
            {refreshWarning && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                <AlertTriangle size={19} className="mt-0.5 shrink-0" />
                {refreshWarning}
              </div>
            )}

            {/* RESULT MESSAGE */}
            <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">
              <div className="flex items-start gap-3">
                <Award size={20} className="mt-0.5 shrink-0 text-indigo-600" />

                <div>
                  <h3 className="text-sm font-black text-indigo-900">
                    {passed
                      ? "Mission successfully cleared!"
                      : "Your attempt has been recorded."}
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-indigo-700">
                    {passed
                      ? "Great job! Your mission progress and earned XP have been recorded."
                      : "Keep learning and strengthen your cybersecurity knowledge through the other available missions."}
                  </p>
                </div>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link
                to="/missions"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-black text-white transition hover:bg-indigo-700"
              >
                Explore Missions
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                <Home size={17} />
                Go to Dashboard
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // ACTIVE CHALLENGE SCREEN
  return (
    <main className="cq-page-background min-h-screen px-5 py-8 sm:px-8 sm:py-10">

      <div className="mx-auto max-w-[1100px]">

        {/* TOP NAVIGATION */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={`/missions/${encodeURIComponent(slug)}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Exit Challenge
          </Link>

          <div className="flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-indigo-600 shadow-sm">
            <ShieldCheck size={15} />
            CyberQuest Challenge
          </div>
        </div>

        {/* CHALLENGE HEADER */}
        <header className="relative overflow-hidden rounded-[25px] bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200/60 sm:p-8">

          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[40px] border-white/[0.06]" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[2px] text-indigo-200">
                  Active Mission
                </p>

                <h1 className="mt-3 text-2xl font-black sm:text-3xl">
                  {mission.title}
                </h1>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold">
                <Clock3 size={17} className="text-cyan-200" />
                {mission.estimatedTime || "—"} min estimated
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <p className="text-xs font-semibold text-indigo-200">
                  Questions
                </p>
                <p className="mt-2 text-xl font-black">
                  {totalQuestions}
                </p>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/10 p-4">
                <p className="text-xs font-semibold text-indigo-200">
                  Answered
                </p>
                <p className="mt-2 text-xl font-black">
                  {answeredCount}/{totalQuestions}
                </p>
              </div>

              <div className="col-span-2 rounded-xl border border-white/15 bg-white/10 p-4 sm:col-span-1">
                <p className="text-xs font-semibold text-indigo-200">
                  XP Reward
                </p>
                <p className="mt-2 flex items-center gap-2 text-xl font-black">
                  <Zap size={19} className="text-amber-300" />
                  {mission.xpReward || 0} XP
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* PROGRESS */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[1.5px] text-indigo-600">
                Your Progress
              </p>

              <h2 className="mt-2 text-lg font-black text-slate-900">
                Question {currentQuestion + 1} of {totalQuestions}
              </h2>
            </div>

            <div className="text-right">
              <p className="text-xl font-black text-indigo-600">
                {answerProgress}%
              </p>
              <p className="text-xs font-semibold text-slate-400">
                Questions answered
              </p>
            </div>
          </div>

          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-500"
              style={{ width: `${questionProgress}%` }}
            />
          </div>
        </section>

        {/* QUESTION NAVIGATOR */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-black text-slate-800">
                Question Navigator
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Select a question to move directly to it.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                Current
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Answered
              </span>

              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                Pending
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {questions.map((item, index) => {
              const isCurrent = index === currentQuestion;
              const isAnswered =
                answers[item._id] !== undefined &&
                answers[item._id] !== "";

              let buttonStyle =
                "border-slate-200 bg-slate-50 text-slate-500 hover:border-indigo-300";

              if (isAnswered) {
                buttonStyle =
                  "border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400";
              }

              if (isCurrent) {
                buttonStyle =
                  "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200";
              }

              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => handleQuestionJump(index)}
                  disabled={submitting}
                  aria-label={`Go to question ${index + 1}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-black transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${buttonStyle}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </section>

        {/* QUESTION CARD */}
        <section className="mt-6 rounded-[25px] border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-indigo-700">
              <BookOpen size={14} />
              {question.questionType === "mcq"
                ? "Multiple Choice"
                : question.questionType === "true-false"
                  ? "True / False"
                  : question.questionType || "Question"}
            </span>

            <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-black text-amber-700">
              <Zap size={15} />
              {question.points || 0} Points
            </span>
          </div>

          {/* QUESTION TEXT */}
          <div className="mt-8">
            <p className="text-xs font-black uppercase tracking-[1.5px] text-slate-400">
              Question {currentQuestion + 1}
            </p>

            <h2 className="mt-3 text-xl font-black leading-relaxed text-slate-900 sm:text-2xl">
              {question.questionText}
            </h2>

            <p className="mt-3 text-sm text-slate-400">
              Select one answer from the options below.
            </p>
          </div>

          {/* ANSWER OPTIONS */}
          <div className="mt-8 space-y-3">
            {(Array.isArray(question.options) ? question.options : []).map(
              (option, index) => {
                const isSelected = selectedAnswer === option;

                return (
                  <button
                    key={`${question._id}-${index}`}
                    type="button"
                    onClick={() => selectAnswer(option)}
                    disabled={submitting}
                    aria-pressed={isSelected}
                    className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition duration-200 sm:p-5 ${
                      isSelected
                        ? "border-indigo-400 bg-indigo-50 shadow-sm shadow-indigo-100"
                        : "border-slate-200 bg-slate-50/60 hover:border-indigo-200 hover:bg-indigo-50/40"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black transition ${
                        isSelected
                          ? "bg-indigo-600 text-white"
                          : "bg-white text-slate-500 shadow-sm group-hover:bg-indigo-100 group-hover:text-indigo-700"
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span
                      className={`flex-1 text-sm font-semibold leading-6 sm:text-base ${
                        isSelected ? "text-indigo-900" : "text-slate-700"
                      }`}
                    >
                      {option}
                    </span>

                    <span className="shrink-0">
                      {isSelected ? (
                        <CheckCircle2
                          size={22}
                          className="text-indigo-600"
                        />
                      ) : (
                        <span className="block h-5 w-5 rounded-full border-2 border-slate-300 transition group-hover:border-indigo-400" />
                      )}
                    </span>
                  </button>
                );
              }
            )}
          </div>

          {/* VALIDATION ERROR */}
          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-700"
            >
              <AlertTriangle size={19} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {/* NAVIGATION BUTTONS */}
          <div className="mt-9 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row">
            <button
              type="button"
              onClick={handlePrevious}
              disabled={isFirstQuestion || submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {!isLastQuestion ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!selectedAnswer || submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-black text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Question
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={answeredCount !== totalQuestions || submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-black text-white shadow-md shadow-emerald-100 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Challenge
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            )}
          </div>
        </section>

        {/* ANSWER SUMMARY */}
        <section className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Target size={21} />
            </div>

            <div>
              <p className="text-sm font-black text-slate-800">
                Your Answer Summary
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {answeredCount} answered · {unansweredCount} remaining
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${answerProgress}%` }}
              />
            </div>

            <span className="text-xs font-black text-emerald-600">
              {answerProgress}%
            </span>
          </div>
        </section>

        {/* FINAL SUBMISSION REMINDER */}
        {isLastQuestion && (
          <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <p className="text-xs leading-6 text-amber-800">
                Review your answers before submitting. Once submitted,
                your attempt will be recorded and cannot be submitted
                again for this mission.
              </p>
            </div>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          <ShieldCheck
            size={13}
            className="mr-1 inline text-emerald-600"
          />
          Your answers are evaluated securely by the CyberQuest server.
        </p>
      </div>
    </main>
  );
};

export default ChallengePlay;
