import { useAuth } from "../hooks/useAuth";

export default function Background() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#070606]"
      >
        {/* Subtle Warm Top Diagonal Light Beam */}
        <div
          className="absolute -top-32 left-1/4 h-[620px] w-[720px] -rotate-12 rounded-full opacity-40 blur-[140px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 20%, #FF6B2B 0%, #FC4C02 35%, #6E1F06 60%, transparent 80%)",
          }}
        />

        {/* Faint Starlight / Dust Specks */}
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.35) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Top & Bottom Obsidian Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, transparent 35%, #070606 95%)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#08080A]"
    >
      <div
        className="absolute -bottom-48 -left-48 h-170 w-195 rounded-full opacity-85 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 30% 70%, #FF6B2B 0%, #EA4C10 38%, #9A2B09 68%, transparent 100%)",
        }}
      />
      <div
        className="absolute -top-40 -right-40 h-[560px] w-[640px] rounded-full opacity-35 blur-[140px]"
        style={{
          background:
            "radial-gradient(circle at 70% 30%, #FF6B2B 0%, #9A2B09 45%, #1E1B2E 75%, transparent 100%)",
        }}
      />
      <div className="mx-auto grid h-full max-w-7xl grid-cols-1 border-x border-white/6 md:grid-cols-3">
        <div className="border-b border-white/6 md:border-b-0 md:border-r" />
        <div className="border-b border-white/6 md:border-b-0 md:border-r" />
        <div />
      </div>
    </div>
  );
}