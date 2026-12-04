// Naseej mark: three stacked chevrons, like a woven herringbone fold. Solid colour.
export function Logo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role="img" aria-label="Naseej logo">
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M12 16 L32 30 L52 16" />
        <path d="M12 30 L32 44 L52 30" />
        <path d="M12 44 L32 58 L52 44" />
      </g>
    </svg>
  );
}
