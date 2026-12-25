import { useEffect, useMemo } from 'react';
import { Heart } from 'lucide-react';

interface HeartBurstProps {
  active: boolean;
  onComplete?: () => void;
}

interface BurstParticle {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  sc: number;
  dur: string;
  delay: string;
  color: string;
  size: number;
  kind: 'heart' | 'petal';
}

const COLORS = ['#E84B7F', '#F279A2', '#F7A8C4', '#FFCCD9', '#D94375'];

export function HeartBurst({ active, onComplete }: HeartBurstProps) {
  const particles = useMemo<BurstParticle[]>(() => {
    const items: BurstParticle[] = [];
    for (let i = 0; i < 28; i += 1) {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.4;
      const dist = 110 + Math.random() * 210;
      const tx = Math.round(Math.cos(angle) * dist);
      const ty = Math.round(Math.sin(angle) * dist - 90);
      const rot = Math.round((Math.random() - 0.5) * 320);
      items.push({
        id: i,
        tx: `${tx}px`,
        ty: `${ty}px`,
        rot: `${rot}deg`,
        sc: 0.65 + Math.random() * 0.75,
        dur: `${0.9 + Math.random() * 0.6}s`,
        delay: `${Math.random() * 0.14}s`,
        color: COLORS[i % COLORS.length],
        size: 14 + Math.round(Math.random() * 14),
        kind: i % 3 === 0 ? 'petal' : 'heart',
      });
    }
    return items;
  }, [active]);

  useEffect(() => {
    if (!active || !onComplete) return;
    const timer = window.setTimeout(onComplete, 1650);
    return () => window.clearTimeout(timer);
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-petal-burst will-change-transform"
          style={
            {
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
              '--sc': p.sc,
              '--dur': p.dur,
              animationDelay: p.delay,
              color: p.color,
            } as React.CSSProperties
          }
        >
          {p.kind === 'heart' ? (
            <Heart
              style={{ width: p.size, height: p.size }}
              className="fill-current"
              strokeWidth={1.2}
            />
          ) : (
            <span
              className="block rounded-full opacity-90"
              style={{
                width: p.size * 0.75,
                height: p.size * 0.45,
                backgroundColor: p.color,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
}
