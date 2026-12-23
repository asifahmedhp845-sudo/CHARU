type MonogramProps = {
  size?: number;
  className?: string;
  withFrame?: boolean;
};

/** Geometric AS identity mark — used as logo and About artwork. */
export function Monogram({ size = 40, className = '', withFrame = false }: MonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {withFrame && (
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="2"
          stroke="var(--color-border-strong)"
          strokeWidth="1.2"
        />
      )}
      {/* A — geometric strokes */}
      <path
        d="M18 44 L27 20 L36 44"
        stroke="var(--color-text)"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path d="M22 36 H32" stroke="var(--color-text)" strokeWidth="1.8" strokeLinecap="square" />
      {/* S — geometric strokes */}
      <path
        d="M46 24 H38 V34 H45 V44 H37"
        stroke="var(--color-accent)"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}
