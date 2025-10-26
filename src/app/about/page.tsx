import Image from 'next/image';

export const metadata = {
  title: 'About Us | Paws & Pamper Grooming',
};

export default function AboutPage() {
  return (
    <section className="container-px section-py grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <h1 className="h1 mb-6">Our Philosophy</h1>
        <p className="p text-earth-800 mb-4">At Paws & Pamper, grooming is more than a trim—it's caring for your dog's wellbeing. We create a calm, low-stress experience with gentle handling, high-quality products, and lots of praise.</p>
        <p className="p text-earth-800 mb-4">Owner and lead groomer, Jamie, has over 10 years of experience with pups of all sizes and temperaments. From first-time puppies to senior sweethearts, we tailor each visit to your dog’s needs.</p>
        <ul className="text-earth-800 list-disc list-inside space-y-1">
          <li>Fear-free, positive approach</li>
          <li>Clean, safe, and cozy environment</li>
          <li>Transparent pricing and timing</li>
        </ul>
      </div>
      <div className="relative h-80 md:h-[28rem]">
        <Image
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600&auto=format&fit=crop"
          alt="Groomer smiling while holding a happy dog"
          fill
          className="object-cover rounded-3xl shadow-xl ring-1 ring-black/5"
        />
      </div>
    </section>
  );
}
