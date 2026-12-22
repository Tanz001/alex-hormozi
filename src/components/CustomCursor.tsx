import { useEffect, useRef, useState } from 'react';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/motion';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Detect pointer capability once on mount
  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    setEnabled(true);
  }, []);

  // Wire cursor tracking only after refs are mounted
  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    gsap.set([dot, ring], { opacity: 0, xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' });

    let revealed = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      if (!revealed) {
        revealed = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { opacity: 1, duration: 0.18, ease: 'power2.out' });
      } else {
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
      }

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest('[data-cursor]') as HTMLElement | null;
      const nextLabel = labelled?.getAttribute('data-cursor') || null;
      setLabel(nextLabel);

      const interactive = Boolean(
        labelled ||
          target?.closest('a, button, input[type="range"], [role="button"], label[for]')
      );
      setHoveringInteractive(interactive);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setPressed(true);
    };

    const onUp = () => {
      setPressed(false);
    };

    const onLeave = () => {
      revealed = false;
      setPressed(false);
      gsap.to([dot, ring], { opacity: 0, duration: 0.18 });
    };

    const onEnter = () => {
      if (revealed) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.18 });
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('blur', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('blur', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);
  const ringSize = hasLabel ? 62 : hoveringInteractive ? 46 : 30;
  const ringScale = pressed ? 0.8 : 1;

  return (
    <>
      {/* Trailing chalk ring / contextual label badge */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[240] rounded-full flex items-center justify-center transition-[width,height,background-color,border-color,scale] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        style={{
          width: ringSize,
          height: ringSize,
          backgroundColor: hasLabel
            ? 'rgba(52, 208, 88, 0.96)'
            : hoveringInteractive
              ? 'rgba(52, 208, 88, 0.14)'
              : 'transparent',
          border: hasLabel
            ? '1.5px solid #34D058'
            : hoveringInteractive
              ? '1.5px solid #34D058'
              : '1.5px solid rgba(241, 239, 232, 0.65)',
          color: '#0E110F',
          mixBlendMode: hasLabel ? 'normal' : 'difference',
          scale: String(ringScale),
        }}
      >
        {label ? (
          <span className="text-[11px] font-semibold tracking-[-0.01em] leading-none select-none">
            {label}
          </span>
        ) : null}
      </div>

      {/* Crisp chalk-tip center dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[241] rounded-full transition-[width,height,opacity] duration-150 ease-out will-change-transform"
        style={{
          width: hasLabel ? 0 : pressed ? 6 : 8,
          height: hasLabel ? 0 : pressed ? 6 : 8,
          backgroundColor: '#F1EFE8',
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
}
