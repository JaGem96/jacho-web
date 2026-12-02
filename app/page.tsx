import Link from "next/link";
import Image from "next/image";
import { programmes, organizationInfo } from "@/lib/data";
import { ArrowRight, Activity } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-800 to-blue-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {organizationInfo.motto}
            </h1>
            <p className="text-lg text-teal-100 leading-relaxed">
              Bridging the gap between formal healthcare systems and under-served rural populations around the Lake Victoria basin.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/programmes" className="bg-white text-teal-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                Our Programmes <ArrowRight size={18} />
              </Link>
              <Link href="/support" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 hover:shadow-lg transition-all duration-300">
                Support Our Mission
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 w-full flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
              // ... keep all imports the same ...

// Inside the Hero Section, replace the Image component with this:
<Image 
  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
  alt="African healthcare worker providing community care in rural Kenya"
  fill
  className="object-cover hover:scale-105 transition-transform duration-700"
  priority
/>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Core Programmes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programmes.map((prog, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col">
              <h3 className="text-xl font-bold text-teal-800 mb-3">{prog.title}</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">{prog.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}