import { useEffect, useState } from 'react';
import cement from '../assets/project/cement.avif';
import furnace from '../assets/project/furnace.webp';
import molasses from '../assets/project/molasses.jpg';
import ntpc from '../assets/project/ntpc.webp';
import oxygen from '../assets/project/oxygen.png';
import ricemill from '../assets/project/ricemill.jpg';

import { Calendar, MapPin, Clock } from 'lucide-react';
export type Project = {
  id: string;
  name: string;
  description: string;
  status: 'running' | 'upcoming' | 'completed';
  image_url: string;
  location?: string;
  completion_date?: string;
  created_at?: string;
};

type ProjectStatus = 'all' | 'running' | 'upcoming' | 'completed';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<ProjectStatus>('all');

useEffect(() => {
  if (activeFilter === 'all') {
    setFilteredProjects(projects);
  } else {
    setFilteredProjects(
      projects.filter((p) => p.status === activeFilter)
    );
  }
}, [activeFilter, projects]);

useEffect(() => {
  setProjects(DUMMY_PROJECTS);
  setFilteredProjects(DUMMY_PROJECTS);
  setLoading(false);
}, []);

 const DUMMY_PROJECTS: Project[] = [
  // 🔵 RUNNING PROJECTS
  {
    id: '1',
    name: 'Blast Furnace Ducting Work',
    description:
      'Fabrication and erection of blast furnace ducting system for integrated steel plant.',
    status: 'running',
    image_url:
      furnace,
    location: 'Jamshedpur, Jharkhand',
    completion_date: '2025-03-30',
    created_at: '2024-12-01',
  },
  {
    id: '2',
    name: 'Molasses Tank Fabrication',
    description:
      'Molasses tank fabrication and piping work for sugar mill plant.',
    status: 'running',
    image_url:
      molasses,
    location: 'Kolhapur, Maharashtra',
    completion_date: '2025-04-15',
    created_at: '2024-12-05',
  },

  // 🟡 UPCOMING PROJECTS
  {
    id: '3',
    name: 'Cement Plant Silo Construction',
    description:
      'Structural fabrication and erection of silo and kiln for cement plant.',
    status: 'upcoming',
    image_url:
      cement,
    location: 'Raipur, Chhattisgarh',
    completion_date: '2025-08-10',
    created_at: '2025-01-10',
  },
  {
    id: '4',
    name: 'Power Plant Day Silo',
    description:
      'Fabrication and installation of main silo and day silo in thermal power plant.',
    status: 'upcoming',
    image_url:
      ntpc,
    location: 'Korba, Chhattisgarh',
    completion_date: '2025-09-20',
    created_at: '2025-01-20',
  },

  // 🟢 COMPLETED PROJECTS
  {
    id: '5',
    name: 'Rolling Mill Equipment Installation',
    description:
      'Complete fabrication, erection and alignment of rolling mill equipment.',
    status: 'completed',
    image_url:
      ricemill,
    location: 'Bhilai, Chhattisgarh',
    completion_date: '2024-09-15',
    created_at: '2024-06-01',
  },
  {
    id: '6',
    name: 'Oxygen Plant Compressor Installation',
    description:
      'Installation and commissioning of oxygen plant compressor system.',
    status: 'completed',
    image_url:
      oxygen,
    location: 'Rourkela, Odisha',
    completion_date: '2024-07-30',
    created_at: '2024-05-10',
  },
   {
    id: '7',
    name: 'Blast Furnace Ducting Work',
    description:
      'Fabrication and erection of blast furnace ducting system for integrated steel plant.',
    status: 'completed',
    image_url:
      furnace,
    location: 'Jamshedpur, Jharkhand',
    completion_date: '2025-03-30',
    created_at: '2024-12-01',
  },
  {
    id: '8',
    name: 'Molasses Tank Fabrication',
    description:
      'Molasses tank fabrication and piping work for sugar mill plant.',
    status: 'completed',
    image_url:
      molasses,
    location: 'Kolhapur, Maharashtra',
    completion_date: '2025-04-15',
    created_at: '2024-12-05',
  },

  // 🟡 UPCOMING PROJECTS
  {
    id: '9',
    name: 'Cement Plant Silo Construction',
    description:
      'Structural fabrication and erection of silo and kiln for cement plant.',
    status: 'running',
    image_url:
      cement,
    location: 'Raipur, Chhattisgarh',
    completion_date: '2025-08-10',
    created_at: '2025-01-10',
  },
  {
    id: '10',
    name: 'Power Plant Day Silo',
    description:
      'Fabrication and installation of main silo and day silo in thermal power plant.',
    status: 'running',
    image_url:
      ntpc,
    location: 'Korba, Chhattisgarh',
    completion_date: '2025-09-20',
    created_at: '2025-01-20',
  },

  // 🟢 COMPLETED PROJECTS
  {
    id: '11',
    name: 'Rolling Mill Equipment Installation',
    description:
      'Complete fabrication, erection and alignment of rolling mill equipment.',
    status: 'upcoming',
    image_url:
      ricemill,
    location: 'Bhilai, Chhattisgarh',
    completion_date: '2024-09-15',
    created_at: '2024-06-01',
  },
  {
    id: '12',
    name: 'Oxygen Plant Compressor Installation',
    description:
      'Installation and commissioning of oxygen plant compressor system.',
    status: 'upcoming',
    image_url:
      oxygen,
    location: 'Rourkela, Odisha',
    completion_date: '2024-07-30',
    created_at: '2024-05-10',
  },
];


  

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-blue-100 text-blue-800';
      case 'upcoming':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Clock size={16} />;
      case 'upcoming':
        return <Calendar size={16} />;
      case 'completed':
        return <Calendar size={16} />;
      default:
        return <Calendar size={16} />;
    }
  };

  const filters: { label: string; value: ProjectStatus }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'Running', value: 'running' },
    { label: 'Upcoming', value: 'upcoming' },
    { label: 'Completed', value: 'completed' },
  ];

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-gray-600">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Projects</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Explore our portfolio of exceptional construction projects
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeFilter === filter.value
                    ? 'bg-orange-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No projects found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image_url}
                    alt={project.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div
                    className={`absolute top-4 right-4 ${getStatusColor(
                      project.status
                    )} px-4 py-2 rounded-full font-semibold text-sm flex items-center gap-2 shadow-md`}
                  >
                    {getStatusIcon(project.status)}
                    {project.status.charAt(0).toUpperCase() +
                      project.status.slice(1)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  {project.location && (
                    <div className="flex items-center gap-2 text-gray-500 mb-2">
                      <MapPin size={16} />
                      <span className="text-sm">{project.location}</span>
                    </div>
                  )}
                  {project.completion_date && (
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar size={16} />
                      <span className="text-sm">
                        {project.status === 'completed' ? 'Completed: ' : 'Due: '}
                        {new Date(project.completion_date).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
