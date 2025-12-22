import { Building2, Factory, HardHat, ShieldCheck, Users, Award, ArrowRight } from 'lucide-react';
import furnace from '../assets/project/furnace.webp';
import molasses from '../assets/project/molasses.jpg';
import ntpc from '../assets/project/ntpc.webp';
import oxygen from '../assets/project/oxygen.png';

import steel from '../assets/service/steel.jpg';
import sugar from '../assets/service/sugar.jpg';
import energy from '../assets/service/energy.jpg';
import cement from '../assets/service/cement.jpg';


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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Engineering Excellence Since 1996
          </h2>
          {/* <p className="text-lg text-black-300 max-w-3xl mx-auto">
            <h2 className="text-lg md:text-3xl font-bold mb-4">
              Engineering Excellence Since 1996
            </h2>

          </p> */}
        </div>
      </div>

      {/* Who We Are */}
      <div className="max-w-7xl mx-auto px-6 py-0 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At <strong>SUNITA Engineering Industrial Services Pvt. Ltd. </strong>, we
            provide world-class project solutions and construction services
            backed by three decades of hands-on experience.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our Evolution Our journey began in 1996 as
            <strong> SUNITA Construction</strong>.  Over the next 30 years, we built a
            reputation for reliability and timely delivery across the Steel,
            Energy, and Cement sectors. In 2025, to reflect our growth,
            enhanced technical capabilities, and expanded service
            offerings, we officially transitioned from <br></br><strong>SUNITA Construction </strong>
            to <strong>SUNITA Engineering </strong>Industrial Services Pvt. Ltd.
          </p>
          <p className="text-gray-600 leading-relaxed">
            To better serve our clients in a rapidly changing landscape, we
            have undergone a complete transformation. Today, we are
            proud to introduce ourselves as NEETA ENGINEERING. This
            isn't just a new name; it’s a commitment to the future. We have
            integrated the latest industry-leading techniques and state-of
            the-art equipment to ensure that our 30 years of experience is
            now powered by tomorrow’s technology.
          </p>
          <button
            onClick={() => scrollToSection('clients')}
            className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
          >
            View Clients
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-orange-600 text-white p-6 rounded-xl shadow text">
            {/* <img src={furnace} alt="About Us" className="w-full h-48 object-cover rounded-md" /> */}
            {/* <Factory className="w-10 h-10 mx-auto text-orange-600 mb-3" /> */}
            <h6 className="font-semibold">Founded: 1996(As SUNITA Construction) </h6>
           
         
          </div>
          <div className="bg-orange-600 text-white p-6 rounded-xl shadow text-center">
            {/* <img src={molasses} alt="About Us" className="w-full h-48 object-cover rounded-md" /> */}
            {/* <HardHat className="w-10 h-10 mx-auto text-orange-600 mb-3" /> */}
            <h4 className="font-semibold">Certification: ISO 9001 Certified</h4>
           
          </div>
          <div className="bg-orange-600 text-white p-6 rounded-xl shadow text-center">
            {/* <img src={ntpc} alt="About Us" className="w-full h-48 object-cover rounded-md" /> */}
            {/* <ShieldCheck className="w-10 h-10 mx-auto text-orange-600 mb-3" /> */}
            <h4 className="font-semibold">Experience: 30 Years in Heavy Industry</h4>
          </div>
          <div className="bg-orange-600 text-white p-6 rounded-xl shadow text-center">
            {/* <img src={oxygen} alt="About Us" className="w-full h-48 object-cover rounded-md" /> */}
            {/* <Building2 className="w-10 h-10 mx-auto text-orange-600 mb-3" /> */}
            <h4 className="font-semibold">Rebranded: 2025 (As SUNITA Engineering Industrial Services Pvt. Ltd.) </h4>
          </div>
        </div>
      </div>


      {/* Mission & Vision */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-2 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-3">Our Expertise</h3>
            <p className="text-gray-600 leading-relaxed">
              We specialize in high-precision fabrication and
              erection for complex industrial environments. Our core
              competencies include:
            </p>
         <div className="text-gray-600 leading-relaxed px-4 py-4">
  <p className="mb-2">
    We provide the following services:
  </p>

  <ul className="list-disc pl-6 space-y-1">
    <li>
      <strong>Structural Work:</strong> Expert fabrication and erection.
    </li>
    <li>
      <strong>Plant Components:</strong> Bag filters, Benzol plants, hoppers,
      and silos.
    </li>
    <li>
      <strong>Specialized Engineering:</strong> Plate rolling, ducting, piping,
      and chimney work.
    </li>
    {/* <li>
      Quality assurance and compliance.
    </li> */}
  </ul>
</div>

          </div>

          <div>
            <h3 className="text-2xl font-bold mb-3">Quality You Can Trust</h3>
            <p className="text-gray-600 leading-relaxed">
              We don’t just build; we build to the
              highest standards. As an <strong>ISO 9001 certified company</strong>, we are
              committed to rigorous quality control. We are constantly
              evolving and working toward further international quality
              certifications to ensure our clients receive the safest and most
              efficient industrial solutions available.
            </p>
          </div>
        </div>
      </div>
      {/* Mission & Vision */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-2 grid md:grid-cols-2 gap-12">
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
          We Provide Service In
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-2 rounded-xl shadow text-center">
            <img src={sugar} alt="About Us" className="w-full h-48 object-cover rounded-md" />
            <h4 className="font-semibold mb-2"> Sugar Mill Plant</h4>

          </div>
          <div className="bg-white p-2 rounded-xl shadow text-center">
            <img src={energy} alt="About Us" className="w-full h-48 object-cover rounded-md" />
            <h4 className="font-semibold mb-2"> Energy Industries</h4>

          </div>
          <div className="bg-white p-2 rounded-xl shadow text-center">
            <img src={steel} alt="About Us" className="w-full h-48 object-cover rounded-md" />
            <h4 className="font-semibold mb-2"> Steel Industries</h4>

          </div>
          <div className="bg-white p-2 rounded-xl shadow text-center">
            <img src={cement} alt="About Us" className="w-full h-48 object-cover rounded-md" />
            <h4 className="font-semibold mb-2"> Cement Plant</h4>

          </div>



        </div>
      </div>
      {/* working Area */}
      <div className="max-w-7xl mx-auto px-6 py-8">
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
