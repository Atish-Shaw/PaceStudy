export default function Background(){
    return(
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            >
                <div
                className="absolute -bottom-48 -left-48 h-170 w-195 rounded-full opacity-85 blur-[130px]"
                style={{
                    background:
                    "radial-gradient(circle at 30% 70%, #FF6B2B 0%, #EA4C10 38%, #9A2B09 68%, transparent 100%)",
                }}
                />
                {/* Secondary Top-Right Counter-Glow (Softer for readability) */}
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