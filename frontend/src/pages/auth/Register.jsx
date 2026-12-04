
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  LockKeyhole,
  Mail,
  ShieldCheck,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Shield,
} from "lucide-react";

import useAuthStore from "../../store/authStore";

const Register = () => {
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const passwordChecks = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
  };

  const passwordStrength = Object.values(passwordChecks).filter(Boolean).length;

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

    const username = formData.username.trim();
    const email = formData.email.trim();

    if (!/^[a-zA-Z0-9_]{3,30}$/.test(username)) {
      setError(
        "Username must be 3–30 characters and contain only letters, numbers or underscores."
      );
      return;
    }

    if (!Object.values(passwordChecks).every(Boolean)) {
      setError(
        "Please satisfy all password requirements before creating your account."
      );
      return;
    }

    try {
      const result = await register({
        username,
        email,
        password: formData.password,
      });

      if (result.success) {
        navigate("/dashboard", { replace: true });
      } else {
        setError(
          result.message || "Unable to create your account. Please try again."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  const PasswordRequirement = ({ passed, children }) => (
    <div className="flex items-center gap-2">
      {passed ? (
        <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />
      ) : (
        <XCircle size={15} className="shrink-0 text-slate-300" />
      )}

      <span className={passed ? "text-emerald-600" : "text-slate-400"}>
        {children}
      </span>
    </div>
  );

  const strengthLabel = [
    "Not started",
    "Weak",
    "Fair",
    "Good",
    "Strong",
  ][passwordStrength];

  const strengthColor = [
    "bg-slate-200",
    "bg-rose-400",
    "bg-amber-400",
    "bg-cyan-500",
    "bg-emerald-500",
  ][passwordStrength];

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
              START YOUR JOURNEY
            </div>

            <h2 className="text-4xl font-black leading-tight xl:text-5xl">
              Your Skills.
              <span className="mt-2 block text-cyan-200">
                Your Missions.
              </span>
              Your
              <span className="mt-2 block text-cyan-200">
                Next Level.
              </span>
            </h2>

            <p className="mt-7 max-w-md leading-8 text-indigo-100">
              Build your cybersecurity knowledge through practical
              challenges, interactive missions and rewarding
              learning experiences.
            </p>

            <div className="mt-10 space-y-4">
              {[
                "Learn essential cybersecurity concepts",
                "Complete interactive security missions",
                "Earn XP and track your achievements",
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

        {/* RIGHT REGISTRATION PANEL */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

          <div className="w-full max-w-md">

            <Link
              to="/"
              className="mb-9 inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-indigo-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <div className="mb-7 lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white">
                  <ShieldCheck size={27} />
                </div>

                <span className="text-xl font-black text-slate-900">
                  CyberQuest.
                </span>
              </Link>
            </div>

            <div className="mb-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <User size={29} />
              </div>

              <p className="text-xs font-black uppercase tracking-[3px] text-indigo-600">
                Join CyberQuest
              </p>

              <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Create Your
                <span className="cq-gradient-text"> Account.</span>
              </h1>

              <p className="mt-3 leading-7 text-slate-500">
                Create your profile and begin your cybersecurity
                learning journey.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* USERNAME */}
              <div>
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Username
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-50">
                  <User size={19} className="shrink-0 text-slate-400" />

                  <input
                    id="username"
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    autoComplete="username"
                    minLength={3}
                    maxLength={30}
                    pattern="[a-zA-Z0-9_]+"
                    title="Use letters, numbers and underscores only"
                    required
                    className="w-full bg-transparent py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  3–30 characters. Letters, numbers and underscores only.
                </p>
              </div>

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
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Password
                </label>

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
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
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

                {/* Password strength */}
                {formData.password.length > 0 && (
                  <div className="mt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
                        Password strength
                      </span>

                      <span className="text-xs font-bold text-slate-600">
                        {strengthLabel}
                      </span>
                    </div>

                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((segment) => (
                        <div
                          key={segment}
                          className={`h-1.5 flex-1 rounded-full ${
                            passwordStrength >= segment
                              ? strengthColor
                              : "bg-slate-100"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Password requirements */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Password requirements
                  </p>

                  <div className="grid grid-cols-2 gap-3 text-xs font-medium">
                    <PasswordRequirement passed={passwordChecks.length}>
                      8+ characters
                    </PasswordRequirement>

                    <PasswordRequirement passed={passwordChecks.uppercase}>
                      Uppercase letter
                    </PasswordRequirement>

                    <PasswordRequirement passed={passwordChecks.lowercase}>
                      Lowercase letter
                    </PasswordRequirement>

                    <PasswordRequirement passed={passwordChecks.number}>
                      At least one number
                    </PasswordRequirement>
                  </div>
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Your Account
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-100" />
              <span className="text-xs font-semibold text-slate-400">
                ALREADY A MEMBER?
              </span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>

            <p className="text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-indigo-600 transition hover:text-violet-600"
              >
                Sign In
              </Link>
            </p>

            <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={15} className="text-emerald-500" />
              Your information is protected by secure authentication.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Register;
