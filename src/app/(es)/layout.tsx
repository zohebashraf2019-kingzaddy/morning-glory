import type { ReactNode } from 'react';
import { metaFor, viewport as vp } from '@/lib/meta';
import '../globals.css';

export const metadata = metaFor('es');
export const viewport = vp;
export default function Layout({ children }: { children: ReactNode }) {
  return (<html lang="es"><body>{children}</body></html>);
}
