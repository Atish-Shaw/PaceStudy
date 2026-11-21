import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  Timer,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { register } from "../services/authService";

export default function Signup() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08080A] text-white">
        <div className="flex items-center gap-3 font-mono text-sm text-zinc-400">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FC4C02] animate-ping" />
          Loading...
        </div>
      </div>
    );
  }

  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);
    try {
      await register(username, email, password);
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to create account");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-[#08080A] text-white font-sans selection:bg-[#FC4C02] selection:text-white overflow-x-hidden">
      {/* Architectural Hairline Bento Grid Backdrop + Bottom-Left Terracotta Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -bottom-48 -left-48 h-[680px] w-[780px] rounded-full opacity-85 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle at 30% 70%, #FF6B2B 0%, #EA4C10 38%, #9A2B09 68%, transparent 100%)",
          }}
        />
        <div className="mx-auto grid h-full max-w-7xl grid-cols-1 border-x border-white/[0.06] md:grid-cols-3">
          <div className="border-b border-white/[0.06] md:border-b-0 md:border-r" />
          <div className="border-b border-white/[0.06] md:border-b-0 md:border-r" />
          <div />
        </div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/[0.08] bg-[#08080A]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            Pace<span className="text-[#FC4C02]">Study.</span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex min-h-[calc(100vh-81px)] items-center justify-center px-6 py-12">
        <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0F]/85 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:grid-cols-12">
          {/* Left Side — Connected Sign-Up Form */}
          <div className="p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FC4C02] animate-pulse" />
              Start your journey
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Create your <span className="text-[#FF6B2B]">account.</span>
            </h1>

            <p className="mt-3.5 max-w-md text-base leading-relaxed text-zinc-400">
              Build better study habits, track your subject splits, and make every
              session count.
            </p>

            {error && (
              <div className="mt-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Username */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  placeholder="Choose a username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setError("");
                    setUsername(e.target.value);
                  }}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-zinc-600 outline-none transition focus:border-[#FC4C02] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#FC4C02]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setError("");
                    setEmail(e.target.value);
                  }}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-zinc-600 outline-none transition focus:border-[#FC4C02] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#FC4C02]"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password (min 8 characters)"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setError("");
                      setPassword(e.target.value);
                    }}
                    required
                    minLength={8}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 pr-11 text-base text-white placeholder:text-zinc-600 outline-none transition focus:border-[#FC4C02] focus:bg-white/[0.05] focus:ring-1 focus:ring-[#FC4C02]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-base font-semibold text-[#08080A] shadow-[0_0_30px_rgba(255,255,255,0.14)] transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  "Creating account..."
                ) : (
                  <>
                    Create free account
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-zinc-400">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-medium text-white underline decoration-white/30 underline-offset-4 transition hover:text-[#FF6B2B] hover:decoration-[#FF6B2B]"
              >
                Login
              </Link>
            </p>
          </div>

          {/* Right Side — Minimalist Architectural Branding Panel */}
          <div className="relative hidden flex-col justify-between border-t border-white/[0.08] bg-gradient-to-b from-white/[0.02] to-[#160b07]/70 p-12 lg:col-span-5 lg:flex lg:border-t-0 lg:border-l">
            <div>
              <h2 className="mt-6 text-3xl font-semibold leading-snug tracking-tight text-white">
                Every great result starts with a{" "}
                <span className="text-[#FF6B2B]">single session.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                Treat your study hours like athletic training—log every block,
                see where your time goes, and stay consistent.
              </p>
            </div>

            {/* Clean Feature Pills & Bento Tiles */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                  <Timer className="h-5 w-5 text-[#FF6B2B]" />
                  <p className="mt-3 text-lg font-semibold text-white">Track</p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Every focused session
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/30 p-5 backdrop-blur-sm">
                  <Layers className="h-5 w-5 text-[#FF6B2B]" />
                  <p className="mt-3 text-lg font-semibold text-white">Split</p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Time across subjects
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-zinc-300">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF6B2B]" />
                  <span>Free forever for individual students</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF6B2B]" />
                  <span>Unlimited subject tags &amp; daily streaks</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}