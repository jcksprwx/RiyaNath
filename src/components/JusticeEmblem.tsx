/**
 * Animated CSS + SVG Justice Emblem:
 * Depicts the Taraju (Scales of Justice) gently balancing alongside
 * Lady Justice whose blindfold lifts away to reveal clear, open eyes —
 * echoing "Justice begins with understanding."
 */
export function JusticeEmblem() {
  return (
    <div
      className="relative inline-flex items-center gap-4 border border-gold/30 bg-forest-dark/55 px-4 py-3 backdrop-blur-sm"
      aria-label="Animated emblem of Justice with balanced scales and unblindfolded eyes of understanding"
      role="img"
    >
      <svg
        width="88"
        height="72"
        viewBox="0 0 110 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-gold"
        aria-hidden="true"
      >
        {/* Subtle rotating outer precision ring */}
        <circle
          cx="55"
          cy="45"
          r="41"
          stroke="currentColor"
          strokeWidth="0.6"
          strokeOpacity="0.28"
          strokeDasharray="3 5"
          className="animate-crest-ring"
        />

        {/* Central Pillar of the Taraju */}
        <path d="M55 12V77" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M43 77H67" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        <path d="M48 80H62" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.65" strokeLinecap="round" />

        {/* Classical Face of Justice (Unblindfolded) positioned behind/within the upper crest */}
        <g>
          {/* Head / Face contour */}
          <path
            d="M46 27C46 21.5 50 18 55 18C60 18 64 21.5 64 27C64 33 60 37.5 55 37.5C50 37.5 46 33 46 27Z"
            fill="#0E1F1E"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          {/* Open, clear eyes (not blindfolded anymore) */}
          <g className="animate-eye-clarity">
            <ellipse cx="51.5" cy="26.5" rx="1.6" ry="0.95" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="51.5" cy="26.5" r="0.45" fill="currentColor" />
            <ellipse cx="58.5" cy="26.5" rx="1.6" ry="0.95" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="58.5" cy="26.5" r="0.45" fill="currentColor" />
          </g>
          {/* Calm brow / nose / lips */}
          <path d="M55 27.5V30.5" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.7" strokeLinecap="round" />
          <path d="M53.2 33.2C54.3 33.8 55.7 33.8 56.8 33.2" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.75" strokeLinecap="round" />

          {/* Blindfold ribbon lifting upward off the eyes */}
          <g className="animate-blindfold-lift">
            <path
              d="M44.5 25.5C48 24.4 62 24.4 65.5 25.5V28.2C62 27.3 48 27.3 44.5 28.2V25.5Z"
              fill="#C3A16B"
              fillOpacity="0.28"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            {/* Flowing ribbon tail */}
            <path
              d="M65.5 26.8C68.5 26 70.5 27.5 72 29.5"
              stroke="currentColor"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* Animated Taraju (Balancing Beam & Pans) */}
        <g className="animate-taraju-beam">
          {/* Beam */}
          <path d="M22 43H88" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="55" cy="43" r="2" fill="#0E1F1E" stroke="currentColor" strokeWidth="1.1" />

          {/* Left Scale Pan (counter-rotated to hang true) */}
          <g className="animate-taraju-pan">
            <path d="M24 43L16 61H32L24 43Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
            <path
              d="M15.5 61C15.5 64.2 19.3 66.5 24 66.5C28.7 66.5 32.5 64.2 32.5 61"
              stroke="currentColor"
              strokeWidth="1.15"
            />
          </g>

          {/* Right Scale Pan (counter-rotated to hang true) */}
          <g className="animate-taraju-pan">
            <path d="M86 43L78 61H94L86 43Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
            <path
              d="M77.5 61C77.5 64.2 81.3 66.5 86 66.5C90.7 66.5 94.5 64.2 94.5 61"
              stroke="currentColor"
              strokeWidth="1.15"
            />
          </g>
        </g>
      </svg>

      <div className="flex flex-col">
        <span className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
          Clarity &amp; Equity
        </span>
        <span className="mt-1 font-serif text-sm text-soft-white/90 italic">
          Unblinded Understanding
        </span>
      </div>
    </div>
  );
}
