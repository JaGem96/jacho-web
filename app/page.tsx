// app/page.tsx
import Link from "next/link";
import { programmes, organizationInfo } from "@/lib/data";
import { ArrowRight, Activity } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-700 to-blue-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {organizationInfo.motto}
            </h1>
            <p className="text-lg text-teal-100">
              Bridging the gap between formal healthcare systems and under-served rural populations around the Lake Victoria basin.
            </p>
            <div className="flex gap-4">
              <Link href="/programmes" className="bg-white text-teal-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition flex items-center gap-2">
                Our Programmes <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* Placeholder for an image of the Sori Centre Hospital or Community Health Workers */}
            <div className="bg-white/20 p-10 rounded-2xl backdrop-blur-sm text-center">
              <Activity size={80} className="mx-auto mb-4" />
              <p className="text-xl font-semibold">Janpal Community Hospital</p>
              <p className="text-teal-100">Sori Town, Migori County</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Core Programmes</h2>
        {/* Responsive Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programmes.map((prog, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100">
              <h3 className="text-xl font-semibold text-teal-700 mb-2">{prog.title}</h3>
              <p className="text-gray-600">{prog.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}