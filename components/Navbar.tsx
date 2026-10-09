"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Treks", href: "/treks" },
  { name: "Destinations", href: "/destinations" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/15 bg-black/25 px-5 py-3 shadow-lg backdrop-blur-xl md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-wide text-white"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-2xl">⛰</span>
          <span>
            Trek<span className="text-emerald-300">ora</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/80 transition-colors duration-200 hover:text-emerald-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop login */}
        <Link
          href="/login"
          className="hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-200 hover:bg-emerald-300 md:inline-flex"
        >
          Login <span className="ml-2">↗</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-2xl text-white md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/15 bg-gray-950/85 p-4 shadow-xl backdrop-blur-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-emerald-300"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-gray-900 transition-colors hover:bg-emerald-300"
            >
              Login / Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}