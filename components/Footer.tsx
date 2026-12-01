"use client";

import { useState, useEffect } from "react";
import { organizationInfo } from "@/lib/data";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  // Use state and useEffect to safely get the year on the client side
  const [year, setYear] = useState(2026); 

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-4">JACHO</h3>
          <p className="text-sm">{organizationInfo.vision}</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Exec. Director</h4>
          <p className="text-sm mb-2">{organizationInfo.contact.person}</p>
          <div className="flex items-center gap-2 text-sm mb-1"><Phone size={14} /> {organizationInfo.contact.phone}</div>
          <div className="flex items-center gap-2 text-sm mb-1"><Mail size={14} /> {organizationInfo.contact.email}</div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Locations</h4>
          <div className="flex items-start gap-2 text-sm mb-2"><MapPin size={14} className="mt-1" /> <span>{organizationInfo.contact.physical}</span></div>
          <div className="flex items-start gap-2 text-sm"><MapPin size={14} className="mt-1" /> <span>{organizationInfo.contact.postal}</span></div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-gray-700 mt-8 pt-8 text-center text-sm">
        © {year} Janpal Community Healthcare Outreach Organization. Registered CBO in Kenya.
      </div>
    </footer>
  );
}