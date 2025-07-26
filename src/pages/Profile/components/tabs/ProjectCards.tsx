// components/profile/tabs/ProjectCards.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';

interface ProjectCardsProps {
  member: TeamMember;
}

const mockProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Full-stack e-commerce solution",
    role: "Lead Developer",
    status: "In Progress",
    image: "/images/projects/ecommerce.jpg",
    stats: { users: "10K+", languages: "TypeScript", uptime: "99.9%" }
  },
  {
    id: 2,
    title: "Mobile Banking App",
    description: "Secure banking application",
    role: "Backend Developer",
    status: "Completed",
    image: "/images/projects/banking.jpg",
    stats: { users: "50K+", languages: "Python", uptime: "99.8%" }
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Real-time data visualization",
    role: "Full-stack Developer",
    status: "In Progress",
    image: "/images/projects/analytics.jpg",
    stats: { users: "5K+", languages: "JavaScript", uptime: "99.5%" }
  }
];

export const ProjectCards: React.FC<ProjectCardsProps> = ({ member }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % mockProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + mockProjects.length) % mockProjects.length);
  };

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
        >
          {mockProjects.map((project, index) => (
            <div key={project.id} className="w-full md:w-1/3 flex-shrink-0 px-2">
              <div className="bg-gray-800 rounded-lg p-6 shadow-xl border-2 border-yellow-600">
                <div className="w-full h-32 bg-gray-700 rounded mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-400">Role:</span>
                    <span className="text-white ml-2">{project.role}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Status:</span>
                    <span className={`ml-2 ${project.status === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`}>
                      {project.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Users:</span>
                    <span className="text-white ml-2">{project.stats.users}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Uptime:</span>
                    <span className="text-white ml-2">{project.stats.uptime}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-600">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Languages</span>
                    <span className="text-yellow-400 font-semibold">{project.stats.languages}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <button 
        onClick={prevSlide}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full"
      >
        ←
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full"
      >
        →
      </button>
    </div>
  );
};