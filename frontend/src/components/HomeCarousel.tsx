import { useEffect, useState } from 'react';

import cement from '../assets/project/cement.avif';
import furnace from '../assets/project/furnace.webp';
import molasses from '../assets/project/molasses.jpg';
import ntpc from '../assets/project/ntpc.webp';
import oxygen from '../assets/project/oxygen.png';
import ricemill from '../assets/project/ricemill.jpg';

type Slide = {
  image: string;
  title: string;
  description: string;
};

const slides: Slide[] = [
  {
    image: cement,
    title: 'Cement Plant Fabrication & Erection',
    description:
      'Complete structural fabrication, silo construction, and erection work for cement manufacturing plants.',
  },
  {
    image: molasses,
    title: 'Molasses Tank & Process Piping',
    description:
      'Design, fabrication, and installation of molasses storage tanks and industrial piping systems.',
  },
  {
    image: furnace,
    title: 'Blast Furnace & Ducting Systems',
    description:
      'Heavy fabrication and erection of blast furnace ducting and gas handling systems for steel plants.',
  },
  {
    image: ntpc,
    title: 'Thermal Power Plant Structures',
    description:
      'Execution of critical structural works, silos, and equipment supports for power generation units.',
  },
  {
    image: oxygen,
    title: 'Oxygen & Gas Plant Installations',
    description:
      'Installation and commissioning of oxygen plants, compressors, and industrial gas pipelines.',
  },
  {
    image: ricemill,
    title: 'Rice Mill & Agro Processing Plants',
    description:
      'Fabrication and erection of storage bins, conveyors, and processing structures for rice mills.',
  },
  {
    image: furnace,
    title: 'Heavy Industrial Fabrication',
    description:
      'Precision fabrication of heavy industrial equipment, platforms, and custom steel structures.',
  },
];


export default function HomeCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto slide
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div
      className="relative w-full h-[50vh] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />

          {/* Caption */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center px-6">
            <div className="text-white max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl">{slide.description}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/70 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
      >
        ›
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === current ? 'bg-white scale-110' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
