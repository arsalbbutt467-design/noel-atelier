const AMBIENT_FLAKES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 4.7 + (i % 3) * 1.4) % 98}%`,
  size: `${2 + (i % 3) * 1.4}px`,
  duration: `${13 + (i % 6) * 3.4}s`,
  delay: `-${(i * 2.1) % 18}s`,
  opacity: 0.16 + (i % 4) * 0.1,
}));

export function AmbientPageSnow({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {AMBIENT_FLAKES.map((f) => (
        <span
          key={f.id}
          className="ambient-snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  );
}
