import React from 'react';
import { Link } from 'react-router-dom';

const RenatProfile: React.FC = () => {
  // Данные профиля
  const profileData = {
    name: 'Харлампьев Ренат',
    position: 'Fullstack Developer',
    description: 'Основатель компании с 10-летним опытом в веб-разработке. Специализируюсь на создании высоконагруженных приложений с использованием современных технологий.',
    image: '/images/team/renat.jpg',
    socialLinks: {
      telegram: 'https://t.me/ShiruiSan',
      email: 'mailto:renat@example.com',
      github: 'https://github.com/renat-dev',
    },
    skills: [
      { name: 'JavaScript/TypeScript', level: 95 },
      { name: 'React/Next.js', level: 90 },
      { name: 'Node.js/NestJS', level: 85 },
      { name: 'Database Design', level: 80 },
      { name: 'DevOps', level: 75 },
    ],
    experience: [
      {
        position: 'Lead Developer',
        company: 'TechSolutions Inc.',
        period: '2020 - Present',
        description: 'Руководство командой разработчиков, архитектура сложных систем'
      },
      {
        position: 'Senior Fullstack Developer',
        company: 'WebInnovations',
        period: '2016 - 2020',
        description: 'Разработка и оптимизация веб-приложений'
      },
      {
        position: 'Frontend Developer',
        company: 'DigitalAgency',
        period: '2013 - 2016',
        description: 'Создание пользовательских интерфейсов'
      }
    ]
  };

  // Пути к иконкам соцсетей
  const socialIcons = {
    telegram: '/images/social/telegram.svg',
    phone: '/images/social/phone.svg',
    email: '/images/social/email.svg',
    instagram: '/images/social/instagram.svg',
    github: '/images/social/github.svg',
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center text-[--accent-color] hover:text-[--accent-dark] mb-8 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Назад к команде
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Верхняя часть профиля */}
          <div className="md:flex">
            {/* Левая колонка с фото и контактами */}
            <div className="md:w-1/3 p-8 bg-gray-50">
              <div className="text-center">
                <img 
                  src={profileData.image} 
                  alt={profileData.name}
                  className="w-48 h-48 rounded-full object-cover mx-auto mb-6 border-4 border-white shadow-md"
                />
                <h1 className="text-3xl font-bold text-gray-800">{profileData.name}</h1>
                <p className="text-xl text-[--accent-color] mt-2">{profileData.position}</p>
              </div>

              {/* Блок контактов */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Контакты</h3>
                <div className="space-y-3">
                  {profileData.socialLinks.telegram && (
                    <a 
                      href={profileData.socialLinks.telegram} 
                      className="flex items-center text-gray-600 hover:text-[--accent-color] transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={socialIcons.telegram} alt="Telegram" className="w-5 h-5 mr-3" />
                      <span>@ShiruiSan</span>
                    </a>
                  )}
                  {profileData.socialLinks.email && (
                    <a 
                      href={profileData.socialLinks.email} 
                      className="flex items-center text-gray-600 hover:text-[--accent-color] transition-colors"
                    >
                      <img src={socialIcons.email} alt="Email" className="w-5 h-5 mr-3" />
                      <span>renat@example.com</span>
                    </a>
                  )}
                  {profileData.socialLinks.github && (
                    <a 
                      href={profileData.socialLinks.github} 
                      className="flex items-center text-gray-600 hover:text-[--accent-color] transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={socialIcons.github} alt="GitHub" className="w-5 h-5 mr-3" />
                      <span>renat-dev</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Блок навыков */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Навыки</h3>
                <div className="space-y-4">
                  {profileData.skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-600">{skill.name}</span>
                        <span className="text-sm text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-[--accent-color] h-2 rounded-full" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Правая колонка с основной информацией */}
            <div className="md:w-2/3 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Обо мне</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {profileData.description}
                <br /><br />
                Люблю создавать продукты, которые решают реальные проблемы пользователей. Уверен, что качественный код и продуманная архитектура - залог успеха любого проекта.
              </p>

              {/* Блок опыта */}
              <div className="mb-10">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Опыт работы</h3>
                <div className="space-y-6">
                  {profileData.experience.map((exp, index) => (
                    <div key={index} className="border-l-2 border-[--accent-color] pl-5 py-1">
                      <h4 className="text-lg font-semibold text-gray-700">{exp.position}</h4>
                      <p className="text-gray-500">{exp.company} • {exp.period}</p>
                      <p className="text-gray-600 mt-2">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Дополнительная информация */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">Образование</h3>
                <div className="border-l-2 border-[--accent-color] pl-5 py-1">
                  <h4 className="text-lg font-semibold text-gray-700">Магистр компьютерных наук</h4>
                  <p className="text-gray-500">Якутский государственный университет • 2011 - 2016</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenatProfile;