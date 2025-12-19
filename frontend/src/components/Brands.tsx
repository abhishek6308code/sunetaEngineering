import React from 'react';
import { useEffect, useState } from 'react';

import aditya from '../assets/aditya.jpg';
import amns from '../assets/amns.png';
import jsw from '../assets/jsw.jpg';
import essar from '../assets/essar.png';
import ispat from '../assets/ispat.png';
import jindal from '../assets/jindal.png';
import kalyani from '../assets/kalyani.jpg';
import lloyd from '../assets/lloyd.png';
import micco from '../assets/micco.jpg';
import mukand from '../assets/mukand.png';
import neco from '../assets/neco.jpg';
import pennar from '../assets/pennar.png';
import ppgcl from '../assets/ppgcl.png';
import reliance from '../assets/reliance.png';
import uttam from '../assets/uttam.jpg';


export default function Brands() {
  // const [brands, setBrands] = useState<Brand[]>([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetchBrands();
  // }, []);

  // const fetchBrands = async () => {
  //   try {
  //     const { data, error } = await supabase
  //       .from('brands')
  //       .select('*')
  //       .order('display_order');

  //     if (error) throw error;
  //     setBrands(data || []);
  //   } catch (error) {
  //     console.error('Error fetching brands:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // if (loading) {
  //   return (
  //     <section id="clients" className="py-20 bg-white">
  //       <div className="container mx-auto px-6">
  //         <div className="text-center">
  //           <p className="text-gray-600">Loading clients...</p>
  //         </div>
  //       </div>
  //     </section>
  //   );
  // }
  const brands = [
    { id: '1', name: 'Aditya Birla Group', logo_url: aditya },
    { id: '2', name: 'AMNS India', logo_url: amns },
    { id: '3', name: 'JSW Steel', logo_url: jsw },
    { id: '4', name: 'Essar Steel', logo_url: essar },
    { id: '5', name: 'Ispat Industries', logo_url: ispat },
    { id: '6', name: 'Jindal Steel & Power', logo_url: jindal },
    { id: '7', name: 'Kalyani Steels', logo_url: kalyani },
    { id: '8', name: 'Lloyds Steel', logo_url: lloyd },
    { id: '9', name: 'Micco Steels', logo_url: micco },
    { id: '10', name: 'Mukand Engineers', logo_url: mukand },
    { id: '11', name: 'NECO Industries', logo_url: neco },
    { id: '12', name: 'Pennar Industries', logo_url: pennar },
    { id: '13', name: 'PPGCL', logo_url: ppgcl },
    { id: '14', name: 'Reliance Steel', logo_url: reliance },
    { id: '15', name: 'Uttam Galva Steels', logo_url: uttam },
  ];

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted By Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're proud to have worked with these exceptional brands
          </p>
        </div>

        {brands.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No client logos to display.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {brands.map((brand) => (
              <div
                key={brand.id}
                className="flex items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <img
                  src={brand.logo_url}
                  alt={brand.name}
                  className="max-h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                  title={brand.name}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
