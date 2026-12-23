/** Elipse fina roxa atravessando o fundo entre as seções (decorativa). */
export function OrbitLine({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 w-[160vw] max-w-none h-[38vw] min-h-48 ${className}`}
    >
      <g transform={`rotate(${flip ? 20 : -20} 600 200)`}>
        <ellipse cx="600" cy="200" rx="560" ry="120" fill="none" stroke="var(--color-roxo)" strokeOpacity=".4" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        <ellipse cx="600" cy="200" rx="430" ry="80" fill="none" stroke="var(--color-roxo)" strokeOpacity=".22" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  )
}
