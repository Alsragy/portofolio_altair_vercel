export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070d19]"
    >
      <div
        className="absolute -top-40 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full sm:h-[640px] sm:w-[1280px]"
        style={{
          background:
            'radial-gradient(ellipse at top center, rgba(37, 99, 235, 0.14) 0%, rgba(56, 189, 248, 0.10) 28%, rgba(14, 25, 45, 0.04) 58%, transparent 78%)',
        }}
      />
    </div>
  );
}
