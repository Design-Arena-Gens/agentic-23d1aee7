"use client";
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(formData: FormData) {
    setStatus('loading');
    setMessage('');
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setMessage('Thanks! We will get back to you shortly.');
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  }

  return (
    <form action={onSubmit} className="card p-6 md:p-8 space-y-6" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="h2">Send us a message</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-earth-800 mb-1">Name</label>
          <input id="name" name="name" type="text" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-earth-800 mb-1">Email</label>
          <input id="email" name="email" type="email" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="phone" className="block text-sm font-medium text-earth-800 mb-1">Phone</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className="block text-sm font-medium text-earth-800 mb-1">Message</label>
          <textarea id="message" name="message" rows={4} className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
      </div>
      <button className="btn-primary w-full md:w-auto" disabled={status==='loading'}>
        {status==='loading' ? 'Sending...' : 'Send Message'}
      </button>
      {status !== 'idle' && <p role="status" className={`${status==='success' ? 'text-meadow-700' : status==='error' ? 'text-red-600' : 'text-earth-700'}`}>{message}</p>}
    </form>
  );
}
