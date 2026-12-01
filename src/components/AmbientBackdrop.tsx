/**
 * Fixed 2-layer obsidian editorial backdrop:
 * 1. Masked 64px gold architectural grid
 * 2. Three slow-drifting aurora glow orbs (luxury gold, antique bronze, deep forest)
 */
export function AmbientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Architectural Grid */}
      <div className="bg-obsidian-grid absolute inset-0" />

      {/* Orb 1: Warm Luxury Gold (top-left) */}
      <div
        className="animate-aurora-orb absolute -top-36 left-[6%] h-[420px] w-[420px] rounded-full opacity-20 blur-[110px] sm:h-[540px] sm:w-[540px]"
        style={{
          background: 'radial-gradient(circle, rgba(195, 161, 107, 0.9) 0%, transparent 70%)',
          animationDuration: '18s',
        }}
      />

      {/* Orb 2: Antique Bronze / Amber (top-right) */}
      <div
        className="animate-aurora-orb absolute top-16 right-[4%] h-[460px] w-[460px] rounded-full opacity-[0.18] blur-[120px] sm:h-[580px] sm:w-[580px]"
        style={{
          background: 'radial-gradient(circle, rgba(154, 114, 58, 0.9) 0%, transparent 70%)',
          animationDuration: '23s',
          animationDelay: '-6s',
        }}
      />

      {/* Orb 3: Deep Forest Emerald & Gold Tint (bottom-center) */}
      <div
        className="animate-aurora-orb absolute -bottom-32 left-[35%] h-[380px] w-[380px] rounded-full opacity-25 blur-[115px] sm:h-[480px] sm:w-[480px]"
        style={{
          background: 'radial-gradient(circle, rgba(20, 58, 54, 0.95) 0%, transparent 70%)',
          animationDuration: '26s',
          animationDelay: '-11s',
        }}
      />
    </div>
  );
}
