"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="w-12 h-12" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-teal-800 leading-none">JACHO</span>
              <span className="text-[10px] text-gray-500 font-medium tracking-wider">COMMUNITY HEALTHCARE</span>
            </div>
          </Link>

          {/* Desktop Menu - HIGH VISIBILITY */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-800 hover:text-teal-700 font-semibold transition text-base">Home</Link>
            <Link href="/about" className="text-gray-800 hover:text-teal-700 font-semibold transition text-base">About Us</Link>
            <Link href="/programmes" className="text-gray-800 hover:text-teal-700 font-semibold transition text-base">Programmes</Link>
            <Link href="/support" className="text-gray-800 hover:text-teal-700 font-semibold transition text-base">Support Us</Link>
            <Link href="/contact" className="text-gray-800 hover:text-teal-700 font-semibold transition text-base">Contact</Link>
            
            <Link href="/support" className="bg-teal-700 text-white px-6 py-2.5 rounded-lg hover:bg-teal-800 hover:shadow-lg transition-all duration-300 font-bold text-sm uppercase tracking-wide">
              Partner With Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-800" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-6 space-y-4 shadow-xl">
          <Link href="/" className="block text-lg font-semibold text-gray-800" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block text-lg font-semibold text-gray-800" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="/programmes" className="block text-lg font-semibold text-gray-800" onClick={() => setIsOpen(false)}>Programmes</Link>
          <Link href="/support" className="block text-lg font-semibold text-teal-700" onClick={() => setIsOpen(false)}>Support Us</Link>
          <Link href="/contact" className="block text-lg font-semibold text-gray-800" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
}