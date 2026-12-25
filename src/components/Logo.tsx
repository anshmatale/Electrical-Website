interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Minimal technical motor-stator & copper-winding emblem.
 */
export function Logo({ variant = 'dark', className = 'h-10 w-10' }: LogoProps) {
  const outerColor = variant === 'light' ? '#FFFFFF' : '#142B40';
  const innerBg = variant === 'light' ? '#1C3954' : '#F5F6F7';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Stator Housing */}
      <rect x="4" y="4" width="40" height="40" rx="8" fill={outerColor} />
      {/* Inner Stator Core */}
      <circle cx="24" cy="24" r="14" fill={innerBg} />
      {/* Copper Winding Segments */}
      <circle
        cx="24"
        cy="24"
        r="10.5"
        stroke="#F39A24"
        strokeWidth="3.2"
        strokeDasharray="4.5 2.5"
      />
      {/* Rotor Shaft */}
      <circle cx="24" cy="24" r="4.5" fill={outerColor} />
      <circle cx="24" cy="24" r="2" fill="#F39A24" />
    </svg>
  );
}
