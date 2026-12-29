import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Flame } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  life: number;
  shape: 'rect' | 'circle' | 'heart';
}

export function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const particlesRef = useRef<ConfettiPiece[]>([]);

  const launchConfetti = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;
    const colors = ['#d95d84', '#f7c6d9', '#f2d59b', '#d4a052', '#c9b5e8', '#ffffff', '#e686a5'];

    const spawnBurst = (originX: number, originY: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.95;
        const speed = 4 + Math.random() * 10;
        const shapes: ConfettiPiece['shape'][] = ['rect', 'circle', 'heart'];
        particlesRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          size: 5 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          life: 1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        });
      }
    };

    spawnBurst(width * 0.5, height * 0.48, 85);
    window.setTimeout(() => spawnBurst(width * 0.24, height * 0.52, 48), 260);
    window.setTimeout(() => spawnBurst(width * 0.76, height * 0.52, 48), 420);

    const drawHeart = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.6, -s * 1.5, s * 0.6, 0, s * 1.45);
      ctx.bezierCurveTo(s * 1.5, s * 0.6, s, -s * 0.6, 0, s * 0.35);
      ctx.fill();
    };

    const tick = () => {
      const c = canvasRef.current;
      if (!c) return;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, c.width, c.height);

      particlesRef.current = particlesRef.current.filter((p) => p.life > 0.02);

      for (const p of particlesRef.current) {
        p.vy += 0.16;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.life -= 0.0085;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(ctx, p.size);
        }

        ctx.restore();
      }

      if (particlesRef.current.length > 0) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, c.width, c.height);
        animRef.current = null;
      }
    };

    if (animRef.current === null) {
      animRef.current = requestAnimationFrame(tick);
    }
  }, []);

  useEffect(() => {
    const updateSize = () => {
      if (!canvasRef.current) return;
      const parent = canvasRef.current.parentElement;
      if (!parent) return;
      canvasRef.current.width = parent.clientWidth;
      canvasRef.current.height = parent.clientHeight;
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => {
      window.removeEventListener('resize', updateSize);
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMade(true);
    audioEngine.playSparkleChime('wish');
    launchConfetti();
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWishMade(false);
    audioEngine.playSparkleChime('soft');
  };

  const candlePositions = [88, 120, 150, 180, 212];

  return (
    <section
      id="birthday-wish"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(250,220,230,0.88), transparent 52%), linear-gradient(180deg, #fbeaf1 0%, #f5e6f8 60%, #4b2458 99%, #251133 100%)',
      }}
    >
      {/* Full-section confetti canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 w-full h-full"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75 }}
        >
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#a24d78] mb-3">
            <Sparkles className="w-4 h-4 text-[#d4a052]" />
            A Little Birthday Surprise
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#2c1638] font-medium">
            Close Your Eyes &amp; <span className="italic text-[#d95d84]">Make a Wish</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5d3d68] max-w-lg mx-auto">
            {candlesLit
              ? 'Five glowing candles, one wish from your heart. Whenever you are ready, press the button below.'
              : 'Your wish is on its way to the stars.'}
          </p>
        </motion.div>

        {/* Interactive Cake Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 22 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="mt-12 relative mx-auto max-w-md rounded-[2.2rem] bg-white/80 backdrop-blur-md border border-[#f2d59b]/80 px-4 sm:px-6 pt-10 pb-10 shadow-[0_28px_72px_rgba(44,22,56,0.18)]"
        >
          {/* Ambient candle glow aura */}
          <AnimatePresence>
            {candlesLit && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.55, 0.85, 0.55] }}
                exit={{ opacity: 0, transition: { duration: 0.45 } }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-56 h-32 rounded-full bg-[#f8cf76]/55 blur-3xl"
              />
            )}
          </AnimatePresence>

          {/* Animated Cake SVG + Candles */}
          <div className="relative mx-auto w-full max-w-[300px] aspect-[6/5] select-none">
            {/* Candle flames & smoke wisps rendered as DOM with percentage coords for fluid mobile scaling */}
            {candlePositions.map((cx, i) => (
              <div
                key={cx}
                className="absolute"
                style={{ left: `${(cx / 300) * 100}%`, top: `${(26 / 250) * 100}%`, width: 0, height: 0 }}
              >
                {candlesLit ? (
                  <div
                    className="flame-flicker absolute bottom-0 left-1/2"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  >
                    <div
                      className="w-3.5 h-6 sm:w-4 sm:h-7 rounded-full"
                      style={{
                        background:
                          'radial-gradient(ellipse at 50% 72%, #fff8cc 0%, #ffd25a 45%, #ff8243 85%, transparent 100%)',
                        borderRadius: '50% 50% 45% 45% / 65% 65% 35% 35%',
                        boxShadow: '0 0 18px 4px rgba(255, 198, 92, 0.72)',
                      }}
                    />
                  </div>
                ) : (
                  <div
                    key={`smoke-${i}`}
                    className="smoke-wisp absolute bottom-1 left-1/2 w-3.5 h-3.5 rounded-full bg-[#d3c3d8]/75 blur-[3px]"
                    style={
                      {
                        '--smoke-drift': `${(i % 2 === 0 ? -1 : 1) * (10 + i * 2)}px`,
                        animationDelay: `${i * 0.06}s`,
                      } as React.CSSProperties
                    }
                  />
                )}
              </div>
            ))}

            <svg
              viewBox="0 0 300 250"
              className="w-full h-full drop-shadow-[0_14px_24px_rgba(44,22,56,0.14)]"
              role="img"
              aria-label="A romantic layered birthday cake with five glowing candles"
            >
              {/* Candles */}
              {candlePositions.map((cx, i) => (
                <g key={cx}>
                  <rect
                    x={cx - 4.5}
                    y={30}
                    width={9}
                    height={38}
                    rx={3}
                    fill={i % 2 === 0 ? '#f7c6d9' : '#e8dff5'}
                    stroke="#d4a052"
                    strokeWidth={0.7}
                  />
                  {/* Stripe detail */}
                  <line x1={cx - 4} y1={40} x2={cx + 4} y2={36} stroke="#fff" strokeWidth={1.6} opacity={0.75} />
                  <line x1={cx - 4} y1={52} x2={cx + 4} y2={48} stroke="#fff" strokeWidth={1.6} opacity={0.75} />
                  {/* Wick */}
                  <line x1={cx} y1={24} x2={cx} y2={30} stroke="#4b2b4e" strokeWidth={1.6} strokeLinecap="round" />
                </g>
              ))}

              {/* Top Tier */}
              <rect x={76} y={66} width={148} height={60} rx={14} fill="#fce3ec" />
              {/* Top frosting drips */}
              <path
                d="M76 80 Q86 64 150 64 Q214 64 224 80 L224 92 Q213 106 204 91 Q194 114 182 91 Q170 105 160 92 Q149 116 138 92 Q126 105 114 91 Q102 112 92 92 Q82 103 76 92 Z"
                fill="#fff9f6"
              />
              {/* Gold pearl accents top tier */}
              {[94, 114, 134, 154, 174, 194, 206].map((x) => (
                <circle key={x} cx={x} cy={121} r={2.8} fill="#d4a052" opacity={0.85} />
              ))}

              {/* Bottom Tier */}
              <rect x={44} y={124} width={212} height={74} rx={16} fill="#e8c8ea" />
              {/* Bottom tier ribbon */}
              <rect x={44} y={168} width={212} height={11} fill="#d95d84" opacity={0.85} />
              {/* Bottom frosting drips */}
              <path
                d="M44 136 Q52 122 150 122 Q248 122 256 136 L256 146 Q242 162 230 144 Q216 168 202 144 Q188 158 176 144 Q162 170 150 146 Q136 162 122 144 Q108 168 94 144 Q80 158 68 144 Q55 160 44 146 Z"
                fill="#fff7fa"
              />
              {/* Sprinkles */}
              <circle cx={102} cy={112} r={2.3} fill="#d95d84" />
              <circle cx={136} cy={106} r={2.2} fill="#d4a052" />
              <circle cx={166} cy={114} r={2.2} fill="#c9b5e8" />
              <circle cx={196} cy={106} r={2.3} fill="#d95d84" />
              <circle cx={78} cy={189} r={2.5} fill="#f2d59b" />
              <circle cx={150} cy={189} r={2.5} fill="#f2d59b" />
              <circle cx={222} cy={189} r={2.5} fill="#f2d59b" />

              {/* Center little heart emblem on cake */}
              <path
                d="M150 162 C150 162 138 153 138 146 C138 142 141 139 144.5 139 C147 139 149 140.5 150 142.5 C151 140.5 153 139 155.5 139 C159 139 162 142 162 146 C162 153 150 162 150 162 Z"
                fill="#d95d84"
                opacity={0.8}
              />

              {/* Golden Cake Stand Plate */}
              <ellipse cx={150} cy={200} rx={126} ry={12} fill="#f2d59b" />
              <ellipse cx={150} cy={197} rx={120} ry={9} fill="#fff9f1" />
              <rect x={128} y={208} width={44} height={24} rx={5} fill="#e6c486" />
              <ellipse cx={150} cy={234} rx={54} ry={8} fill="#d4a052" />
            </svg>
          </div>

          {/* Wish Button / Revealed Message */}
          <div className="mt-4 min-h-[112px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {candlesLit ? (
                <motion.button
                  key="make-wish-btn"
                  type="button"
                  onClick={handleMakeWish}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d95d84] via-[#c7548b] to-[#d4a052] text-white font-medium text-xs sm:text-sm uppercase tracking-[0.2em] shadow-[0_14px_34px_rgba(217,93,132,0.38)] hover:shadow-[0_18px_44px_rgba(217,93,132,0.52)] transition-shadow"
                >
                  <Flame className="w-4 h-4 fill-current" />
                  Make a Wish
                </motion.button>
              ) : (
                <motion.div
                  key="wish-granted"
                  initial={{ opacity: 0, scale: 0.88, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 220 }}
                  className="text-center"
                >
                  <p className="font-flourish text-4xl sm:text-[42px] text-[#d95d84] leading-[1.28] px-1">
                    May all your dreams come true,{' '}
                    <span className="inline-block pl-1">Pari!</span>
                  </p>
                  <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#6a4475]">
                    And may I get to be right beside you for every single one. ✨
                  </p>
                  <button
                    type="button"
                    onClick={handleRelight}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#9b5b7a] hover:text-[#2c1638] transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Relight candles
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {wishMade && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 font-hand text-2xl text-[#fce6ef] drop-shadow"
          >
            Scroll a little further into our night sky...
          </motion.p>
        )}
      </div>
    </section>
  );
}
