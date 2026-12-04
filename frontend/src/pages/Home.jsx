
import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Terminal,
  Target,
  Zap,
  ArrowRight,
  Lock,
  Trophy,
  BrainCircuit,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  Code2,
  Network,
  Menu,
} from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Interactive Missions",
    description:
      "Solve realistic cybersecurity scenarios and sharpen your security skills through practical missions.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: Zap,
    title: "XP & Level Progression",
    description:
      "Earn experience points, unlock new levels and track your journey as you improve.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Terminal,
    title: "Learn by Doing",
    description:
      "Understand security concepts through hands-on challenges instead of passive learning.",
    color: "bg-cyan-50 text-cyan-600",
  },
];

const categories = [
  { icon: ShieldCheck, name: "Phishing Detection", color: "text-indigo-600 bg-indigo-50" },
  { icon: Lock, name: "Password Security", color: "text-emerald-600 bg-emerald-50" },
  { icon: BrainCircuit, name: "Social Engineering", color: "text-violet-600 bg-violet-50" },
  { icon: Network, name: "Network Fundamentals", color: "text-cyan-600 bg-cyan-50" },
  { icon: Code2, name: "Web Vulnerabilities", color: "text-rose-600 bg-rose-50" },
  { icon: Terminal, name: "Log Analysis", color: "text-amber-600 bg-amber-50" },
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Join CyberQuest and set up your cybersecurity learning profile.",
  },
  {
    number: "02",
    title: "Choose Your Mission",
    description: "Explore different security domains and select a challenge.",
  },
  {
    number: "03",
    title: "Complete & Level Up",
    description: "Solve challenges, earn XP and build your cybersecurity skills.",
  },
];

const Home = () => {
  return (
    <main className="cq-page-background min-h-screen overflow-hidden text-slate-800">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white shadow-lg shadow-indigo-200">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-xl font-black tracking-tight text-slate-900">
                CyberQuest<span className="text-indigo-600">.</span>
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
                Cybersecurity Academy
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            <a href="#features" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              Features
            </a>

            <a href="#missions" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              Learning Paths
            </a>

            <a href="#how-it-works" className="text-sm font-semibold text-slate-600 transition hover:text-indigo-600">
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="cq-gradient-button inline-flex items-center gap-2 px-5 py-3 text-sm font-bold"
            >
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:pb-28">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div className="cq-fade-up">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm">
              <Sparkles size={15} />
              NEXT GENERATION CYBERSECURITY TRAINING
            </div>

            <h2 className="max-w-3xl text-5xl font-black leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Become a
              <span className="cq-gradient-text block">
                Cyber Defender.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
              Step into the world of cybersecurity. Master real-world
              security concepts through interactive missions, practical
              challenges and gamified learning.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/register"
                className="cq-gradient-button inline-flex items-center justify-center gap-3 px-8 py-4 font-bold"
              >
                Start Your Journey
                <ArrowRight size={19} />
              </Link>

              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600"
              >
                Explore Platform
                <ChevronRight size={18} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Interactive learning
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Gamified progress
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative cq-fade-up">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-indigo-200/60 to-cyan-100/60 blur-2xl" />

            <div className="relative rounded-[30px] border border-white bg-white p-5 shadow-2xl shadow-indigo-200/40 sm:p-7">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                    Training Dashboard
                  </p>
                  <h3 className="mt-1 text-xl font-black text-slate-800">
                    Your Mission Control
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ShieldCheck size={24} />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-indigo-50 p-5">
                  <Zap className="text-indigo-600" size={23} />
                  <p className="mt-4 text-3xl font-black text-slate-800">
                    XP
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Earn rewards
                  </p>
                </div>

                <div className="rounded-2xl bg-cyan-50 p-5">
                  <Trophy className="text-cyan-600" size={23} />
                  <p className="mt-4 text-3xl font-black text-slate-800">
                    LEVEL
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Unlock progress
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-100 p-5">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-slate-800">
                    Learning Progress
                  </p>
                  <span className="text-sm font-bold text-indigo-600">
                    Keep Growing
                  </span>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-400" />
                </div>

                <div className="mt-3 flex justify-between text-xs text-slate-400">
                  <span>Learn</span>
                  <span>Practice</span>
                  <span>Master</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <Target size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Your next challenge awaits
                  </p>
                  <p className="text-xs text-slate-400">
                    Learn. Practice. Level up.
                  </p>
                </div>

                <ArrowRight className="ml-auto text-indigo-500" size={20} />
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Learn by Doing
                </p>
                <p className="text-xs text-slate-400">
                  Practical challenges
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[3px] text-indigo-600">
              Why CyberQuest
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
              More Than Just
              <span className="cq-gradient-text"> Learning.</span>
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              A practical learning experience designed to make
              cybersecurity engaging, interactive and rewarding.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="cq-card group p-8"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} transition group-hover:scale-110`}>
                  <feature.icon size={27} />
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-slate-800">
                  {feature.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING CATEGORIES */}
      <section id="missions" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-black uppercase tracking-[3px] text-indigo-600">
                Explore Learning Paths
              </span>

              <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
                Choose Your
                <span className="cq-gradient-text"> Battle.</span>
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-500">
                Explore essential cybersecurity domains and build
                practical knowledge one mission at a time.
              </p>
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 font-bold text-indigo-600 transition hover:gap-3"
            >
              Join CyberQuest
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.name}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50"
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${category.color}`}>
                  <category.icon size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Cybersecurity learning path
                  </p>
                </div>

                <ChevronRight className="ml-auto text-slate-300" size={20} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[3px] text-indigo-600">
              Your Journey
            </span>

            <h2 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">
              Three Steps to
              <span className="cq-gradient-text"> Level Up.</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative rounded-2xl border border-slate-100 bg-slate-50 p-8">
                <span className="text-5xl font-black text-indigo-100">
                  {step.number}
                </span>

                <h3 className="mt-5 text-xl font-extrabold text-slate-800">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 px-8 py-16 text-center shadow-2xl shadow-indigo-200 sm:px-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
              <ShieldCheck size={34} />
            </div>

            <h2 className="mt-8 text-3xl font-black leading-tight text-white sm:text-5xl">
              Your Cybersecurity Journey Starts Now.
            </h2>

            <p className="mt-5 leading-8 text-indigo-100">
              Build your skills, take on new challenges and become
              more confident in the digital world.
            </p>

            <Link
              to="/register"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50"
            >
              Create Free Account
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">

          <Link to="/" className="flex items-center gap-2">
            <ShieldCheck className="text-indigo-600" size={24} />
            <span className="font-black text-slate-800">
              CyberQuest.
            </span>
          </Link>

          <p className="text-center text-sm text-slate-400">
            Learn. Practice. Defend. © {new Date().getFullYear()} CyberQuest.
          </p>

          <div className="flex gap-5 text-sm font-semibold text-slate-500">
            <Link to="/login" className="transition hover:text-indigo-600">
              Login
            </Link>

            <Link to="/register" className="transition hover:text-indigo-600">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Home;
