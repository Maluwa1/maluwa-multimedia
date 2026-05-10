"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Music, Video, Calendar, Ticket } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/music", label: "Music", icon: Music },
  { href: "/videos", label: "Videos", icon: Video },
  { href: "/book", label: "Book", icon: Calendar },
  { href: "/events", label: "Events", icon: Ticket },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-maluwa-dark/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-maluwa-purple to-maluwa-blue rounded-lg opacity-50 group-hover:opacity-100 transition-opacity" />
              <span className="relative font-display font-bold text-xl">M</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight">MALUWA</span>
              <span className="text-[10px] text-gray-400 tracking-[0.2em] uppercase leading-tight">
                Multimedia
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/login"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-sm px-5 py-2.5 bg-gradient-to-r from-maluwa-purple to-maluwa-blue rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 border-t border-white/5">
            <div className="pt-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-2 px-4">
                <Link
                  href="/login"
                  className="block w-full text-center py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-maluwa-purple to-maluwa-blue font-medium"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}