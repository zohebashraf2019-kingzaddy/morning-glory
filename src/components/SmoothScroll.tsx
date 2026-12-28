'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, reduced, ScrollTrigger } from '@/lib/motion';

let lenis: Lenis | null = null;
/** Dialogs call this so the page behind them stays put. */
export const lockScroll = (on: boolean) => { if (on) lenis?.stop(); else lenis?.start(); document.documentElement.style.overflow = on ? 'hidden' : ''; };

export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const l = new Lenis({ lerp: 0.12, anchors: true });
    lenis = l;
    l.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null; };
  }, []);
  return null;
}
