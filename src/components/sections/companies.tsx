import React from 'react';
import { Link } from 'react-router-dom';
import { employers } from '../../data/companies';
import { getStatusColor } from '../../utils/getStatusColor';

const Companies: React.FC = () => (
  <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Наши работодатели</h1>
      {employers.map(employer => (
        <div key={employer.id} className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center mb-4">
            <img src={employer.logo} alt={employer.name} className="w-16 h-16 object-contain mr-4" />
            <div>
              <h2 className="text-xl font-bold">{employer.name}</h2>
              <p className="text-gray-600">{employer.description}</p>
            </div>
          </div>
          <Link to={`/companies/${employer.name}/projects`} className="text-blue-600 hover:underline">
            Смотреть проекты
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default Companies;
