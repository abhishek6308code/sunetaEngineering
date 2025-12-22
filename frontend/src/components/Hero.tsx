import { ArrowRight } from 'lucide-react';
import HomeCarousel from './HomeCarousel';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (<>
    <HomeCarousel />
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-gray-50 to-orange-50">

      <div className="container mx-auto px-6 ">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Three Decades of Experience{' '}
              <span className="text-orange-600">One Vision for the Future</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Backed by 30 years of trust and strengthened by modern engineering technologies, we deliver high-performance industrial solutions across Steel,
               Energy, and Cement sectorswith precision, reliability, and innovation at the core.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                View Projects
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-orange-600 border-2 border-orange-600 px-8 py-4 rounded-lg hover:bg-orange-50 transition-colors font-semibold"
              >
                Get a Quote
              </button>
            </div>
          </div>
          <div className="flex-1">
            <img
              src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Construction site"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
