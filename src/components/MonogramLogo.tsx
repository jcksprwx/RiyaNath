interface MonogramLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function MonogramLogo({ variant = 'light', size = 'md' }: MonogramLogoProps) {
  const borderColor = variant === 'light' ? 'border-gold/70' : 'border-forest/40';
  const textColor = variant === 'light' ? 'text-gold' : 'text-forest';
  const boxSize = size === 'sm' ? 'h-9 w-9 text-sm' : 'h-10 w-10 text-base';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center border ${borderColor} ${boxSize} font-serif font-medium tracking-[0.14em] ${textColor} transition-colors duration-300`}
      aria-hidden="true"
    >
      <span className="absolute inset-[3px] border border-gold/25 pointer-events-none" />
      RN
    </span>
  );
}
