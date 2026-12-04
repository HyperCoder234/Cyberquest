
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  LockKeyhole,
  Mail,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Shield,
  Loader2,
  AlertCircle,
} from "lucide-react";

import useAuthStore from "../../store/authStore";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { login, isLoading } = useAuthStore();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const email = formData.email.trim();

    if (!email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      const result = await login({
        email,
        password: formData.password,
      });

      if (result.success) {
        const destination =
          location.state?.from?.pathname || "/dashboard";

        navigate(destination, { replace: true });
      } else {
        setError(result.message || "Unable to sign in. Please try again.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <main className="cq-page-background relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[30px] border border-white bg-white shadow-2xl shadow-indigo-100/70 lg:grid-cols-2">

        {/* LEFT BRAND PANEL */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 p-12 text-white lg:flex">

          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[55px] border-white/5" />

          <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

          <Link to="/" className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h1 className="text-xl font-black">
                CyberQuest.
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-indigo-200">
                Cybersecurity Academy
              </p>
            </div>
          </Link>

          <div className="relative z-10 py-16">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold">
              <Sparkles size={15} />
              LEVEL UP YOUR SKILLS
            </div>

            <h2 className="text-4xl font-black leading-tight xl:text-5xl">
              Think Like a
              <span className="mt-2 block text-cyan-200">
                Defender.
              </span>
              Act Like a
              <span className="mt-2 block text-cyan-200">
                Professional.
              </span>
            </h2>

            <p className="mt-7 max-w-md leading-8 text-indigo-100">
              Enter the world of interactive cybersecurity training.
              Complete missions, earn XP and strengthen your digital
              defense skills.
            </p>

            <div className="mt-10 space-y-4">
              {[
                "Interactive cybersecurity missions",
                "Gamified learning and XP rewards",
                "Track your progress and achievements",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/20">
                    <Shield size={14} className="text-emerald-200" />
                  </div>

                  <span className="text-sm font-medium text-indigo-50">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-xs text-indigo-200">
            Learn. Practice. Defend. © {new Date().getFullYear()} CyberQuest.
          </p>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

          <div className="w-full max-w-md">

            <Link
              to="/"
              className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-indigo-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <div className="mb-8 lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white">
                  <ShieldCheck size={27} />
                </div>

                <span className="text-xl font-black text-slate-900">
                  CyberQuest.
                </span>
              </Link>
            </div>

            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <ShieldCheck size={30} />
              </div>

              <p className="text-xs font-black uppercase tracking-[3px] text-indigo-600">
                Welcome Back
              </p>

              <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Sign in to
                <span className="cq-gradient-text"> CyberQuest.</span>
              </h1>

              <p className="mt-3 leading-7 text-slate-500">
                Continue your cybersecurity journey and pick up
                where you left off.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50">
                  <Mail size={19} className="shrink-0 text-slate-400" />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-bold text-slate-700"
                  >
                    Password
                  </label>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50">
                  <LockKeyhole
                    size={19}
                    className="shrink-0 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:text-indigo-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-600"
                >
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={isLoading}
                className="cq-gradient-button flex w-full items-center justify-center gap-3 py-4 font-bold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={19} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In to Your Account
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-100" />
              <span className="text-xs font-semibold text-slate-400">
                NEW TO CYBERQUEST?
              </span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <p className="text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-indigo-600 transition hover:text-violet-600"
              >
                Create Account
              </Link>
            </p>

            <div className="mt-9 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} className="text-emerald-500" />
              Your account is protected with secure authentication.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
