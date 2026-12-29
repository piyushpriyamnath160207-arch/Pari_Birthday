import { useMemo } from 'react';

interface Petal {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  color: string;
}

interface FloatingHeart {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  color: string;
}

export function AmbientEffects({ nightMode = false }: { nightMode?: boolean }) {
  const petals = useMemo<Petal[]>(() => {
    const colors = ['#f7c6d9', '#f2a6c2', '#e8c4e0', '#fde0ea', '#f5d8b8'];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + 4) % 98}%`,
      size: 10 + (i % 4) * 3,
      duration: `${15 + (i % 5) * 3.2}s`,
      delay: `${-(i * 1.9)}s`,
      sway: `${(i % 2 === 0 ? 1 : -1) * (28 + (i % 4) * 14)}px`,
      opacity: nightMode ? 0.25 : 0.48,
      color: colors[i % colors.length],
    }));
  }, [nightMode]);

  const hearts = useMemo<FloatingHeart[]>(() => {
    const colors = ['#e686a5', '#d95d84', '#c9b5e8', '#f2d59b'];
    return Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: `${(i * 11.4 + 6) % 94}%`,
      bottom: `${-6 - (i % 3) * 4}%`,
      size: 10 + (i % 3) * 4,
      duration: `${17 + (i % 4) * 4}s`,
      delay: `${-(i * 2.5)}s`,
      sway: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 12)}px`,
      opacity: 0.32,
      color: colors[i % colors.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className="falling-petal absolute top-[-4vh]"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size * 0.72,
              backgroundColor: p.color,
              borderRadius: '80% 0% 80% 20%',
              '--petal-duration': p.duration,
              '--petal-delay': p.delay,
              '--petal-sway': p.sway,
              '--petal-opacity': p.opacity,
              boxShadow: '0 0 8px rgba(242,166,194,0.3)',
            } as React.CSSProperties
          }
        />
      ))}

      {hearts.map((h) => (
        <svg
          key={`heart-${h.id}`}
          viewBox="0 0 24 24"
          className="floating-heart absolute"
          style={
            {
              left: h.left,
              bottom: h.bottom,
              width: h.size,
              height: h.size,
              color: h.color,
              '--heart-duration': h.duration,
              '--heart-delay': h.delay,
              '--heart-sway': h.sway,
              '--heart-opacity': h.opacity,
            } as React.CSSProperties
          }
        >
          <path
            fill="currentColor"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      ))}
    </div>
  );
}
