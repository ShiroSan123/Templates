import React from 'react';
import { Link } from 'react-router-dom';
import { employers } from '../../data/companies';

const CompaniesListPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Компании</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employers.map((company) => (
          <div key={company.id} className="bg-white shadow rounded-lg p-4">
            <img src={company.logo} alt={company.name} className="w-20 mb-2" />
            <h2 className="text-xl font-bold">{company.name}</h2>
            <p className="text-gray-600 mb-2">{company.industry}</p>
            <Link
              to={`/companies/${company.slug}`}
              className="inline-block text-blue-600 hover:underline"
            >
              Подробнее
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompaniesListPage;
