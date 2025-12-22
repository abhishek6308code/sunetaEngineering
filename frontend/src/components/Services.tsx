// import { useEffect, useState } from 'react';

// import * as Icons from 'lucide-react';
// import { LucideIcon } from 'lucide-react';

// export default function Services() {
//   const [services, setServices] = useState<Service[]>([]);
//   const [subServices, setSubServices] = useState<Record<string, SubService[]>>({});
//   const [loading, setLoading] = useState(true);
//   const [expandedService, setExpandedService] = useState<string | null>(null);

//   useEffect(() => {
//     fetchServices();
//   }, []);

//   const fetchServices = async () => {
//     try {
//       const { data: servicesData, error: servicesError } = await supabase
//         .from('services')
//         .select('*')
//         .order('display_order');

//       if (servicesError) throw servicesError;

//       const { data: subServicesData, error: subServicesError } = await supabase
//         .from('sub_services')
//         .select('*');

//       if (subServicesError) throw subServicesError;

//       setServices(servicesData || []);

//       const grouped = (subServicesData || []).reduce((acc, sub) => {
//         if (!acc[sub.service_id]) {
//           acc[sub.service_id] = [];
//         }
//         acc[sub.service_id].push(sub);
//         return acc;
//       }, {} as Record<string, SubService[]>);

//       setSubServices(grouped);
//     } catch (error) {
//       console.error('Error fetching services:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getIcon = (iconName: string): LucideIcon => {
//     const Icon = (Icons as Record<string, LucideIcon>)[iconName];
//     return Icon || Icons.Wrench;
//   };

//   if (loading) {
//     return (
//       <section id="services" className="py-20 bg-white">
//         <div className="container mx-auto px-6">
//           <div className="text-center">
//             <p className="text-gray-600">Loading services...</p>
//           </div>
//         </div>
//       </section>
//     );
//   }

//  const services0 = [
//   {
//     id: 'steel-industry',
//     name: 'Steel Industry Services',
//     description:
//       'Comprehensive structural fabrication, erection, and utility piping solutions for integrated steel plants.',
//     icon: 'Factory',
//   },
//   {
//     id: 'energy-industry',
//     name: 'Energy Industry Services',
//     description:
//       'Reliable fabrication, erection, and piping services for thermal and power generation plants.',
//     icon: 'Zap',
//   },
//   {
//     id: 'cement-industry',
//     name: 'Cement Industry Services',
//     description:
//       'End-to-end structural fabrication and piping work for cement manufacturing plants.',
//     icon: 'Building2',
//   },
//   {
//     id: 'sugar-industry',
//     name: 'Sugar Mill Industry Services',
//     description:
//       'Specialized fabrication and erection services for sugar mills, including molasses handling systems.',
//     icon: 'Warehouse',
//   },
// ];

// const subServices1: Record<
//   string,
//   { id: string; name: string; description: string }[]
// > = {
//   'steel-industry': [
//     {
//       id: 'structural-piping',
//       name: 'Structural Fabrication & Utility Piping',
//       description:
//         'Heavy structural fabrication and utility piping work for steel plant operations.',
//     },
//     {
//       id: 'oxygen-plant',
//       name: 'Oxygen Plant & Compressor Installation',
//       description:
//         'Fabrication, erection, and compressor installation for oxygen generation plants.',
//     },
//     {
//       id: 'rolling-bar-mill',
//       name: 'Pellet Plant, Bar Mill & Rolling Mill',
//       description:
//         'Complete fabrication and erection of pellet plants, bar mills, and rolling mill equipment.',
//     },
//     {
//       id: 'blast-furnace',
//       name: 'Blast Furnace & Ducting Systems',
//       description:
//         'Blast furnace ducting, chimney fabrication, and associated structural works.',
//     },
//     {
//       id: 'sinter-coke',
//       name: 'Sinter Plant & Coke Oven',
//       description:
//         'Fabrication and erection services for sinter plants, coke ovens, bunkers, silos, and tanks.',
//     },
//     {
//       id: 'tanks-silos',
//       name: 'Bunker, Silo & Tank Fabrication',
//       description:
//         'Fabrication and erection of bunkers, silos, overhead square & round tanks.',
//     },
//   ],

