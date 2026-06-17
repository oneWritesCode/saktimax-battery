"use client"

export function TopoBackground({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none z-0 ${className}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <filter id="topo-lines">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.008 0.008"
          numOctaves={4}
          seed={8}
          result="noise"
        />
        <feColorMatrix
          in="noise"
          type="matrix"
          values="0 0 0 0 0
                   0 0 0 0 0
                   0 0 0 0 0
                   0 0 0 14 -6"
          result="contourAlpha"
        />
        <feComponentTransfer in="contourAlpha" result="lines">
          <feFuncA type="discrete" tableValues="0 0 1 0 0 1 0 0 1 0" />
        </feComponentTransfer>
      </filter>

      <rect width="100%" height="100%" filter="url(#topo-lines)" className="topo-fill" />
    </svg>
  )
}
