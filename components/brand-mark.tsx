export function BrandMark({ gradientId }: { gradientId: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3 29 29H3Z" fill={`url(#${gradientId})`} />
      <path d="M16 12 22.5 25H9.5Z" fill="#0b0605" />
      <defs>
        <linearGradient id={gradientId} x1="3" y1="3" x2="29" y2="29">
          <stop stopColor="#d92c12" />
          <stop offset="1" stopColor="#ff8a3c" />
        </linearGradient>
      </defs>
    </svg>
  );
}
