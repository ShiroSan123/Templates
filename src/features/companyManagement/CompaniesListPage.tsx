import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Employer, employers as initialEmployers } from '../../data/companies';

const CompaniesListPage: React.FC = () => {
  const [employers, setEmployers] = useState<Employer[]>(initialEmployers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState<Omit<Employer, 'id' | 'slug' | 'projects'> & { id?: number, slug?: string }>({
    name: '',
    industry: '',
    description: '',
    website: '',
    employees: '',
    founded: '',
    logo: '',
    email: '',
    phone: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewCompany(prev => ({ ...prev, [name]: value }));
  };

  const generateSlug = (name: string): string => {
    return name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCompany.name || !newCompany.industry || !newCompany.description) {
      alert('Пожалуйста, заполните обязательные поля (Название, Отрасль, Описание)');
      return;
    }

    const companyToAdd: Employer = {
      ...newCompany,
      id: employers.length > 0 ? Math.max(...employers.map(c => c.id)) + 1 : 1,
      slug: generateSlug(newCompany.name),
      projects: [] // Добавляем пустой массив проектов
    };

    setEmployers([...employers, companyToAdd]);
    setIsModalOpen(false);
    setNewCompany({
      name: '',
      industry: '',
      description: '',
      website: '',
      employees: '',
      founded: '',
      logo: '',
      email: '',
      phone: '',
    });
  };

  return (
    <div className="min-h-screen py-12 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Наши работодатели</h1>
          <p className="text-xl text-gray-600 mx-auto max-w-2xl">
            Компании-партнеры, предлагающие лучшие проекты для разработчиков
          </p>
        </div>

        <div className="space-y-10">
          <div className="flex justify-center">
            <button
              type="button"
              className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 w-full max-w-3xl flex flex-col items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <div className="w-24 h-24 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-xl mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Добавить компанию</h2>
              <p className="text-gray-600 text-lg">Нажмите, чтобы добавить новую компанию в список</p>
            </button>
          </div>

          {employers.map((employer) => (
            <div key={employer.id} className="bg-white rounded-2xl shadow-lg border border-gray-200">
              <div className="p-8">
                <div className="flex flex-col sm:flex-row gap-8">
                  <div>
                    <img
                      src={employer.logo || '/images/default-company-logo.png'} // Добавлено значение по умолчанию
                      alt={`Логотип ${employer.name}`}
                      className="w-24 h-24 object-contain border border-gray-200 rounded-xl p-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/default-company-logo.png';
                      }}
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-800">{employer.name}</h2>
                        <p className="text-lg text-gray-500">{employer.industry}</p>
                      </div>
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {employer.industry}
                      </span>
                    </div>

                    <p className="text-gray-600 text-lg mb-6">{employer.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-base mb-6">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>{employer.employees || 'Не указано'}</span>
                      </div>

                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>{employer.founded || 'Не указано'}</span>
                      </div>

                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        {employer.website ? (
                          <a 
                            href={employer.website.startsWith('http') ? employer.website : `https://${employer.website}`}
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:underline text-lg"
                          >
                            Сайт компании
                          </a>
                        ) : (
                          <span className="text-gray-500">Не указано</span>
                        )}
                      </div>

                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>{employer.email || 'Не указано'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <div className="text-lg">
                    <span className="font-medium">Проектов: </span>
                    <span>{employer.projects.length}</span>
                  </div>
                  <Link
                    to={`/companies/${employer.slug}`}
                    className="inline-flex items-center px-6 py-3 text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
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

      {isModalOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Добавить новую компанию</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Название компании *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={newCompany.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                      Отрасль *
                    </label>
                    <input
                      type="text"
                      id="industry"
                      name="industry"
                      value={newCompany.industry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1">
                      Веб-сайт
                    </label>
                    <input
                      type="url"
                      id="website"
                      name="website"
                      value={newCompany.website}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="employees" className="block text-sm font-medium text-gray-700 mb-1">
                      Количество сотрудников
                    </label>
                    <input
                      type="text"
                      id="employees"
                      name="employees"
                      value={newCompany.employees}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="100+ сотрудников"
                    />
                  </div>

                  <div>
                    <label htmlFor="founded" className="block text-sm font-medium text-gray-700 mb-1">
                      Год основания
                    </label>
                    <input
                      type="text"
                      id="founded"
                      name="founded"
                      value={newCompany.founded}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="2005 год"
                    />
                  </div>

                  <div>
                    <label htmlFor="logo" className="block text-sm font-medium text-gray-700 mb-1">
                      Ссылка на логотип
                    </label>
                    <input
                      type="url"
                      id="logo"
                      name="logo"
                      value={newCompany.logo}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/logo.png"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={newCompany.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="contact@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={newCompany.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                      placeholder="+7 (XXX) XXX-XXXX"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                    Описание компании *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={newCompany.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    required
                    placeholder="Подробное описание деятельности компании..."
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Добавить компанию
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompaniesListPage;