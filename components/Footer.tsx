"use client";

import { useState, useEffect } from "react";
import { organizationInfo } from "@/lib/data";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  // The year only changes once per year, so a lazy initializer is safe.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  const [year, setYear] = useState(2026);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-teal-900 text-teal-50 py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand & Vision */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Logo className="w-10 h-10" />
            <h3 className="text-white text-2xl font-bold">JACHO</h3>
          </div>
          <p className="text-teal-200 text-sm leading-relaxed italic">&ldquo;{organizationInfo.vision}&rdquo;</p>
          <p className="text-teal-300 text-xs mt-4">Registered CBO with the Dept. of Gender and Social Protection, Nyatike Sub County, Migori County.</p>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6 border-b border-teal-700 pb-2">Contact Exec. Director</h4>
          <div className="space-y-4">
            <p className="text-white font-semibold">{organizationInfo.contact.person}</p>
            <p className="text-teal-300 text-sm">{organizationInfo.contact.designation}</p>
            <div className="flex items-center gap-3 text-teal-100">
              <Phone size={16} className="text-teal-400" /> 
              <a href={`tel:${organizationInfo.contact.phone}`} className="hover:text-white transition">{organizationInfo.contact.phone}</a>
            </div>
            <div className="flex items-center gap-3 text-teal-100">
              <Mail size={16} className="text-teal-400" /> 
              <a href={`mailto:${organizationInfo.contact.email}`} className="hover:text-white transition">{organizationInfo.contact.email}</a>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6 border-b border-teal-700 pb-2">Our Locations</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3 text-teal-100">
              <MapPin size={16} className="text-teal-400 mt-1 shrink-0" /> 
              <span>{organizationInfo.contact.physical}</span>
            </div>
            <div className="flex items-start gap-3 text-teal-100">
              <MapPin size={16} className="text-teal-400 mt-1 shrink-0" /> 
              <span>{organizationInfo.contact.postal}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-teal-800 mt-12 pt-8 text-center text-sm text-teal-400">
        &copy; {year} Janpal Community Healthcare Outreach Organization. All Rights Reserved.
      </div>
    </footer>
  );
}