import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AuthNavbar() {
    return(
        <nav className="relative z-10 border-b border-white/[0.08] bg-[#08080A]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            Pace<span className="text-[#FC4C02]">Study.</span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 mr-6 font-medium text-zinc-300 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </Link>
          </div>
        </div>
      </nav>
    )
};