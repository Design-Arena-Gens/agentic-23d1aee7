import Image from 'next/image';
import BookingForm from '@/components/BookingForm';
import { FadeIn, SlideUp } from '@/components/animations';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-50 via-white to-earth-50" />
        <div className="container-px section-py grid gap-10 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div>
              <h1 className="h1 mb-4">Gentle, Loving Dog Grooming</h1>
              <p className="p text-earth-800 mb-6">Fresh cuts, soft coats, and wagging tails. Book a stress-free spa day for your best friend.</p>
              <div className="flex gap-3">
                <a href="#booking" className="btn-primary">Book Appointment</a>
                <Link href="/services" className="btn-secondary">View Services</Link>
              </div>
            </div>
          </FadeIn>
          <SlideUp>
            <div className="relative">
              <div className="relative h-80 md:h-96 lg:h-[28rem]">
                <Image
                  src="https://images.unsplash.com/photo-1601758124510-52d02f3a0f65?q=80&w=1600&auto=format&fit=crop"
                  alt="Happy, freshly groomed dog with a bandana"
                  fill
                  className="object-cover rounded-3xl shadow-xl ring-1 ring-black/5"
                  priority
                />
              </div>
            </div>
          </SlideUp>
        </div>
      </section>

      <section className="container-px section-py" id="booking">
        <BookingForm />
      </section>

      <section className="container-px section-py">
        <SlideUp>
          <div className="card p-6 md:p-10 grid md:grid-cols-3 gap-6 md:gap-10 items-center">
            <div className="md:col-span-2">
              <h2 className="h2 mb-3">First time visiting?</h2>
              <p className="p text-earth-800">We take extra time to make sure your pup feels safe and pampered. Explore our popular packages and choose what fits best.</p>
            </div>
            <div className="flex md:justify-end">
              <Link href="/services" className="btn-secondary">See Packages & Pricing</Link>
            </div>
          </div>
        </SlideUp>
      </section>
    </>
  );
}
