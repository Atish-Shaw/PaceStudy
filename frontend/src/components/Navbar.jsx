
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="w-full border-b border-white/10 bg-[#08080A]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight">
          Pace<span className="text-[#FC4C02]">Study</span>
          <span className="text-[#FC4C02]">.</span>
        </Link>

        {/* Navigation links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          

          <Link to="/login" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-6 py-2.5 font-medium text-zinc-300 transition hover:border-white/25  hover:text-[#ff6426]">
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-[#FC4C02] hover:bg-[#ff6426] text-white px-5 py-2.5 rounded-lg font-semibold transition"
          >
            Get Started
          </Link>
        </div>

      </div>
    </nav>
  );
}
