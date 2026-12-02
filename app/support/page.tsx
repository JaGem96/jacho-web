import Image from "next/image";
import Link from "next/link";
import { Heart, Building, Users, Droplets, Recycle, Handshake } from "lucide-react";

const supportAreas = [
  {
    icon: Building,
    title: "Health Facility Strengthening",
    description: "Boosting the capacity of key sectors like the theatre and Maternal wards at JANPAL Community Hospital in Sori Town.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600" // Real African medical professional
  },
  {
    icon: Users,
    title: "Community Health Worker Packages",
    description: "Strengthening CHW programs for effective, grassroots management of Non-Communicable Diseases (NCDs).",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600" // Real African community gathering
  },
  {
    icon: Droplets,
    title: "Clean Water Access (WASH)",
    description: "Improving community accessibility to safe, clean, and sustainable drinking water in rural populations.",
    image: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80&w=600" // Real African woman carrying water (Perfect for WASH)
  },
  {
    icon: Recycle,
    title: "Waste Management Systems",
    description: "Developing sustainable waste management infrastructure to protect the health of the Lake Victoria basin communities.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600" // Real environmental/recycling photo
  }
];

export default function SupportPage() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto space-y-20">
      
      {/* Hero Header */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-teal-800">Support Our Mission</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          As a volunteer-based community organization, your support directly translates to life-saving healthcare, education, and infrastructure for the under-served rural populations of Migori County.
        </p>
      </div>

      {/* Support Areas Grid */}
      <div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Where Your Support Goes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {supportAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col md:flex-row">
                <div className="md:w-2/5 relative h-48 md:h-auto">
                  <Image 
                    src={area.image} 
                    alt={area.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:w-3/5 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-teal-100 p-2 rounded-lg">
                      <Icon className="text-teal-700" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{area.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{area.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Call to Action / Donation Block */}
      <div className="bg-gradient-to-br from-teal-700 to-blue-800 text-white p-8 md:p-16 rounded-3xl text-center relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <Heart className="mx-auto text-teal-200" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold">Partner With Us Today</h2>
          <p className="text-lg text-teal-100 max-w-2xl mx-auto">
            Whether you are an individual donor, a corporate sponsor, or an NGO looking to collaborate, we welcome partnerships that expand our fundraising scopes and amplify our impact.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <a 
              href={`mailto:${"Janpalcommunity@gmail.com"}?subject=Partnership%20and%20Support%20Inquiry`}
              className="bg-white text-teal-800 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Handshake size={20} /> Contact to Donate / Partner
            </a>
            <Link href="/contact" className="border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-300">
              General Inquiries
            </Link>
          </div>
          <p className="text-sm text-teal-200 mt-4">
            * Formal donation channels (e.g., M-Pesa Paybill, Bank Transfer) will be provided upon contact.
          </p>
        </div>
      </div>

    </div>
  );
}