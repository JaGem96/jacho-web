import { organizationInfo, coreValues, goals, objectives, achievements, challenges } from "@/lib/data";
import { Heart, Users, Scale, ShieldCheck, ClipboardList, Target, CheckCircle, AlertTriangle, Rocket, type LucideIcon } from "lucide-react";

// Properly typed icon map (no more 'any')
const iconMap: Record<string, LucideIcon> = {
  Heart: Heart,
  Users: Users,
  Scale: Scale,
  ShieldCheck: ShieldCheck,
  ClipboardList: ClipboardList,
};

export default function AboutPage() {
  return (
    <div className="py-16 px-4 max-w-7xl mx-auto space-y-20">
      
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-teal-800">About {organizationInfo.acronym}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A registered, volunteer-based community organization bridging the gap between formal health systems and under-served rural populations around the Lake Victoria basin.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-teal-50 p-8 rounded-2xl border border-teal-100">
          <Target className="text-teal-700 mb-4" size={40} />
          <h2 className="text-2xl font-bold text-teal-800 mb-3">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">{organizationInfo.mission}</p>
        </div>
        <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
          <Rocket className="text-blue-700 mb-4" size={40} />
          <h2 className="text-2xl font-bold text-blue-800 mb-3">Our Vision</h2>
          <p className="text-gray-700 leading-relaxed">{organizationInfo.vision}</p>
        </div>
      </div>

      {/* Core Values */}
      <div>
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {coreValues.map((value, index) => {
            const IconComponent = iconMap[value.icon] ?? Heart;
            return (
              <div key={index} className="flex flex-col items-center text-center bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="bg-teal-100 p-3 rounded-full mb-4">
                  <IconComponent className="text-teal-700" size={24} />
                </div>
                <span className="font-semibold text-gray-800">{value.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Goals & Objectives */}
      <div className="bg-gray-50 p-8 md:p-12 rounded-3xl">
        <h2 className="text-3xl font-bold text-teal-800 mb-4">Our Goal</h2>
        <p className="text-lg text-gray-700 mb-8 italic border-l-4 border-teal-500 pl-4">{goals}</p>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Objectives</h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {objectives.map((obj, index) => (
            <li key={index} className="flex items-start gap-3">
              <CheckCircle className="text-teal-600 shrink-0 mt-1" size={20} />
              <span className="text-gray-700">{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Achievements & Challenges */}
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-teal-800 mb-6 flex items-center gap-2">
            <CheckCircle size={28} /> Major Achievements
          </h2>
          <ul className="space-y-4">
            {achievements.map((item, index) => (
              <li key={index} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-teal-500 text-gray-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-red-800 mb-6 flex items-center gap-2">
            <AlertTriangle size={28} /> Current Challenges
          </h2>
          <ul className="space-y-4">
            {challenges.map((item, index) => (
              <li key={index} className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-red-400 text-gray-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </div>
  );
}