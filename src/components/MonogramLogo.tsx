interface MonogramLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function MonogramLogo({ variant = 'light', size = 'md' }: MonogramLogoProps) {
  const boxSize =
    size === 'lg' ? 'h-20 w-20' : size === 'sm' ? 'h-11 w-11' : 'h-12 w-12';
  const bandFill = variant === 'light' ? '#F4F2EC' : '#142B2A';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${boxSize}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        {/* Circular Advocate Seal */}
        <circle
          cx="32"
          cy="32"
          r="30.5"
          fill="#0B0B0C"
          stroke="#C3A16B"
          strokeWidth="2"
        />
        <circle
          cx="32"
          cy="32"
          r="26.5"
          stroke="#C3A16B"
          strokeWidth="1"
          strokeOpacity="0.85"
        />

        {/* Advocate Band */}
        <path
          d="M32 18.5L20 13.5L19 22.5L26.5 19.8L21.5 41.5L28.5 42.5L31.3 21.5H32.7L35.5 42.5L42.5 41.5L37.5 19.8L45 22.5L44 13.5L32 18.5Z"
          fill={bandFill}
        />

        {/* RN Monogram */}
        <text
          x="32"
          y="54.5"
          textAnchor="middle"
          fill="#C3A16B"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="11.5"
          fontWeight="700"
          letterSpacing="1.8"
        >
          RN
        </text>
      </svg>
    </span>
  );
}
