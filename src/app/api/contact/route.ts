import { NextResponse } from 'next/server';

const cut = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const line = (v: unknown, n: number) => cut(v, n).replace(/[\r\n]+/g, ' ');

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (!b || typeof b !== 'object') return NextResponse.json({ ok: false }, { status: 400 });
  if (cut(b.website, 10)) return NextResponse.json({ ok: true }); // honeypot

  const name = line(b.name, 120), email = line(b.email, 200), message = cut(b.message, 4000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ ok: false }, { status: 400 });

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !to || !from) return NextResponse.json({ ok: false, reason: 'not-configured' }, { status: 503 });

  const text = [`Name: ${name}`, `Email: ${email}`, `Phone: ${line(b.phone, 40) || '-'}`, `About: ${line(b.topic, 40)}`, `Event date: ${line(b.date, 20) || '-'}`, `Guests: ${line(b.guests, 10) || '-'}`, `Website language: ${line(b.lang, 2)}`, '', message].join('\n');
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' }, body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Website message from ${name}`, text }) });
    return NextResponse.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
