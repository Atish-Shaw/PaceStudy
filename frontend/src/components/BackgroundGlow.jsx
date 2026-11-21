export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute -top-72 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px]" />

      <div className="absolute -bottom-72 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[150px]" />
    </div>
  );
}