//   'energy-industry': [
//     {
//       id: 'power-silo',
//       name: 'Main Silo & Day Silo',
//       description:
//         'Fabrication and erection of main silos and day silos in power plants.',
//     },
//     {
//       id: 'power-structural',
//       name: 'Structural Fabrication',
//       description:
//         'Heavy structural fabrication works for energy and power generation plants.',
//     },
//     {
//       id: 'power-piping',
//       name: 'Utility & Process Piping',
//       description:
//         'High-quality piping work supporting power plant utilities and operations.',
//     },
//   ],

//   'cement-industry': [
//     {
//       id: 'cement-structural',
//       name: 'Structural Fabrication',
//       description:
//         'Fabrication and erection of heavy structures for cement manufacturing plants.',
//     },
//     {
//       id: 'cement-piping',
//       name: 'Piping Work',
//       description:
//         'Process and utility piping solutions tailored for cement plant requirements.',
//     },
//     {
//       id: 'cement-silo-kiln',
//       name: 'Silo & Kiln Fabrication',
//       description:
//         'Fabrication and erection of silos and kilns used in cement production.',
//     },
//   ],

//   'sugar-industry': [
//     {
//       id: 'molasses-tank',
//       name: 'Molasses Tank Fabrication & Erection',
//       description:
//         'Design, fabrication, and erection of molasses storage tanks for sugar mills.',
//     },
//     {
//       id: 'sugar-piping',
//       name: 'Molasses & Utility Piping Work',
//       description:
//         'Complete piping solutions for molasses handling and sugar plant utilities.',
//     },
//   ],
// };



