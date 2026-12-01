/**
 * Animated CSS + SVG Justice Emblem:
 * Depicts the Taraju (Scales of Justice) gracefully balancing alongside
 * Lady Justice whose blindfold lifts away to reveal clear, radiant eyes —
 * echoing "Justice begins with understanding."
 */
export function JusticeEmblem() {
  return (
    <div
      className="relative inline-flex w-full max-w-md flex-col items-center gap-4 overflow-hidden border border-gold/35 bg-forest-dark/80 px-5 py-5 backdrop-blur-sm sm:w-auto sm:max-w-none sm:flex-row sm:gap-6 sm:px-7 sm:py-5"
      aria-label="Animated emblem of Justice with balanced scales and unblindfolded eyes of understanding"
      role="img"
    >
      {/* Subtle animated gold shimmer sweep */}
      <span
        aria-hidden="true"
        className="animate-gold-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold/10 to-transparent"
      />

      {/* Corner hairline accents */}
      <span aria-hidden="true" className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-gold/50" />
      <span aria-hidden="true" className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-gold/50" />

      <div className="relative flex shrink-0 items-center justify-center">
        {/* Ambient golden pulse behind the emblem */}
        <span
          aria-hidden="true"
          className="animate-emblem-glow pointer-events-none absolute h-28 w-28 rounded-full bg-gold/15 blur-xl sm:h-32 sm:w-32"
        />

        <svg
          viewBox="0 0 130 106"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-28 w-36 text-gold sm:h-32 sm:w-40"
          aria-hidden="true"
        >
          {/* Outer rotating precision ring */}
          <circle
            cx="65"
            cy="53"
            r="49"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.32"
            strokeDasharray="3 5"
            className="animate-crest-ring"
          />

          {/* Inner counter-rotating fine ring */}
          <circle
            cx="65"
            cy="53"
            r="43"
            stroke="currentColor"
            strokeWidth="0.55"
            strokeOpacity="0.22"
            strokeDasharray="1.5 4.5"
            className="animate-crest-ring-reverse"
          />

          {/* Central Pillar of the Taraju */}
          <path d="M65 13V91" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M50 91H80" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M56 95H74" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" strokeLinecap="round" />

          {/* Radiant clarity rays around the face when unblindfolded */}
          <g className="animate-clarity-rays" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
            <path d="M65 13V16.5" />
            <path d="M51 17.5L53.5 20" />
            <path d="M79 17.5L76.5 20" />
            <path d="M46 28H49.5" />
            <path d="M84 28H80.5" />
          </g>

          {/* Classical Face of Justice (Unblindfolded) */}
          <g>
            {/* Head / Face contour */}
            <path
              d="M54.5 30C54.5 23.5 59.2 19.5 65 19.5C70.8 19.5 75.5 23.5 75.5 30C75.5 37 70.8 42.5 65 42.5C59.2 42.5 54.5 37 54.5 30Z"
              fill="#050506"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            {/* Open, clear eyes (not blindfolded anymore) */}
            <g className="animate-eye-clarity">
              <ellipse cx="60.8" cy="29.5" rx="2" ry="1.15" stroke="currentColor" strokeWidth="1" />
              <circle cx="60.8" cy="29.5" r="0.55" fill="currentColor" />
              <ellipse cx="69.2" cy="29.5" rx="2" ry="1.15" stroke="currentColor" strokeWidth="1" />
              <circle cx="69.2" cy="29.5" r="0.55" fill="currentColor" />
            </g>
            {/* Calm nose & lips */}
            <path d="M65 30.8V34.5" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.75" strokeLinecap="round" />
            <path d="M62.8 37.5C64.1 38.2 65.9 38.2 67.2 37.5" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.8" strokeLinecap="round" />

            {/* Blindfold ribbon lifting upward & fading away off the eyes */}
            <g className="animate-blindfold-lift">
              <path
                d="M52.5 28.2C57 26.8 73 26.8 77.5 28.2V31.5C73 30.3 57 30.3 52.5 31.5V28.2Z"
                fill="#C3A16B"
                fillOpacity="0.35"
                stroke="currentColor"
                strokeWidth="1"
              />
              {/* Flowing ribbon tail */}
              <path
                d="M77.5 29.8C81.5 28.8 84 30.8 86 33.2"
                stroke="currentColor"
                strokeWidth="0.95"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Animated Taraju (Balancing Beam & Pans) */}
          <g className="animate-taraju-beam">
            {/* Beam */}
            <path d="M24 50H106" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="65" cy="50" r="2.5" fill="#050506" stroke="currentColor" strokeWidth="1.25" />

            {/* Left Scale Pan (counter-rotated to hang true) */}
            <g className="animate-taraju-pan">
              <path d="M26 50L16 72H36L26 50Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
              <path
                d="M15.5 72C15.5 76 20.2 78.8 26 78.8C31.8 78.8 36.5 76 36.5 72"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </g>

            {/* Right Scale Pan (counter-rotated to hang true) */}
            <g className="animate-taraju-pan">
              <path d="M104 50L94 72H114L104 50Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
              <path
                d="M93.5 72C93.5 76 98.2 78.8 104 78.8C109.8 78.8 114.5 76 114.5 72"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </g>
          </g>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col text-center sm:text-left">
        <span className="text-[11px] font-semibold tracking-[0.26em] text-gold uppercase">
          Clarity &amp; Equity
        </span>
        <span className="mt-1.5 font-serif text-lg text-soft-white italic sm:text-xl">
          Unblinded Understanding
        </span>
        <span className="mt-2 h-px w-12 self-center bg-gold/50 sm:self-start" aria-hidden="true" />
      </div>
    </div>
  );
}
