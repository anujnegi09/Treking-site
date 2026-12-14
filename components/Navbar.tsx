"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore Trails", href: "/treks" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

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
              className={`relative rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                isActive(link.href)
                  ? "bg-emerald-300 text-gray-950 shadow-[0_0_18px_rgba(110,231,183,0.3)] after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-100 after:rounded-full after:bg-gray-950/60 after:transition-transform after:duration-300"
                  : "text-white/80 hover:text-emerald-300 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-emerald-300 after:transition-transform after:duration-300 hover:after:scale-x-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop login */}
        <Link
          href="/login"
          className={`hidden rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 md:inline-flex ${
            isActive("/login")
              ? "bg-emerald-300 text-gray-950 shadow-[0_0_18px_rgba(110,231,183,0.3)]"
              : "bg-white text-gray-900 hover:bg-emerald-300"
          }`}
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
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 ease-out hover:translate-x-1 ${
                  isActive(link.href)
                    ? "bg-emerald-300 text-gray-950"
                    : "text-white/85 hover:bg-white/10 hover:text-emerald-300"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className={`mt-2 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-colors ${
                isActive("/login")
                  ? "bg-emerald-300 text-gray-950"
                  : "bg-white text-gray-900 hover:bg-emerald-300"
              }`}
            >
              Login / Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
