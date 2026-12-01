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
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <Link href="/" className="hover:text-teal-600 transition">Home</Link>
            <Link href="/about" className="hover:text-teal-600 transition">About Us</Link>
            <Link href="/programmes" className="hover:text-teal-600 transition">Programmes</Link>
            <Link href="/support" className="hover:text-teal-600 transition">Support Us</Link>
            <Link href="/contact" className="hover:text-teal-600 transition">Contact</Link>
            
            {/* Call to Action Button */}
            <Link href="/support" className="bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700 hover:shadow-md transition-all duration-300 font-semibold">
              Partner With Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3 shadow-lg">
          <Link href="/" className="block py-2 hover:text-teal-600 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block py-2 hover:text-teal-600 font-medium" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="/programmes" className="block py-2 hover:text-teal-600 font-medium" onClick={() => setIsOpen(false)}>Programmes</Link>
          <Link href="/support" className="block py-2 text-teal-600 font-semibold" onClick={() => setIsOpen(false)}>Support Us</Link>
          <Link href="/contact" className="block py-2 hover:text-teal-600 font-medium" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}