import React from 'react';
import { Link } from 'react-router-dom';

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

interface Employer {
  id: number;
  name: string;
  logo: string;
  email: string;
  phone: string;
  description: string;
}

const CompaniesPage: React.FC = () => {
  // Данные работодателей
  const employers: Employer[] = [
    {
      id: 1,
      name: 'TechSolutions Inc.',
      logo: '/images/employers/techsolutions.png',
      email: 'hr@techsolutions.com',
      phone: '+7 (123) 456-7890',
      description: 'Крупная IT-компания, специализирующаяся на корпоративных решениях и облачных технологиях.'
    },
    {
      id: 2,
      name: 'WebInnovations',
      logo: '/images/employers/webinnovations.png',
      email: 'contact@webinnovations.ru',
      phone: '+7 (987) 654-3210',
      description: 'Студия веб-разработки, создающая инновационные цифровые продукты.'
    },
    {
      id: 3,
      name: 'DigitalAgency',
      logo: '/images/employers/digitalagency.png',
      email: 'info@digitalagency.org',
      phone: '+7 (555) 123-4567',
      description: 'Агентство цифрового маркетинга и веб-разработки.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Наши работодатели</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Компании, которые сотрудничают с нами и предлагают интересные проекты для разработчиков
          </p>
        </div>

        <div className="space-y-8">
          {employers.map((employer) => (
            <div key={employer.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={employer.logo}
                      alt={`Логотип ${employer.name}`}
                      className="w-24 h-24 object-contain border border-gray-200 rounded-lg p-2"
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">{employer.name}</h2>
                    <p className="text-gray-600 mb-4">{employer.description}</p>
                    
                    <div className="flex flex-wrap gap-4 mt-4">
                      <a 
                        href={`mailto:${employer.email}`} 
                        className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {employer.email}
                      </a>
                      <a 
                        href={`tel:${employer.phone.replace(/\D/g, '')}`} 
                        className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {employer.phone}
                      </a>
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/companies/${employer.id}/projects`}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      >
                        Посмотреть подробнее о компании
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

export default CompaniesPage;