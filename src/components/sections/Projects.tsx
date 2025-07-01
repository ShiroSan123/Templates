import React from 'react';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';

interface Project {
  id: number;
  companyId: number;
  companyName: string;
  companyLogo: string;
  name: string;
  description: string;
  technologies: string[];
  status: 'active' | 'completed' | 'planned';
  startDate: string;
}

const ProjectsPage: React.FC = () => {
// Извлекаем ID из URL (например, из "/ProjectDetailsPage101" извлечем "101")
  const { id } = useParams<{ id?: string }>();
  
  // Преобразуем строку в число, извлекая цифры из конца URL
  const projectId = id ? parseInt(id.replace(/\D/g, ''), 10) : null;

  // Данные проектов
  const projects: Project[] = [
    {
      id: 101,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Облачная CRM система',
      description: 'Разработка комплексной CRM системы для управления клиентской базой',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Redis'],
      status: 'active',
      startDate: '2022-03-15'
    },
    {
      id: 102,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Аналитическая платформа',
      description: 'Система для анализа больших данных и бизнес-показателей',
      technologies: ['Python', 'Apache Spark', 'Kafka', 'React', 'D3.js'],
      status: 'completed',
      startDate: '2021-06-10'
    },
    {
      id: 201,
      companyId: 2,
      companyName: 'WebInnovations',
      companyLogo: '/images/employers/webinnovations.png',
      name: 'Платформа для онлайн-образования',
      description: 'Образовательная платформа с видеоуроками и тестированием',
      technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'WebRTC', 'FFmpeg'],
      status: 'active',
      startDate: '2023-01-20'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'planned': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Наши проекты</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Проекты, которые мы разрабатываем в сотрудничестве с компаниями-партнерами
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={project.companyLogo}
                      alt={`Логотип ${project.companyName}`}
                      className="w-24 h-24 object-contain border border-gray-200 rounded-lg p-2"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-1">{project.name}</h2>
                        <p className="text-gray-600">{project.companyName}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 sm:gap-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                          {project.status === 'active' && 'Активный'}
                          {project.status === 'completed' && 'Завершен'}
                          {project.status === 'planned' && 'Запланирован'}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          ID: {project.id}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 mt-2">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech, index) => (
                        <span 
                          key={index} 
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{project.technologies.length - 4} ещё
                        </span>
                      )}
                    </div>
                    
                    {/* Измененная кнопка "Подробнее" - ведет на фиксированную страницу */}
                    <div className="mt-6">
                      <Link
                        to={`/1/ProjectDetailsPage:${project.id}`}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                        Подробнее о проекте
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;