interface MonogramLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function MonogramLogo({ variant = 'light', size = 'md' }: MonogramLogoProps) {
  const borderColor = variant === 'light' ? 'border-gold/75' : 'border-forest/40';
  const textColor = variant === 'light' ? 'text-gold' : 'text-forest';
  const boxSize = size === 'sm' ? 'h-10 w-10' : 'h-12 w-12';
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <span
      className={`relative inline-flex shrink-0 flex-col items-center justify-center border ${borderColor} bg-forest-dark/80 ${boxSize} ${textColor} transition-colors duration-300`}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-[2.5px] border border-gold/25" />

      {/* Advocate Scales Crest */}
      <svg
        viewBox="0 0 32 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={size === 'sm' ? 'h-3 w-5' : 'h-3.5 w-6'}
      >
        <path d="M16 2V13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M6 5H26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="16" cy="5" r="1.2" fill="currentColor" />
        <path d="M6 5L3.5 11.5H8.5L6 5Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
        <path d="M3.5 11.5C3.5 12.9 4.6 13.8 6 13.8C7.4 13.8 8.5 12.9 8.5 11.5" stroke="currentColor" strokeWidth="1" />
        <path d="M26 5L23.5 11.5H28.5L26 5Z" stroke="currentColor" strokeWidth="0.95" strokeLinejoin="round" />
        <path d="M23.5 11.5C23.5 12.9 24.6 13.8 26 13.8C27.4 13.8 28.5 12.9 28.5 11.5" stroke="currentColor" strokeWidth="1" />
      </svg>

      {/* RN Monogram */}
      <span className={`font-serif ${textSize} leading-none font-semibold tracking-[0.14em]`}>
        RN
      </span>
    </span>
  );
}
