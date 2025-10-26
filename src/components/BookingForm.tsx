"use client";
import { useState } from 'react';

const services = [
  { id: 'basic-bath', name: 'Basic Bath', duration: '45 min', price: 35 },
  { id: 'full-groom', name: 'Full Groom', duration: '2 hrs', price: 75 },
  { id: 'nail-trim', name: 'Nail Trim', duration: '15 min', price: 15 },
  { id: 'teeth-clean', name: 'Teeth Cleaning', duration: '20 min', price: 20 },
];

export default function BookingForm() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle');
  const [message, setMessage] = useState<string>('');

  async function onSubmit(formData: FormData) {
    setStatus('loading');
    setMessage('');
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('success');
      setMessage('Thanks! Your request was received. We will confirm shortly.');
    } catch (e) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  }

  return (
    <form action={onSubmit} className="card p-6 md:p-8 space-y-6" aria-labelledby="book-heading">
      <h2 id="book-heading" className="h2">Book an Appointment</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-earth-800 mb-1">Service</label>
          <select id="service" name="service" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required>
            <option value="" disabled>Select a service</option>
            {services.map(s => (
              <option key={s.id} value={s.id}>{s.name} — ${s.price}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="dogName" className="block text-sm font-medium text-earth-800 mb-1">Dog's Name</label>
          <input id="dogName" name="dogName" type="text" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-earth-800 mb-1">Preferred Date</label>
          <input id="date" name="date" type="date" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div>
          <label htmlFor="time" className="block text-sm font-medium text-earth-800 mb-1">Preferred Time</label>
          <input id="time" name="time" type="time" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-earth-800 mb-1">Your Name</label>
          <input id="name" name="name" type="text" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-earth-800 mb-1">Phone</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" required />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="notes" className="block text-sm font-medium text-earth-800 mb-1">Notes (optional)</label>
          <textarea id="notes" name="notes" rows={3} className="w-full rounded-md border border-earth-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-meadow-600" placeholder="Allergies, temperament, special requests..." />
        </div>
      </div>
      <button type="submit" className="btn-primary w-full md:w-auto" disabled={status==='loading'}>
        {status==='loading' ? 'Submitting...' : 'Request Booking'}
      </button>
      {status !== 'idle' && <p role="status" className={`${status==='success' ? 'text-meadow-700' : status==='error' ? 'text-red-600' : 'text-earth-700'}`}>{message}</p>}
    </form>
  );
}
