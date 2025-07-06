import React from 'react';
import { Link } from 'react-router-dom';
import { employers } from '../../data/companies';

const CompaniesListPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши работодатели</h1>
          <p className="text-xl text-gray-600 mx-auto max-w-2xl">
            Компании-партнеры, предлагающие лучшие проекты для разработчиков
          </p>
        </div>

        <div className="space-y-10">
          {employers.map((employer) => (
            <div 
              key={employer.id} 
              className="bg-white rounded-2xl shadow-lg border border-gray-200"
            >
              <div className="p-8">
                <div className="flex flex-col sm:flex-row gap-8">
                  <div>
                    <img
                      src={employer.logo}
                      alt={`Логотип ${employer.name}`}
                      className="w-24 h-24 object-contain border border-gray-200 rounded-xl p-2"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">{employer.name}</h2>
                        <p className="text-lg text-gray-500">{employer.industry}</p>
                      </div>
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {employer.industry || 'Технологическая компания'}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-lg mb-6">{employer.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-base mb-6">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>{employer.employees || 'Не указано'} сотрудников</span>
                      </div>
                      
                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>{employer.founded || 'Не указан'} год</span>
                      </div>
                      
                      {/* <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{employer.location || 'Не указано'}</span>
                      </div> */}
                      
                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        <a href={employer.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-lg">
                          Сайт компании
                        </a>
                      </div>
                    </div>
                    
                    {/* <div className="flex flex-wrap gap-2 mt-4">
                      {employer.technologies?.slice(0, 5).map((tech, index) => (
                        <span 
                          key={index} 
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div> */}
                  </div>
                </div>
                
                <div className="mt-8 flex justify-end">
                  <Link
                    to={`/companies/${employer.slug}`}
                    className="inline-flex items-center px-6 py-3 text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Подробнее о компании
                    <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompaniesListPage;