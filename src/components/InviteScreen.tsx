import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import {
  DODGE_MESSAGES,
  HERO_IMAGES,
  InviteConfig,
  NO_BUTTON_LABELS,
} from '../data/dateOptions';
import { SafeImage } from './SafeImage';

interface InviteScreenProps {
  config: InviteConfig;
  onAccept: () => void;
}

interface Point {
  x: number;
  y: number;
}

function rectsOverlap(
  a: { left: number; top: number; right: number; bottom: number },
  b: { left: number; top: number; right: number; bottom: number },
  margin = 20
): boolean {
  return !(
    a.right + margin < b.left ||
    a.left - margin > b.right ||
    a.bottom + margin < b.top ||
    a.top - margin > b.bottom
  );
}

const VIEWPORT_PAD_X = 16;
const VIEWPORT_TOP_SAFE = 72; // clear the sticky 56px top bar
const VIEWPORT_BOTTOM_SAFE = 20;

export function InviteScreen({ config, onAccept }: InviteScreenProps) {
  const yesRef = useRef<HTMLButtonElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const lastDodgeAt = useRef<number>(0);

  const [dodgeCount, setDodgeCount] = useState(0);
  const [escaped, setEscaped] = useState(false);
  const [noPos, setNoPos] = useState<Point>({ x: 0, y: 0 });
  const [noRotate, setNoRotate] = useState(0);

  const clampToViewport = useCallback((x: number, y: number, w: number, h: number): Point => {
    const maxX = Math.max(VIEWPORT_PAD_X, window.innerWidth - w - VIEWPORT_PAD_X);
    const maxY = Math.max(
      VIEWPORT_TOP_SAFE,
      window.innerHeight - h - VIEWPORT_BOTTOM_SAFE
    );
    return {
      x: Math.round(Math.min(Math.max(x, VIEWPORT_PAD_X), maxX)),
      y: Math.round(Math.min(Math.max(y, VIEWPORT_TOP_SAFE), maxY)),
    };
  }, []);

  const moveNoButton = useCallback(
    (pointerClientX?: number, pointerClientY?: number) => {
      const now = Date.now();
      if (now - lastDodgeAt.current < 110) return;
      lastDodgeAt.current = now;

      const noEl = noRef.current;
      const yesEl = yesRef.current;
      if (!noEl) return;

      const noRect = noEl.getBoundingClientRect();
      const btnW = Math.max(noEl.offsetWidth || noRect.width, 128);
      const btnH = Math.max(noEl.offsetHeight || noRect.height, 48);

      const minX = VIEWPORT_PAD_X;
      const minY = VIEWPORT_TOP_SAFE;
      const maxX = Math.max(minX, window.innerWidth - btnW - VIEWPORT_PAD_X);
      const maxY = Math.max(minY, window.innerHeight - btnH - VIEWPORT_BOTTOM_SAFE);

      const currentX = noRect.left;
      const currentY = noRect.top;

      const yesRect = yesEl ? yesEl.getBoundingClientRect() : null;

      let bestX = minX;
      let bestY = minY;
      let bestScore = -Infinity;

      for (let i = 0; i < 32; i += 1) {
        const candX = minX + Math.random() * (maxX - minX);
        const candY = minY + Math.random() * (maxY - minY);
        const candRect = {
          left: candX,
          top: candY,
          right: candX + btnW,
          bottom: candY + btnH,
        };

        if (yesRect && rectsOverlap(candRect, yesRect, 24)) {
          continue;
        }

        const distFromCurrent = Math.hypot(candX - currentX, candY - currentY);
        const distFromPointer =
          pointerClientX !== undefined && pointerClientY !== undefined
            ? Math.hypot(
                candX + btnW / 2 - pointerClientX,
                candY + btnH / 2 - pointerClientY
              )
            : distFromCurrent;

        const minJump = Math.min(window.innerWidth, window.innerHeight) * 0.22;
        if (distFromCurrent < minJump) {
          continue;
        }

        const score = distFromCurrent * 0.55 + distFromPointer * 0.9 + Math.random() * 60;
        if (score > bestScore) {
          bestScore = score;
          bestX = candX;
          bestY = candY;
        }
      }

      if (bestScore === -Infinity) {
        // Fallback: jump cleanly to the opposite quadrant of the visible viewport.
        bestX = currentX < window.innerWidth / 2 ? maxX : minX;
        bestY = currentY < window.innerHeight / 2 ? maxY : minY;
      }

      const clamped = clampToViewport(bestX, bestY, btnW, btnH);
      setEscaped(true);
      setNoPos(clamped);
      setNoRotate(Math.round((Math.random() - 0.5) * 14));
      setDodgeCount((c) => c + 1);
    },
    [clampToViewport]
  );

  // Re-clamp whenever label length changes or viewport resizes so the button is never clipped.
  useLayoutEffect(() => {
    if (!escaped || !noRef.current) return;
    const w = noRef.current.offsetWidth;
    const h = noRef.current.offsetHeight;
    const next = clampToViewport(noPos.x, noPos.y, w, h);
    if (next.x !== noPos.x || next.y !== noPos.y) {
      setNoPos(next);
    }
  }, [dodgeCount, escaped, noPos.x, noPos.y, clampToViewport]);

  useEffect(() => {
    const handleResize = () => {
      if (!escaped || !noRef.current) return;
      const w = noRef.current.offsetWidth;
      const h = noRef.current.offsetHeight;
      setNoPos((prev) => clampToViewport(prev.x, prev.y, w, h));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [escaped, clampToViewport]);

  // Listen at window level so fast mouse sweeps can't trap or lose track of the button.
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !noRef.current) return;
      const rect = noRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const triggerRadius = Math.max(rect.width, rect.height) * 0.65 + 26;
      if (dist < triggerRadius) {
        moveNoButton(e.clientX, e.clientY);
      }
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [moveNoButton]);

  const yesScale = Math.min(1 + dodgeCount * 0.04, 1.2);
  const teaseMessage =
    dodgeCount > 0
      ? DODGE_MESSAGES[Math.min(dodgeCount - 1, DODGE_MESSAGES.length - 1)]
      : null;
  const noLabel =
    NO_BUTTON_LABELS[Math.min(dodgeCount, NO_BUTTON_LABELS.length - 1)];

  const isDefaultPronoun = config.recipient.trim().toLowerCase() === 'em';
  const headline = isDefaultPronoun
    ? 'Em có muốn đi chơi với anh không?'
    : `${config.recipient} có muốn đi chơi với anh không?`;

  const noButtonElement = (
    <button
      ref={noRef}
      type="button"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          moveNoButton(e.clientX, e.clientY);
        }
      }}
      onTouchStart={(e) => {
        e.preventDefault();
        const touch = e.touches[0];
        moveNoButton(touch?.clientX, touch?.clientY);
      }}
      onClick={(e) => {
        e.preventDefault();
        moveNoButton(e.clientX, e.clientY);
      }}
      style={
        escaped
          ? {
              position: 'fixed',
              top: 0,
              left: 0,
              transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0) rotate(${noRotate}deg)`,
              transition: 'transform 320ms cubic-bezier(0.34, 1.45, 0.64, 1)',
            }
          : undefined
      }
      className="z-40 inline-flex items-center justify-center min-h-[48px] min-w-[112px] px-6 py-2.5 rounded-2xl bg-white hover:bg-[#FFF0F4] text-[#B32856] border-2 border-[#EA9BB6] font-semibold text-[15px] shadow-[0_10px_24px_-8px_rgba(179,40,86,0.35)] cursor-pointer select-none whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4C6D5]"
    >
      {noLabel}
    </button>
  );

  return (
    <>
      <section className="relative w-full max-w-5xl mx-auto bg-white/95 rounded-[2rem] border border-[#F3D1DC] shadow-[0_20px_50px_-24px_rgba(199,78,118,0.22)] p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Illustration Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[360px] aspect-square rounded-[1.75rem] bg-[#FFF1F5] border border-[#F6D6E0] overflow-hidden shadow-[inset_0_0_24px_rgba(255,214,226,0.35)]">
              <SafeImage
                src={HERO_IMAGES.invite}
                alt="Thỏ trắng ôm hoa tulip hồng và phong thư tình yêu"
                fallbackLabel={`Gửi lời mời dễ thương đến ${config.recipient}`}
                className={`w-full h-full object-cover animate-gentle-bob transition-transform duration-300 ${
                  dodgeCount >= 3 ? 'scale-[1.06]' : 'scale-100'
                }`}
              />
            </div>
          </div>

          {/* Invitation Copy & Playful Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <p className="text-sm font-medium text-[#B32856] tracking-wide mb-2">
              Gửi {config.recipient} · Từ {config.sender}
            </p>

            <h1
              className="font-display-soft text-[clamp(1.95rem,5.6vw,3.2rem)] leading-[1.14] font-semibold text-[#421B2A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {headline}
            </h1>

            <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-[#7A4A5B] max-w-[46ch]">
              {teaseMessage ?? config.note}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 w-full min-h-[60px]">
              <button
                ref={yesRef}
                type="button"
                onClick={onAccept}
                style={{
                  transform: `scale(${yesScale})`,
                  transformOrigin: 'center',
                }}
                className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[52px] px-7 sm:px-8 py-3 rounded-2xl bg-[#E84B7F] hover:bg-[#D1386B] active:scale-95 text-white font-semibold text-base shadow-[0_10px_24px_-8px_rgba(232,75,127,0.55)] transition-[transform,background-color,box-shadow] duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F4A6BE]"
              >
                <Heart className="w-[18px] h-[18px] fill-white" strokeWidth={1.8} />
                <span>Có, em đi!</span>
              </button>

              {/* Keep button inline initially, then reserve space once it starts zipping around */}
              {!escaped ? (
                noButtonElement
              ) : (
                <span
                  className="inline-block min-w-[112px] min-h-[48px] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </div>

            {dodgeCount > 0 ? (
              <p className="mt-5 text-xs text-[#9C6B7C] tabular-nums">
                Nút Không đã chạy vòng vòng <strong className="font-semibold text-[#B32856]">{dodgeCount}</strong> lần rồi nè.
              </p>
            ) : (
              <p className="mt-5 text-xs text-[#9C6B7C]">
                Chọn thật lòng nhé, nhưng coi chừng nút Không hay chạy lung tung lắm.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Once escaped, render outside the card so it zips freely across the entire visible screen and never disappears */}
      {escaped && noButtonElement}
    </>
  );
}
