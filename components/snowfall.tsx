"use client";

// Light, decorative snow over the hero. Pure CSS, no images.
// Hidden for people who ask for reduced motion.
const FLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + ((i * 7) % 5),
  delay: -((i * 1.7) % 12),
  duration: 9 + ((i * 3) % 8),
  drift: ((i % 5) - 2) * 12,
  opacity: 0.35 + ((i * 13) % 40) / 100,
}));

export function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="snowfall pointer-events-none absolute inset-0 overflow-hidden"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
