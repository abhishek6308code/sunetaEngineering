import { Building2, Factory, HardHat, ShieldCheck, Users, Award } from 'lucide-react';

export default function About() {
      const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section id="about" className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <div className="relative bg-white-900 text-black">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Our Company
          </h1>
          <p className="text-lg text-black-300 max-w-3xl mx-auto">
            Delivering reliable industrial construction and fabrication
            solutions with uncompromised quality and safety.
          </p>
        </div>
      </div>

      {/* Who We Are */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a trusted industrial construction and fabrication company
            specializing in cement plants, steel plants, power plants, oxygen
            plants, and agro-processing units. Our expertise spans from design
            and fabrication to erection and commissioning.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With a skilled workforce, modern equipment, and strict quality
            controls, we execute complex projects safely, efficiently, and on
            schedule.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <Factory className="w-10 h-10 mx-auto text-orange-600 mb-3" />
            <h4 className="font-semibold">Industrial Expertise</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <HardHat className="w-10 h-10 mx-auto text-orange-600 mb-3" />
            <h4 className="font-semibold">Skilled Workforce</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <ShieldCheck className="w-10 h-10 mx-auto text-orange-600 mb-3" />
            <h4 className="font-semibold">Safety First</h4>
          </div>
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <Building2 className="w-10 h-10 mx-auto text-orange-600 mb-3" />
            <h4 className="font-semibold">Quality Construction</h4>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver high-quality industrial construction and fabrication
              solutions through innovation, skilled execution, and a strong
              commitment to safety and client satisfaction.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become a leading industrial construction partner recognized
              for engineering excellence, reliability, and sustainable growth.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow text-center">
            <Users className="w-10 h-10 mx-auto text-orange-600 mb-4" />
            <h4 className="font-semibold mb-2">Experienced Team</h4>
            <p className="text-gray-600 text-sm">
              Engineers and technicians with strong industrial experience.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <Award className="w-10 h-10 mx-auto text-orange-600 mb-4" />
            <h4 className="font-semibold mb-2">Proven Track Record</h4>
            <p className="text-gray-600 text-sm">
              Successfully delivered projects across multiple industries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <ShieldCheck className="w-10 h-10 mx-auto text-orange-600 mb-4" />
            <h4 className="font-semibold mb-2">Safety & Compliance</h4>
            <p className="text-gray-600 text-sm">
              Strict adherence to safety standards and quality norms.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow text-center">
            <Building2 className="w-10 h-10 mx-auto text-orange-600 mb-4" />
            <h4 className="font-semibold mb-2">End-to-End Solutions</h4>
            <p className="text-gray-600 text-sm">
              From planning to execution and commissioning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
