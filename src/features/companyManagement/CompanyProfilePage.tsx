import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { employers } from '../../data/companies';
import { useAppContext } from '@/app/AppContext';

const CompanyProfilePage: React.FC = () => {
  const { settings } = useAppContext();
  const { darkMode } = settings;
  const { companySlug } = useParams<{ companySlug: string }>();

  const company = employers.find(emp => emp.slug === companySlug);

  if (!company) {
    return (
      <p className={`text-center mt-20 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        Компания не найдена
      </p>
    );
  }

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto">
        {/* Основная информация о компании */}
        <div className={`rounded-xl shadow-md overflow-hidden border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} mb-8`}>
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex-shrink-0">
              <img
                src={company.logo}
                alt={`Логотип ${company.name}`}
                className={`w-24 h-24 object-contain rounded-lg p-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              />
            </div>
            <div className="flex-1">
              <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                {company.name}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${darkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'}`}>
                  {company.industry}
                </span>
                <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                  {company.founded} год основания
                </span>
              </div>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                {company.description}
              </p>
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
                  className={`inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md shadow-sm transition-colors ${darkMode ? 'border-gray-600 text-gray-200 bg-gray-700 hover:bg-gray-600' : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'}`}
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
          <div className={`rounded-xl shadow-md overflow-hidden border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} p-6`}>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              О компании
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Специализация
                </h3>
                <p className={`mt-1 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {company.industry}
                </p>
              </div>
              <div>
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Количество сотрудников
                </h3>
                <p className={`mt-1 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {company.employees || 'Не указано'}
                </p>
              </div>
            </div>
          </div>

          {/* Контакты */}
          <div className={`rounded-xl shadow-md overflow-hidden border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} p-6`}>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              Контакты
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Email
                </h3>
                <p className={`mt-1 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {company.email || 'Не указан'}
                </p>
              </div>
              <div>
                <h3 className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Телефон
                </h3>
                <p className={`mt-1 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {company.phone || 'Не указан'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Кнопка возврата */}
        <div className="text-center">
          <Link
            to="/companies"
            className={`inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md transition-colors ${darkMode ? 'text-blue-300 bg-blue-900 hover:bg-blue-800' : 'text-blue-700 bg-blue-100 hover:bg-blue-200'}`}
          >
            ← Назад к списку компаний
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfilePage;