export default function Background(){
    return(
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
    );
}