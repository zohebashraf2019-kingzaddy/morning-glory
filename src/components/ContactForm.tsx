'use client';
import { useEffect, useRef, useState } from 'react';
import { business } from '@/config/business';
import { fill, type Dict, type Lang } from '@/i18n/dict';

type Errs = Partial<Record<'name' | 'email' | 'message', string>>;

export function ContactForm({ t, lang }: { t: Dict['events']; lang: Lang }) {
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'failed'>('idle');
  const [errs, setErrs] = useState<Errs>({}); const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null); const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === 'sent' || state === 'failed') box.current?.focus(); }, [state]);

  const read = () => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v).trim()])) as Record<string, string>;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); const d = read(); const x: Errs = {};
    if (!d.name) x.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) x.email = t.errEmail;
    if (!d.message) x.message = t.errMessage;
    setErrs(x); const first = Object.keys(x)[0];
    if (first) { form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState('busy'); setCopied(false);
    try { const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...d, lang }) }); setState(r.ok ? 'sent' : 'failed'); } catch { setState('failed'); }
  };
  const copy = async () => { const d = read(); const topic = t.topics[d.topic as keyof typeof t.topics]; try { await navigator.clipboard.writeText([d.name, d.email, d.phone, topic, d.date, d.guests && `${t.guests}: ${d.guests}`, '', d.message].filter((v) => v !== undefined && v !== '' ).join('\n')); setCopied(true); } catch { /* clipboard blocked: the text is still in the form */ } };

  if (state === 'sent') return <div ref={box} tabIndex={-1} role="status" className="outline-none"><p className="font-display text-3xl">{t.sent}</p><button type="button" className="btn btn-line mt-6" onClick={() => setState('idle')}>{t.another}</button></div>;

  const lab = 'mb-1.5 block font-semibold';
  const err = (k: keyof Errs) => (errs[k] ? <p id={`${k}-err`} className="mt-1.5 font-semibold text-[#96270f]">{errs[k]}</p> : null);
  const aria = (k: keyof Errs) => ({ 'aria-invalid': !!errs[k], 'aria-describedby': errs[k] ? `${k}-err` : undefined });
  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div><label className={lab} htmlFor="f-name">{t.name}</label><input id="f-name" name="name" autoComplete="name" required maxLength={120} className="field" {...aria('name')} />{err('name')}</div>
      <div><label className={lab} htmlFor="f-email">{t.email}</label><input id="f-email" name="email" type="email" autoComplete="email" required maxLength={200} className="field" {...aria('email')} />{err('email')}</div>
      <div><label className={lab} htmlFor="f-topic">{t.topic}</label><select id="f-topic" name="topic" className="field">{Object.entries(t.topics).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
      <div><label className={lab} htmlFor="f-phone">{t.phone}</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className="field" /></div>
      <div><label className={lab} htmlFor="f-date">{t.date}</label><input id="f-date" name="date" type="date" className="field" /></div>
      <div><label className={lab} htmlFor="f-guests">{t.guests}</label><input id="f-guests" name="guests" type="number" min={1} max={100000} inputMode="numeric" className="field" /></div>
      <div className="sm:col-span-2"><label className={lab} htmlFor="f-msg">{t.message}</label><textarea id="f-msg" name="message" rows={5} required maxLength={4000} placeholder={t.messageHint} className="field placeholder:text-[#5d6b58]" {...aria('message')} />{err('message')}</div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {state === 'failed' ? (
        <div ref={box} tabIndex={-1} role="alert" className="bg-paper p-5 outline-none sm:col-span-2">
          <p className="text-lg font-bold">{t.failTitle}</p><p className="mt-1">{t.fail}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3"><button type="button" className="textlink" onClick={copy}>{copied ? t.copied : t.copy}</button><a className="textlink" href={business.phone.href}>{fill(t.call, { p: business.phone.display })}</a><a className="textlink" href={business.links.instagram} target="_blank" rel="noopener">{t.insta}</a></div>
        </div>
      ) : null}
      <button type="submit" disabled={state === 'busy'} className="btn btn-solid justify-self-start disabled:opacity-60">{state === 'busy' ? t.sending : t.send}</button>
    </form>
  );
}
