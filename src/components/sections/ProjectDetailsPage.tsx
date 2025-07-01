import React from 'react';
import { Link, useParams } from 'react-router-dom';

interface TeamMember {
  userId: number;
  name: string;
  role: string;
  avatar: string;
  profileLink: string;
}

interface HeroProps {
  tags?: string[];
}

interface ProjectDetails {
  id: number;
  companyId: number;
  companyName: string;
  companyLogo: string;
  name: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  status: 'active' | 'completed' | 'planned';
  startDate: string;
  endDate?: string;
  team: TeamMember[];
}

const ProjectDetailsPage: React.FC<HeroProps> = ({ tags = [] }) => {
  const { id } = useParams<{ id: string }>();
  
  // Данные всех проектов
  const projects: ProjectDetails[] = [
    {
      id: 101,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Облачная CRM система',
      description: 'Разработка комплексной CRM системы для управления клиентской базой',
      fullDescription: 'Полное описание проекта: система включает модуль управления клиентами, интеграцию с 1С, телефонией и email-рассылками. Реализована возможность создания сложных воронок продаж и автоматизации бизнес-процессов. Проект разрабатывается с использованием микросервисной архитектуры и поддерживает горизонтальное масштабирование.',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Redis', 'Docker', 'Kubernetes'],
      status: 'active',
      startDate: '2022-03-15',
      team: [
        {
          userId: 1,
          name: 'Иванов Алексей',
          role: 'Frontend Developer',
          avatar: '/images/team/alexey.jpg',
          profileLink: '/team/1'
        },
        {
          userId: 2,
          name: 'Петрова Мария',
          role: 'Backend Developer',
          avatar: '/images/team/maria.jpg',
          profileLink: '/team/2'
        },
        {
          userId: 3,
          name: 'Сидоров Дмитрий',
          role: 'DevOps Engineer',
          avatar: '/images/team/dmitry.jpg',
          profileLink: '/team/3'
        }
      ]
    },
    {
      id: 102,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Аналитическая платформа',
      description: 'Система для анализа больших данных и бизнес-показателей',
      fullDescription: 'Разработка платформы для обработки и визуализации больших данных с возможностью создания пользовательских отчетов и дашбордов.',
      technologies: ['Python', 'Apache Spark', 'Kafka', 'React', 'D3.js'],
      status: 'completed',
      startDate: '2021-06-10',
      endDate: '2022-11-30',
      team: [
        {
          userId: 4,
          name: 'Кузнецова Елена',
          role: 'Data Scientist',
          avatar: '/images/team/elena.jpg',
          profileLink: '/team/4'
        },
        {
          userId: 2,
          name: 'Петрова Мария',
          role: 'Backend Developer',
          avatar: '/images/team/maria.jpg',
          profileLink: '/team/2'
        }
      ]
    },
    {
      id: 201,
      companyId: 2,
      companyName: 'WebInnovations',
      companyLogo: '/images/employers/webinnovations.png',
      name: 'Платформа для онлайн-образования',
      description: 'Образовательная платформа с видеоуроками и тестированием',
      fullDescription: 'Создание платформы для дистанционного обучения с поддержкой видеолекций, интерактивных тестов, домашних заданий и системы проверки.',
      technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'WebRTC', 'FFmpeg'],
      status: 'active',
      startDate: '2023-01-20',
      team: [
        {
          userId: 5,
          name: 'Васильев Артем',
          role: 'Frontend Developer',
          avatar: '/images/team/artem.jpg',
          profileLink: '/team/5'
        },
        {
          userId: 6,
          name: 'Николаев Сергей',
          role: 'Fullstack Developer',
          avatar: '/images/team/sergey.jpg',
          profileLink: '/team/6'
        }
      ]
    }
  ];

   // Находим проект по ID
  const project = projects.find(project => project.id === Number(id));

	if (!project) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-gray-800">Проект не найден</h1>
					<Link to="/projects" className="mt-4 inline-block text-blue-600 hover:underline">
						Вернуться к списку проектов
					</Link>
				</div>
			</div>
		);
	}

	if (!id) return <div>Некорректный ID проекта</div>;

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ru-RU', options);
  };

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
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link 
            to="/projects" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Назад к списку проектов
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-2/3">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={project.companyLogo}
                    alt={`Логотип ${project.companyName}`}
                    className="w-16 h-16 object-contain border border-gray-200 rounded-lg p-1"
                  />
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{project.companyName}</h2>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status === 'active' && 'Активный'}
                      {project.status === 'completed' && 'Завершен'}
                      {project.status === 'planned' && 'Запланирован'}
                    </span>
                  </div>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mb-4">{project.name}</h1>
                <p className="text-lg text-gray-600 mb-6">{project.description}</p>

                <div className="prose max-w-none text-gray-600 mb-8">
                  <p>{project.fullDescription}</p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Технологии</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:w-1/3">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Детали проекта</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">ID проекта</h4>
                      <p className="text-gray-800 font-mono">{project.id}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500">Дата начала</h4>
                      <p className="text-gray-800">{formatDate(project.startDate)}</p>
                    </div>
                    
                    {project.endDate && (
                      <div>
                        <h4 className="text-sm font-medium text-gray-500">Дата завершения</h4>
                        <p className="text-gray-800">{formatDate(project.endDate)}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Команда</h3>
                    <div className="space-y-3">
                      {project.team.map(member => (
                        <Link
                          key={member.userId}
                          to={member.profileLink}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-medium text-gray-800">{member.name}</h4>
                            <p className="text-sm text-gray-500">{member.role}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;