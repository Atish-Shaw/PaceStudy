import { useState, useRef, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const navItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Sessions", to: "/allsession" },
  { label: "Subjects", to: "/subjects" },
  { label: "Goals", to: "/goals" },
  //{ label: "Progress", to: "/progress" },
];

export default function DashboardNavbar() {
  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarRef = useRef(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Close avatar dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (avatarRef.current && !avatarRef.current.contains(event.target)) {
        setAvatarOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  async function handleLogout() {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  const displayName =
    user?.username || user?.email?.split("@")[0] || null;

  const userInitial = displayName
    ? displayName.slice(0, 2).toUpperCase()
    : null;

  return (
    <nav className="relative z-20 border-b border-white/8 bg-[#08080A]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Left: Brand + Direct Navigation Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/dashboard"
            className="text-2xl font-extrabold tracking-tight text-white"
          >
            Pace<span className="text-[#FC4C02]">Study.</span>
          </Link>

          <div className="flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right: Circle Avatar Menu */}
        <div ref={avatarRef} className="relative">
          <button
            type="button"
            onClick={() => setAvatarOpen((prev) => !prev)}
            aria-label="User menu"
            aria-expanded={avatarOpen}
            className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition cursor-pointer ${
              avatarOpen
                ? "border-[#FC4C02] bg-[#FC4C02]/20 text-white"
                : "border-white/15 bg-white/5 text-zinc-200 hover:border-white/30 hover:bg-white/10"
            }`}
          >
            {userInitial || <User className="h-4 w-4 text-zinc-300" />}
          </button>

          {avatarOpen && (
            <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-white/10 bg-[#0E0E13]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              {displayName && (
                <div className="mb-1 border-b border-white/8 px-3.5 py-2">
                  <p className="truncate text-xs font-medium text-white">
                    {displayName}
                  </p>
                  {user?.email && (
                    <p className="truncate text-[11px] text-zinc-500">
                      {user.email}
                    </p>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setAvatarOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3.5 py-2 text-left text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}