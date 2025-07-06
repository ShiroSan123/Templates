import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { employers } from '../../data/companies';

const CompanyProfilePage: React.FC = () => {
  const { companySlug } = useParams<{ companySlug: string }>();

  const company = employers.find(emp => emp.slug === companySlug);

  if (!company) {
    return <p className="text-center mt-20 text-gray-600">Компания не найдена</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Основная информация о компании */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-8">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex-shrink-0">
              <img
                src={company.logo}
                alt={`Логотип ${company.name}`}
                className="w-24 h-24 object-contain border border-gray-200 rounded-lg p-2"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{company.name}</h1>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {company.industry}
                </span>
                <span className="text-gray-500">{company.founded} год основания</span>
              </div>
              <p className="text-gray-600 mb-6">{company.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={`/companies/${company.slug}/projects`}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Посмотреть проекты компании
                </Link>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                  Перейти на сайт
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Детальная информация */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* О компании */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">О компании</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Специализация</h3>
                <p className="mt-1 text-gray-900">{company.industry}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Количество сотрудников</h3>
                <p className="mt-1 text-gray-900">{company.employees || 'Не указано'}</p>
              </div>
              {/* <div>
                <h3 className="text-sm font-medium text-gray-500">Технологии</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {company.technologies?.map((tech, index) => (
                    <span 
                      key={index} 
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      {tech}
                    </span>
                  )) || 'Не указаны'}
                </div>
              </div> */}
            </div>
          </div>

          {/* Контакты */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Контакты</h2>
            <div className="space-y-4">
              {/* <div>
                <h3 className="text-sm font-medium text-gray-500">Адрес</h3>
                <p className="mt-1 text-gray-900">{company.address || 'Не указан'}</p>
              </div> */}
              <div>
                <h3 className="text-sm font-medium text-gray-500">Email</h3>
                <p className="mt-1 text-gray-900">{company.email || 'Не указан'}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">Телефон</h3>
                <p className="mt-1 text-gray-900">{company.phone || 'Не указан'}</p>
              </div>
              {/* <div>
                <h3 className="text-sm font-medium text-gray-500">Социальные сети</h3>
                <div className="mt-2 flex gap-3">
                  {company.social?.linkedin && (
                    <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                      LinkedIn
                    </a>
                  )}
                  {company.social?.twitter && (
                    <a href={company.social.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600">
                      Twitter
                    </a>
                  )}
                  {(!company.social?.linkedin && !company.social?.twitter) && 'Не указаны'}
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* Дополнительная информация */}
        {/* <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Дополнительная информация</h2>
          {company.benefits && (
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Преимущества работы</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                {company.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </div>
          )}
          {company.culture && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Корпоративная культура</h3>
              <p className="text-gray-600">{company.culture}</p>
            </div>
          )}
        </div> */}

        {/* Кнопка возврата */}
        <div className="text-center">
          <Link
            to="/companies"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            ← Назад к списку компаний
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfilePage;