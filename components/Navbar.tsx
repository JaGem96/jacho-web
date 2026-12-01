// components/Navbar.tsx
"use client"; // Required for interactive hooks like useState
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
            <Heart className="fill-teal-600 text-teal-600" /> JACHO
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link href="/" className="hover:text-teal-600 transition">Home</Link>
            <Link href="/about" className="hover:text-teal-600 transition">About Us</Link>
            <Link href="/programmes" className="hover:text-teal-600 transition">Programmes</Link>
            <Link href="/contact" className="hover:text-teal-600 transition">Contact</Link>
            <Link href="/contact" className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition">
              Partner With Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          <Link href="/" className="block hover:text-teal-600">Home</Link>
          <Link href="/about" className="block hover:text-teal-600">About Us</Link>
          <Link href="/programmes" className="block hover:text-teal-600">Programmes</Link>
          <Link href="/contact" className="block hover:text-teal-600">Contact</Link>
        </div>
      )}
    </nav>
  );
}