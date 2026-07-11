"use client";

import { Globe, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Property List", href: "#properties" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-white sm:text-lg md:text-xl"
        >
          Khidma Real Estate
        </Link>

        <ul className="hidden items-center gap-1 rounded-full bg-white/10 p-1 backdrop-blur-md md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                  activeLink === link.label
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 text-sm text-white/90 sm:flex">
            <Globe className="h-4 w-4" />
            <span>Eng</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-6 rounded-2xl bg-white/10 p-4 backdrop-blur-md md:hidden">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.label);
                    setMobileOpen(false);
                  }}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                    activeLink === link.label
                      ? "bg-white text-gray-900"
                      : "text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
