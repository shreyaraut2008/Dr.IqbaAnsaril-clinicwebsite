import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Subtle magnetic cursor wrapper (±4px max) for primary desktop CTAs.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function MagneticButton({ children, className = '', strength = 0.16, maxOffset = 4, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const clamp = (val) => Math.max(-maxOffset, Math.min(maxOffset, val));

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(clamp(dx));
      yTo(clamp(dy));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [strength, maxOffset]);

  return (
    <button ref={ref} className={className} {...props}>
      {children}
    </button>
  );
}
