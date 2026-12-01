// app/about/page.tsx
import { organizationInfo, coreValues } from "@/lib/data";
import { Heart, Users, Scale, ShieldCheck, ClipboardList, Target, Eye, Compass } from "lucide-react";

// Map string icon names to actual Lucide components
const iconMap: any = {
  Heart: <Heart className="text-teal-600" size={32} />,
  Users: <Users className="text-teal-600" size={32} />,
  Scale: <Scale className="text-teal-600" size={32} />,
  ShieldCheck: <ShieldCheck className="text-teal-600" size={32} />,
  ClipboardList: <ClipboardList className="text-teal-600" size={32} />,
};

export default function AboutPage() {
  return (
    <div className="bg-gray-50">
      {/* Header Section */}
      <section className="bg-teal-800 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About JACHO</h1>
        <p className="text-xl text-teal-100 max-w-3xl mx-auto">
          Bridging the gap between formal health systems and under-served rural populations around the Lake Victoria basin.
        </p>
      </section>

      {/* Vision, Mission, Goal */}
      <section className="max-w-7xl mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-teal-600">
          <Eye className="text-teal-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Our Vision</h3>
          <p className="text-gray-600">{organizationInfo.vision}</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-blue-600">
          <Target className="text-blue-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h3>
          <p className="text-gray-600">{organizationInfo.mission}</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-indigo-600">
          <Compass className="text-indigo-600 mb-4" size={32} />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Our Goal</h3>
          <p className="text-gray-600">To improve vulnerable population health by increasing access to essential services, reducing health disparities, and empowering residents through education and advocacy.</p>
        </div>
      </section>

      {/* Background & Rationale */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Background</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Janpal Community Healthcare Organization (JACHO) is a registered, localized community-based organization driven by the community's desire to address specific health needs, promote well-being, and reduce disparities through tailored grassroots health interventions. We serve as a vital, trusted bridge between formal health systems and communities, focusing on under-served rural populations.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Rationale</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              JACHO is structured to offer systemic importance recognized by the World Health Organization (WHO) as one of the three pillars of Primary Health Care (PHC). We are a participatory, self-sustainable, and volunteer-based organization using a case management approach. We put beneficiaries at the center of their own development, helping them gain livelihood skills, financial literacy, and the capacity to become resilient and self-sufficient.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {coreValues.map((value, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
              <div className="flex justify-center mb-4">{iconMap[value.icon]}</div>
              <h3 className="font-semibold text-gray-800">{value.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}