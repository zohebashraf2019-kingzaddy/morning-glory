import Image from 'next/image';
import { photoSize, type MenuItem } from '@/data/menu';

const layouts: [number, number, number][][] = [
  [],
  [[14, 14, 72]],
  [[8, 10, 56], [44, 42, 48]],
  [[6, 8, 52], [48, 16, 42], [28, 50, 44]],
  [[6, 8, 46], [50, 6, 42], [10, 50, 42], [48, 48, 46]],
];

/** The item's cut-out photo, or its ingredients when no photo exists yet. */
export function ItemArt({ item, className = '', sizes = '(max-width: 640px) 80vw, 25rem' }: { item: MenuItem; className?: string; sizes?: string }) {
  if (item.photo) {
    const [w, h] = photoSize[item.photo];
    const hand = item.photo === 'mangonada';
    return (
      <div className={`art ${className}`}>
        <Image src={`/img/prod/${item.photo}.webp`} alt="" width={w} height={h} sizes={sizes} className="art-img" style={hand ? { left: '-4%', top: '6%', width: '96%', height: '112%' } : undefined} draggable={false} />
      </div>
    );
  }
  const art = item.art ?? [];
  return (
    <div className={`art ${className}`}>
      <div className="relative aspect-square h-[82%] max-w-[86%]">
        {art.map((a, i) => {
          const [x, y, s] = layouts[art.length][i];
          return <Image key={i} src={`/img/ing/${a}.webp`} alt="" width={440} height={440} sizes="14rem" className="art-bit" style={{ left: `${x}%`, top: `${y}%`, width: `${s}%`, rotate: `${i * 47}deg` }} draggable={false} />;
        })}
      </div>
    </div>
  );
}
