export default function Footer() {
  return (
    <footer className="mt-16 bg-earth-50 border-t border-earth-100">
      <div className="container-px py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block h-8 w-8 rounded-full bg-meadow-600" aria-hidden />
            <span className="font-extrabold text-earth-900">Paws & Pamper</span>
          </div>
          <p className="text-earth-700">Warm, modern dog grooming in a calm, caring environment.</p>
        </div>
        <div>
          <h3 className="h3 mb-2">Hours</h3>
          <ul className="text-earth-800 space-y-1">
            <li>Mon–Fri: 9:00 AM – 6:00 PM</li>
            <li>Sat: 10:00 AM – 4:00 PM</li>
            <li>Sun: Closed</li>
          </ul>
        </div>
        <div>
          <h3 className="h3 mb-2">Contact</h3>
          <p className="text-earth-800">(555) 123-4567<br/>123 Meadow Lane, Hometown, USA</p>
        </div>
      </div>
      <div className="container-px py-4 text-sm text-earth-600 border-t border-earth-100">© {new Date().getFullYear()} Paws & Pamper</div>
    </footer>
  );
}
