import React from 'react';
import { Link } from 'react-router-dom';
import { employers } from '../../data/companies';

const CompaniesListPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Наши работодатели</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Компании, которые сотрудничают с нами и предлагают интересные проекты для разработчиков
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {employers.map((employer) => (
            <div key={employer.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
              <div className="p-6 sm:p-8">
                <div className="flex flex-col items-center">
                  <img
                    src={employer.logo}
                    alt={`Логотип ${employer.name}`}
                    className="w-24 h-24 object-contain border border-gray-200 rounded-lg p-2 mb-4"
                  />
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{employer.name}</h2>
                  <p className="text-gray-600 mb-4">{employer.industry}</p>
                  <Link
                    to={`/companies/${employer.slug}`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                  >
                    Подробнее о компании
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
