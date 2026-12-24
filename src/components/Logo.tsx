interface LogoProps {
  size?: number
}

export function Logo({ size = 44 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="شعار حلقة"
    >
      <circle cx="24" cy="24" r="21" fill="#0d3b2e" />
      <circle cx="24" cy="24" r="21" stroke="#e9b955" strokeWidth="2" />
      <circle cx="24" cy="24" r="12.5" stroke="#ffffff" strokeWidth="2.5" />
      <path
        d="M24 8.5v9M24 30.5v9M8.5 24h9M30.5 24h9"
        stroke="#e9b955"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
