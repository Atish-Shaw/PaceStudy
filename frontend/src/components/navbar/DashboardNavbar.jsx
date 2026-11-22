import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function DashboardNavbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const navRef = useRef(null);

  const { logout } = useAuth();
  const navigate = useNavigate();

  // Close dropdown when clicking outside the navbar
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout functionality
  async function handleLogout() {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <nav
      ref={navRef}
      className="relative z-30 border-b border-white/[0.08] bg-[#08080A]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Left: Brand + Dropdown Menus */}
        <div className="flex items-center gap-8">

          <Link
            to="/dashboard"
            className="text-2xl font-extrabold tracking-tight"
          >
            Pace<span className="text-[#FC4C02]">Study.</span>
          </Link>

          <div className="flex items-center gap-2">

            {/* Dashboard Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(
                    openMenu === "dashboard" ? null : "dashboard"
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition cursor-pointer ${
                  openMenu === "dashboard"
                    ? "bg-white/10 text-white"
                    : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                Dashboard

                <ChevronDown
                  className={`h-4 w-4 text-zinc-400 transition-transform ${
                    openMenu === "dashboard"
                      ? "rotate-180 text-[#FF6B2B]"
                      : ""
                  }`}
                />
              </button>

              {openMenu === "dashboard" && (
                <div className="absolute left-0 mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-[#0E0E13]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">

                  <Link
                    to="/sessions"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3.5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    My Sessions
                  </Link>

                  <Link
                    to="/subjects"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3.5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    My Subjects
                  </Link>

                  <Link
                    to="/goals"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3.5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    My Goals
                  </Link>

                </div>
              )}
            </div>

            {/* Tracker Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(
                    openMenu === "tracker" ? null : "tracker"
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition cursor-pointer ${
                  openMenu === "tracker"
                    ? "bg-white/10 text-white"
                    : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                Tracker

                <ChevronDown
                  className={`h-4 w-4 text-zinc-400 transition-transform ${
                    openMenu === "tracker"
                      ? "rotate-180 text-[#FF6B2B]"
                      : ""
                  }`}
                />
              </button>

              {openMenu === "tracker" && (
                <div className="absolute left-0 mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-[#0E0E13]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">

                  <Link
                    to="/activities"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3.5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    My Activities
                  </Link>

                  <Link
                    to="/this-week"
                    onClick={() => setOpenMenu(null)}
                    className="block rounded-lg px-3.5 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"
                  >
                    This Week
                  </Link>

                </div>
              )}
            </div>

          </div>
        </div>

        {/* Right: Logout Button */}
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.08] cursor-pointer"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}
