export function RotatingBadge() {
  return (
    <div className="absolute -top-6 -right-6 z-10">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
          <defs>
            <path
              id="circle"
              d="M 50,50 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
            />
          </defs>
          <text
            className="fill-[var(--text-primary)]"
            fontSize="9.5"
            fontFamily="monospace"
            fontWeight="600"
            letterSpacing="2"
          >
            <textPath href="#circle">AVAILABLE FOR NEW PROJECTS ✦</textPath>
          </text>
        </svg>
        {/* Center arrow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[var(--text-primary)] text-lg font-bold">
            ↗
          </span>
        </div>
      </div>
    </div>
  );
}
