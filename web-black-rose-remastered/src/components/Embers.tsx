import { memo, useMemo } from "react";

import { useExperience } from "@/experience/ExperienceContext";

type Ember = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

/**
 * Subtle floating gold embers drifting upward. Purely decorative; respects the
 * Motion setting (hidden when motion is off).
 */
function EmbersBase({ count = 26 }: { count?: number }) {
  const { motion } = useExperience();

  const embers = useMemo<Ember[]>(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 3,
        duration: 14 + Math.random() * 20,
        delay: -Math.random() * 30,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.2 + Math.random() * 0.6,
      })),
    [count],
  );

  if (!motion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {embers.map((e, i) => (
        <span
          key={i}
          className="absolute bottom-[-10vh] rounded-full"
          style={{
            left: `${e.left}%`,
            width: e.size,
            height: e.size,
            opacity: e.opacity,
            background: "hsl(var(--gold))",
            boxShadow: "0 0 8px 1px hsl(var(--gold) / 0.7)",
            // @ts-expect-error custom property for keyframe drift
            "--drift": `${e.drift}px`,
            animation: `ember-rise ${e.duration}s linear ${e.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export const Embers = memo(EmbersBase);
