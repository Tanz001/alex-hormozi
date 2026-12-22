import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, Flip);

export { gsap, ScrollTrigger, DrawSVGPlugin, Flip };

export const MOTION = {
  lenisDuration: 1.1,
  lenisEasing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  easeEntrance: 'expo.out',
  easeChalk: 'power2.inOut',
  easeUI: 'power2.out',
  easeQuick: 'power3.out',
  easeEraser: 'expo.inOut',
  easeMagnetic: 'elastic.out(1, 0.4)',
  durationEntrance: 1.0,
  durationEraser: 0.9,
  durationChalk: 1.25,
  durationUI: 0.42,
  staggerHero: 0.1,
  countUpDuration: 1.4,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(hover: none), (pointer: coarse)').matches ||
    'ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth < 1024
  );
}
