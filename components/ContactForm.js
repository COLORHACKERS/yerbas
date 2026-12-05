'use client';
import { useState } from 'react';
/** Posts to /api/contact — connect that route to an email service (e.g. Resend) to receive messages. */
export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  async function submit(e) {
    e.preventDefault();
    try { await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f) }); } catch {}
    setSent(true);
  }
  if (sent) return <p className="yb-fade yb-contact-done">+ thank you — your message is on its way. we&apos;ll write back soon.</p>;
  const field = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), required: true });
  return (
    <form onSubmit={submit} className="yb-contact-form">
      <label>NAME<input type="text" {...field('name')} /></label>
      <label>EMAIL<input type="email" {...field('email')} /></label>
      <label>MESSAGE<textarea rows={5} {...field('message')} /></label>
      <button type="submit" className="yb-btn">SEND</button>
    </form>
  );
}