//   return (
//     <section id="services" className="py-20 bg-white">
//       <div className="container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Comprehensive construction solutions tailored to your needs
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {services0.map((service) => {
//             const Icon = getIcon(service.icon);
//             const subs = subServices[service.id] || [];
//             const isExpanded = expandedService === service.id;

//             return (
//               <div
//                 key={service.id}
//                 className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-8 border border-gray-100"
//               >
//                 <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
//                   <Icon className="text-orange-600" size={32} />
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-3">
//                   {service.name}
//                 </h3>
//                 <p className="text-gray-600 mb-4 leading-relaxed">
//                   {service.description}
//                 </p>

//                 {subServices1[service.id]?.length > 0 && (
//                   <div className="mt-6">
//                     <button
//                       onClick={() =>
//                         setExpandedService(isExpanded ? null : service.id)
//                       }
//                       className="text-orange-600 font-semibold hover:text-orange-700 transition-colors flex items-center gap-2"
//                     >
//                       {isExpanded ? 'Hide' : 'View'} Sub-Services
//                       <Icons.ChevronDown
//                         size={20}
//                         className={`transition-transform ${
//                           isExpanded ? 'rotate-180' : ''
//                         }`}
//                       />
//                     </button>

//                     {isExpanded && (
//                       <ul className="mt-4 space-y-3">
//                         {subServices1[service.id]?.map((sub) => (
//                           <li
//                             key={sub.id}
//                             className="border-l-2 border-orange-600 pl-4"
//                           >
//                             <h4 className="font-semibold text-gray-900">
//                               {sub.name}
//                             </h4>
//                             <p className="text-sm text-gray-600">
//                               {sub.description}
//                             </p>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from 'react';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

type SubService = {
  id: string;
  name: string;
  description: string;
};

export default function Services() {
  const [expandedService, setExpandedService] = useState<string | null>(null);

  const services0: Service[] = [
    {
      id: 'steel-industry',
      name: 'Steel Industry Services',
      description:
        'Comprehensive structural fabrication, erection, and utility piping solutions for integrated steel plants.',
      icon: 'Factory',
    },
    {
      id: 'energy-industry',
      name: 'Energy Industry Services',
      description:
        'Reliable fabrication, erection, and piping services for thermal and power generation plants.',
      icon: 'Zap',
    },
    {
      id: 'cement-industry',
      name: 'Cement Industry Services',
      description:
        'End-to-end structural fabrication and piping work for cement manufacturing plants.',
      icon: 'Building2',
    },
    {
      id: 'sugar-industry',
      name: 'Sugar Mill Industry Services',
      description:
        'Specialized fabrication and erection services for sugar mills, including molasses handling systems.',
      icon: 'Warehouse',
    },
  ];

  const subServices1: Record<string, SubService[]> = {
    'steel-industry': [
      {
        id: 'structural-piping',
        name: 'Structural Fabrication & Utility Piping',
        description:
          'Heavy structural fabrication and utility piping work for steel plant operations.',
      },
      {
        id: 'oxygen-plant',
        name: 'Oxygen Plant & Compressor Installation',
        description:
          'Fabrication, erection, and compressor installation for oxygen generation plants.',
      },
      {
        id: 'rolling-bar-mill',
        name: 'Pellet Plant, Bar Mill & Rolling Mill',
        description:
          'Complete fabrication and erection of pellet plants, bar mills, and rolling mill equipment.',
      },
      {
        id: 'blast-furnace',
        name: 'Blast Furnace & Ducting Systems',
        description:
          'Blast furnace ducting, chimney fabrication, and associated structural works.',
      },
      {
        id: 'sinter-coke',
        name: 'Sinter Plant & Coke Oven',
        description:
          'Fabrication and erection services for sinter plants, coke ovens, bunkers, silos, and tanks.',
      },
      {
        id: 'tanks-silos',
        name: 'Bunker, Silo & Tank Fabrication',
        description:
          'Fabrication and erection of bunkers, silos, overhead square & round tanks.',
      },
    ],

    'energy-industry': [
      {
        id: 'power-silo',
        name: 'Main Silo & Day Silo',
        description:
          'Fabrication and erection of main silos and day silos in power plants.',
      },
      {
        id: 'power-structural',
        name: 'Structural Fabrication',
        description:
          'Heavy structural fabrication works for energy and power generation plants.',
      },
      {
        id: 'power-piping',
        name: 'Utility & Process Piping',
        description:
          'High-quality piping work supporting power plant utilities and operations.',
      },
    ],

    'cement-industry': [
      {
        id: 'cement-structural',
        name: 'Structural Fabrication',
        description:
          'Fabrication and erection of heavy structures for cement manufacturing plants.',
      },
      {
        id: 'cement-piping',
        name: 'Piping Work',
        description:
          'Process and utility piping solutions tailored for cement plant requirements.',
      },
      {
        id: 'cement-silo-kiln',
        name: 'Silo & Kiln Fabrication',
        description:
          'Fabrication and erection of silos and kilns used in cement production.',
      },
    ],

    'sugar-industry': [
      {
        id: 'molasses-tank',
        name: 'Molasses Tank Fabrication & Erection',
        description:
          'Design, fabrication, and erection of molasses storage tanks for sugar mills.',
      },
      {
        id: 'sugar-piping',
        name: 'Molasses & Utility Piping Work',
        description:
          'Complete piping solutions for molasses handling and sugar plant utilities.',
      },
    ],
  };

  const getIcon = (iconName: string): LucideIcon => {
    const Icon = (Icons as Record<string, LucideIcon>)[iconName];
    return Icon || Icons.Wrench;
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive construction solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services0.map((service) => {
            const Icon = getIcon(service.icon);
            const isExpanded = expandedService === service.id;

            return (
              <div
                key={service.id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-8 border border-gray-100"
              >
                <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                  <Icon className="text-orange-600" size={32} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.name}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>

                {subServices1[service.id]?.length > 0 && (
                  <div className="mt-6">
                    <button
                      onClick={() =>
                        setExpandedService(isExpanded ? null : service.id)
                      }
                      className="text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-2"
                    >
                      {isExpanded ? 'Hide' : 'View'} Sub-Services
                      <Icons.ChevronDown
                        size={20}
                        className={`transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-4 space-y-3">
                        {subServices1[service.id].map((sub) => (
                          <li
                            key={sub.id}
                            className="border-l-2 border-orange-600 pl-4"
                          >
                            <h4 className="font-semibold text-gray-900">
                              {sub.name}
                            </h4>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
