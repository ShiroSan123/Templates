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
              <p className="text-gray-600 mb-4">{company.description}</p>
              <Link
                to={`/companies/${company.slug}/projects`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Посмотреть проекты компании
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfilePage;
