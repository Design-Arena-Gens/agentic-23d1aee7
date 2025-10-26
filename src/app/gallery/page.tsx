import Image from 'next/image';

export const metadata = {
  title: 'Gallery | Paws & Pamper Grooming',
};

const items = [
  {
    before: {
      src: 'https://images.unsplash.com/photo-1615655406736-d3b6893a9f4b?q=80&w=1600&auto=format&fit=crop',
      alt: 'Dog before grooming with longer coat',
    },
    after: {
      src: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1600&auto=format&fit=crop',
      alt: 'Dog after grooming with neat trim',
    },
  },
  {
    before: {
      src: 'https://images.unsplash.com/photo-1507149833265-60c372daea22?q=80&w=1600&auto=format&fit=crop',
      alt: 'Small dog before bath with messy fur',
    },
    after: {
      src: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1600&auto=format&fit=crop',
      alt: 'Small dog after bath with shiny coat',
    },
  },
  {
    before: {
      src: 'https://images.unsplash.com/photo-1612537773244-9ca2f9bc6083?q=80&w=1600&auto=format&fit=crop',
      alt: 'Fluffy dog before de-shedding',
    },
    after: {
      src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1600&auto=format&fit=crop',
      alt: 'Fluffy dog after de-shedding with smooth fur',
    },
  },
];

export default function GalleryPage() {
  return (
    <section className="container-px section-py">
      <h1 className="h1 mb-6">Before & After</h1>
      <p className="p text-earth-800 mb-10">A few of our happy transformations. Every pup leaves with a wag.</p>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <figure key={idx} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-black/5">
                <Image src={item.before.src} alt={item.before.alt} fill className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-black/5">
                <Image src={item.after.src} alt={item.after.alt} fill className="object-cover" />
              </div>
            </div>
            <figcaption className="text-sm text-earth-700">Before and after grooming</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
