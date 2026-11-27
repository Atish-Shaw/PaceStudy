import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-30 w-full border-b border-white/10 bg-[#08080A]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:h-20">
        {/* Brand Logo */}
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-white sm:text-2xl"
        >
          Pace<span className="text-[#FC4C02]">Study.</span>
        </Link>

        {/* Action Buttons (Visible on all screens, tighter gap & balanced sizing) */}
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-xl border border-white/12 bg-[#121218]/90 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white sm:px-5"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="inline-flex items-center justify-center rounded-xl bg-[#FC4C02] px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(252,76,2,0.28)] transition hover:bg-[#ff6426] sm:px-5"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}