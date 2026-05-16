"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Equipment", href: "/equipment" },
  { label: "Brands", href: "/brands" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-navy sticky top-0 z-50 shadow-md">
      {/* Top utility bar */}
      <div className="bg-charcoal/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between py-1.5 gap-4 flex-wrap">
          <a
            href="tel:18885843095"
            className="flex items-center gap-2 text-white font-bold text-sm hover:text-sky transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
            aria-label="Call WSR Solutions at 1-888-584-3095"
          >
            <svg className="w-4 h-4 text-sky flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            1-888-584-3095
          </a>
          <div className="flex items-center gap-4 text-white/70 text-xs">
            <span className="hidden sm:block">Mon–Fri, 9AM–5PM EST</span>
            <a
              href="https://login.secureserver.net/?app=wbe"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky transition-colors focus:outline-none focus:ring-1 focus:ring-sky rounded"
            >
              Employee Login
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none focus:outline-none focus:ring-2 focus:ring-sky rounded">
            <span className="font-bold text-white text-xl tracking-tight">WSR Solutions</span>
            <span className="text-sky/70 text-xs tracking-wide">Medical Mobility Experts</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Request Repair CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.wsrsolutions.com/request-repair/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center font-semibold text-sm bg-trust text-white px-5 py-2.5 rounded-lg hover:bg-sky hover:text-navy transition-colors focus:outline-none focus:ring-2 focus:ring-sky focus:ring-offset-2 focus:ring-offset-navy"
            >
              Request Repair
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="lg:hidden p-2 text-white hover:text-sky transition-colors focus:outline-none focus:ring-2 focus:ring-sky rounded"
            >
              {open ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="lg:hidden bg-charcoal border-t border-white/10">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-3 rounded-lg text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.wsrsolutions.com/request-repair/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-trust text-white px-4 py-3 rounded-lg text-base font-semibold text-center hover:bg-sky hover:text-navy transition-colors focus:outline-none focus:ring-2 focus:ring-sky"
            >
              Request Repair
            </a>
            <a
              href="tel:18885843095"
              className="bg-white/10 text-white px-4 py-3 rounded-lg text-base font-semibold text-center hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-sky"
            >
              Call 1-888-584-3095
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
