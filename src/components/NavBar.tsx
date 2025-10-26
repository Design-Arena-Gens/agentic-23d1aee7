"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 shadow-sm">
      <div className="container-px">
        <nav className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2" aria-label="Paws & Pamper home">
            <span className="inline-block h-8 w-8 rounded-full bg-meadow-600" aria-hidden />
            <span className="font-extrabold text-earth-900">Paws & Pamper</span>
          </Link>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden p-2 rounded-md hover:bg-earth-50 focus:outline-none focus:ring-2 focus:ring-meadow-600"
            onClick={() => setOpen(v => !v)}
          >
            <span className="sr-only">Open menu</span>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-earth-900 transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}/>
              <span className={`block h-0.5 w-6 bg-earth-900 ${open ? 'opacity-0' : ''}`}/>
              <span className={`block h-0.5 w-6 bg-earth-900 transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}/>
            </div>
          </button>
          <ul className="hidden md:flex items-center gap-8 text-earth-800">
            <li><Link className="hover:text-meadow-700" href="/services">Services</Link></li>
            <li><Link className="hover:text-meadow-700" href="/gallery">Gallery</Link></li>
            <li><Link className="hover:text-meadow-700" href="/about">About</Link></li>
            <li><Link className="btn-primary" href="/#booking">Book Appointment</Link></li>
            <li><Link className="btn-secondary" href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
      {open && (
        <div className="md:hidden border-t border-earth-100 bg-white/90">
          <ul className="container-px py-4 space-y-3">
            <li><Link onClick={() => setOpen(false)} className="block" href="/services">Services</Link></li>
            <li><Link onClick={() => setOpen(false)} className="block" href="/gallery">Gallery</Link></li>
            <li><Link onClick={() => setOpen(false)} className="block" href="/about">About</Link></li>
            <li><Link onClick={() => setOpen(false)} className="block" href="/#booking">Book Appointment</Link></li>
            <li><Link onClick={() => setOpen(false)} className="block" href="/contact">Contact</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}
