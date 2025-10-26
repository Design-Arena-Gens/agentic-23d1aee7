import Link from 'next/link';
import { SERVICES } from '@/lib/services';

export const metadata = {
  title: 'Services & Pricing | Paws & Pamper Grooming',
};

export default function ServicesPage() {
  return (
    <section className="container-px section-py">
      <h1 className="h1 mb-6">Services & Pricing</h1>
      <p className="p text-earth-800 mb-10">Thoughtfully designed packages to keep your pup looking and feeling their best.</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(s => (
          <article key={s.id} className="card p-6 flex flex-col justify-between transition hover:shadow-xl">
            <div>
              <h2 className="h3 mb-2">{s.name}</h2>
              <p className="text-2xl font-extrabold text-meadow-700 mb-2">${s.price}<span className="text-base text-earth-700 font-normal"> / {s.duration}</span></p>
              <p className="text-earth-800 mb-4">{s.description}</p>
              <ul className="text-earth-800 space-y-1 list-disc list-inside">
                {s.features.map(f => (<li key={f}>{f}</li>))}
              </ul>
            </div>
            <div className="mt-6">
              <Link href="/#booking" className="btn-primary w-full">Book {s.name}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
