import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us | Paws & Pamper Grooming',
};

export default function ContactPage() {
  return (
    <section className="container-px section-py grid gap-10 lg:grid-cols-2">
      <div className="space-y-6">
        <h1 className="h1">Contact Us</h1>
        <p className="p text-earth-800">Call us, send a message, or stop by during business hours. We can’t wait to meet you and your pup!</p>
        <div className="card p-6">
          <h2 className="h3 mb-2">Details</h2>
          <p className="text-earth-800">
            Phone: <a className="text-meadow-700 underline" href="tel:+15551234567">(555) 123-4567</a><br/>
            Address: 123 Meadow Lane, Hometown, USA
          </p>
          <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-black/5">
            <iframe
              title="Google Map showing 123 Meadow Lane, Hometown, USA"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=123%20Meadow%20Lane%2C%20Hometown%2C%20USA&output=embed"
            />
          </div>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
