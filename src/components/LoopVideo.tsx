'use client';
import { useEffect, useRef, useState } from 'react';
import { reduced } from '@/lib/motion';

/** Silent loop that only loads and plays while on screen, with a pause button. */
export function LoopVideo({ src, poster, label, pause, play, className = '' }: { src: string; poster: string; label: string; pause: string; play: string; className?: string }) {
  const v = useRef<HTMLVideoElement>(null); const wants = useRef(true); const [on, setOn] = useState(false);
  useEffect(() => {
    const el = v.current!; wants.current = !reduced();
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && wants.current) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div className={`relative overflow-clip ${className}`}>
      <video ref={v} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} className="size-full object-cover" />
      <button type="button" aria-label={on ? pause : play} onClick={() => { const el = v.current!; wants.current = el.paused; if (el.paused) el.play().catch(() => {}); else el.pause(); }} className="absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-paper text-forest"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{on ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}</svg></button>
    </div>
  );
}
