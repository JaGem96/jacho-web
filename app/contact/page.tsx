import { organizationInfo } from "@/lib/data";
import { Mail, Phone, MapPin, User } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-teal-800">Contact Us</h1>
        <p className="text-xl text-gray-600">
          Reach out to partner with us, support our mission, or learn more about our work in the Lake Victoria basin.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-teal-50 p-8 rounded-2xl border border-teal-100">
            <h2 className="text-2xl font-bold text-teal-800 mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <User className="text-teal-700 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Contact Person</p>
                  <p className="text-gray-600">{organizationInfo.contact.contactPerson}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-teal-700 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Address</p>
                  <p className="text-gray-600">{organizationInfo.contact.physicalAddress}</p>
                  <p className="text-gray-600">{organizationInfo.contact.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-teal-700 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Phone</p>
                  <p className="text-gray-600">{organizationInfo.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-teal-700 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Email</p>
                  <p className="text-gray-600">{organizationInfo.contact.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form (UI Only for now) */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none" placeholder="How can we help you?"></textarea>
            </div>
            <button type="button" className="w-full bg-teal-700 text-white font-semibold py-3 rounded-lg hover:bg-teal-800 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}