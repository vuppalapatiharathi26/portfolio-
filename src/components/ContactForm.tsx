import { useState, type FormEvent } from 'react';
import { profile } from '../data/resume';

// Set VITE_FORM_ENDPOINT (for example a Formspree URL) to receive messages directly.
const endpoint: string | undefined = import.meta.env.VITE_FORM_ENDPOINT;

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'draft' | 'error'>('idle');
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const text = `Name: ${get('name')}\nEmail: ${get('email')}\nPhone: ${get('phone') || '-'}\nCompany: ${get('company') || '-'}\nReason: ${get('reason')}\n\n${get('message')}`;
    setDraft(text);
    setCopied(false);
    if (!endpoint) return setStatus('draft');
    setStatus('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      const box = document.getElementById('cf-draft') as HTMLTextAreaElement;
      box.select();
    }
  };

  const mail = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(draft)}`;

  return (
    <form className="form" onSubmit={submit} onChange={() => status !== 'sending' && setStatus('idle')}>
      <label>Your name<input id="cf-name" name="name" required autoComplete="name" /></label>
      <label>Your email<input id="cf-email" name="email" type="email" required autoComplete="email" /></label>
      <label>Phone (optional)<input id="cf-phone" name="phone" type="tel" autoComplete="tel" /></label>
      <label>Company (optional)<input id="cf-company" name="company" autoComplete="organization" /></label>
      <label className="full">
        Reason for reaching out
        <select id="cf-reason" name="reason" required defaultValue="">
          <option value="" disabled>Choose a reason</option>
          <option>Job opportunity</option>
          <option>Freelance project</option>
          <option>Collaboration</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="full">Details<textarea id="cf-message" name="message" rows={4} required /></label>
      <div className="full">
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Submit'}
        </button>
      </div>
      <div className="full" aria-live="polite">
        {status === 'sent' && <p>Your message was sent.</p>}
        {(status === 'draft' || status === 'error') && (
          <>
            <p>
              {status === 'error' ? 'Sending failed. ' : 'This form cannot send by itself yet, so nothing has been sent. '}
              Copy your message and email it to {profile.email}.
            </p>
            <textarea id="cf-draft" readOnly rows={7} value={draft} aria-label="Your message" />
            <div className="actions">
              <button type="button" className="btn ghost" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
              <a className="btn ghost" href={mail}>Open in email app</a>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
