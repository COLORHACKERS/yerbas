'use client';
import { useState } from 'react';
/** Newsletter / waitlist sign-up. Posts to /api/subscribe — connect that route to Mailchimp, Klaviyo, etc. */
export default function EmailForm({ label, button = 'subscribe', list = 'newsletter', done = "+ thank you. you're on the list.", id = 'yb-email', hideLabel = false }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  async function submit(e) {
    e.preventDefault();
    try { await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, list }) }); } catch {}
    setSent(true);
  }
  if (sent) return <p className="yb-fade yb-small">{done}</p>;
  return (
    <form onSubmit={submit} className="yb-email-form">
      {label && <label htmlFor={id} className={hideLabel ? 'yb-sr' : 'yb-small'}>{label}</label>}
      <div className="yb-email-box">
        <input id={id} type="email" required placeholder="email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit">{button}</button>
      </div>
    </form>
  );
}
