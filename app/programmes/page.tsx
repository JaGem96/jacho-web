// app/programmes/page.tsx
import { 
  Baby, Bug, Droplets, GraduationCap, Brain, Stethoscope 
} from "lucide-react";

const detailedProgrammes = [
  {
    title: "Maternal and Child Health",
    icon: <Baby className="text-pink-600" size={40} />,
    description: "Ensuring safe pregnancies, prenatal care, and healthy childhoods. We work to reduce maternal and infant mortality rates in rural communities around Lake Victoria.",
    focus: ["Prenatal & Postnatal care", "Immunization drives", "Nutrition education"]
  },
  {
    title: "Infectious Disease Control",
    icon: <Bug className="text-red-600" size={40} />,
    description: "Prevention, testing, and management of communicable diseases at the grassroots level, including malaria, HIV/AIDS, and tuberculosis awareness.",
    focus: ["Malaria prevention", "HIV/AIDS sensitization", "Community testing camps"]
  },
  {
    title: "WASH (Water, Sanitation & Hygiene)",
    icon: <Droplets className="text-blue-600" size={40} />,
    description: "Implementing sustainable water, sanitation, and hygiene initiatives to prevent waterborne diseases and promote sustainable rural health.",
    focus: ["Clean water access", "Sanitation infrastructure", "Hygiene education"]
  },
  {
    title: "Community Capacity Building",
    icon: <GraduationCap className="text-yellow-600" size={40} />,
    description: "Empowering locals with livelihood skills and financial literacy, putting beneficiaries at the center of their own economic and social development.",
    focus: ["Financial literacy", "Livelihood skills", "Women empowerment"]
  },
  {
    title: "Mental Health & Psycho-social Support",
    icon: <Brain className="text-purple-600" size={40} />,
    description: "Providing crucial psycho-social support, counseling, and mental health awareness in communities where these services are traditionally stigmatized or unavailable.",
    focus: ["Counseling services", "Stigma reduction", "Trauma support"]
  },
  {
    title: "Non-Communicable Disease (NCD) Management",
    icon: <Stethoscope className="text-teal-600" size={40} />,
    description: "Holistic community management and mobilization for NCDs like diabetes and hypertension, which are increasingly affecting rural populations.",
    focus: ["Screening & mobilization", "Lifestyle education", "Patient support groups"]
  }
];

export default function ProgrammesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-teal-700 to-blue-800 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Programmes</h1>
        <p className="text-xl text-teal-100 max-w-3xl mx-auto">
          Comprehensive, grassroots interventions designed to improve local health outcomes and foster community resilience.
        </p>
      </section>

      {/* Programmes List */}
      <section className="max-w-7xl mx-auto py-16 px-4">
        <div className="space-y-12">
          {detailedProgrammes.map((prog, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col md:flex-row"
            >
              {/* Icon / Visual Side */}
              <div className="bg-gray-50 p-8 md:w-1/4 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                  {prog.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 text-center">{prog.title}</h3>
              </div>
              
              {/* Content Side */}
              <div className="p-8 md:w-3/4">
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                  {prog.description}
                </p>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Key Focus Areas:</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {prog.focus.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600 bg-teal-50 px-3 py-2 rounded-lg">
                        <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}