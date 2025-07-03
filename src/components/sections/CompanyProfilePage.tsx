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
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow rounded-lg p-6">
        <img src={company.logo} alt={company.name} className="w-24 mb-4" />
        <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
        <p className="mb-4">{company.description}</p>
        <Link
          to={`/companies/${company.slug}/projects`}
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Посмотреть проекты компании
        </Link>
      </div>
    </div>
  );
};

export default CompanyProfilePage;
