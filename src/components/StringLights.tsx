interface StringLightsProps {
  visible: boolean;
  animated?: boolean;
  palette?: string[];
}

const BULB_POSITIONS = [
  { x: 35, y: 19, cls: 'animate-bulb-a', size: 4.2 },
  { x: 96, y: 31, cls: 'animate-bulb-b', size: 3.6 },
  { x: 162, y: 39, cls: 'animate-bulb-c', size: 4.4 },
  { x: 230, y: 42, cls: 'animate-bulb-a', size: 3.8 },
  { x: 298, y: 36, cls: 'animate-bulb-b', size: 4.2 },
  { x: 366, y: 24, cls: 'animate-bulb-c', size: 3.7 },
  { x: 438, y: 29, cls: 'animate-bulb-a', size: 4.4 },
  { x: 510, y: 43, cls: 'animate-bulb-b', size: 3.9 },
  { x: 582, y: 51, cls: 'animate-bulb-c', size: 4.3 },
  { x: 656, y: 50, cls: 'animate-bulb-a', size: 3.6 },
  { x: 728, y: 41, cls: 'animate-bulb-b', size: 4.2 },
  { x: 800, y: 25, cls: 'animate-bulb-c', size: 3.8 },
  { x: 870, y: 31, cls: 'animate-bulb-a', size: 4.3 },
  { x: 940, y: 40, cls: 'animate-bulb-b', size: 3.7 },
  { x: 1012, y: 42, cls: 'animate-bulb-c', size: 4.4 },
  { x: 1084, y: 35, cls: 'animate-bulb-a', size: 3.9 },
  { x: 1158, y: 22, cls: 'animate-bulb-b', size: 4.1 },
];

export function StringLights({
  visible,
  animated = true,
  palette = ['#FFE6B0', '#F5C469', '#FFF2D6'],
}: StringLightsProps) {
  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 78"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-16 md:h-20"
      >
        <defs>
          <filter id="warmGlow" x="-160%" y="-160%" width="420%" height="420%">
            <feGaussianBlur stdDeviation="5.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M -10 8 Q 200 66 392 14 Q 600 84 808 14 Q 1000 66 1210 8"
          fill="none"
          stroke="rgba(216, 178, 110, 0.34)"
          strokeWidth="1.25"
        />

        {BULB_POSITIONS.map((b, idx) => {
          const color = palette[idx % palette.length];
          const animClass = animated ? b.cls : '';
          return (
            <g key={b.x}>
              <line
                x1={b.x}
                y1={b.y - 5}
                x2={b.x}
                y2={b.y}
                stroke="rgba(216, 178, 110, 0.42)"
                strokeWidth="1"
              />
              <circle
                cx={b.x}
                cy={b.y + 3}
                r={b.size + 4.5}
                fill={color}
                opacity="0.2"
                className={animClass}
                style={{ transformOrigin: `${b.x}px ${b.y + 3}px` }}
              />
              <circle
                cx={b.x}
                cy={b.y + 3}
                r={b.size}
                fill={color}
                filter="url(#warmGlow)"
                className={animClass}
                style={{ transformOrigin: `${b.x}px ${b.y + 3}px` }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
