/** The sunburst from the logo, drawn in currentColor. */
const N = 56;
export function Rays({ className, inner = 9 }: { className?: string; inner?: number }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2; const c = Math.cos(a), s = Math.sin(a); const r = i % 2 ? inner : inner * 1.35;
        const w0 = 0.12, w1 = 1.9;
        const p = [[c * r - s * w0, s * r + c * w0], [c * 100 - s * w1, s * 100 + c * w1], [c * 100 + s * w1, s * 100 - c * w1], [c * r + s * w0, s * r - c * w0]];
        return <polygon key={i} fill="currentColor" points={p.map((q) => q.map((n) => n.toFixed(2)).join(',')).join(' ')} />;
      })}
    </svg>
  );
}
