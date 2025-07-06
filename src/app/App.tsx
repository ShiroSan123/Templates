import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthContext } from '../shared/context/AuthContext';
import MainLayout from '../shared/components/layout/MainLayout';
import DynamicPage from '../pages/DynamicPage';
import { pages } from '../data/pages';
import CompaniesListPage from '../features/companyManagement/CompaniesListPage';
import CompanyProfilePage from '../features/companyManagement/CompanyProfilePage';
import ProjectsPage from '../sections/Projects';
import ProjectsDetailedPage from '../sections/ProjectDetailsPage';
import ScrollToTop from '../shared/utils/scrollToTop';
import { AuthProvider } from '../shared/context/AuthContext';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Главная');

  /**
   * Рекурсивная генерация маршрутов
   */
  const renderRoutes = (pageList: typeof pages) =>
    pageList.map((page) => (
      <React.Fragment key={page.path}>
        <Route
          path={page.path}
          element={<DynamicPage components={page.components} tags={page.tags} />}
        />
        {page.subPages && renderRoutes(page.subPages)}
      </React.Fragment>
    ));

  return (
    <AuthProvider>
      <BrowserRouter>
				<ScrollToTop />
        <MainLayout activeSection={activeSection} setActiveSection={setActiveSection}>
          <Routes>
            {/* Список всех компаний */}
            <Route path="/companies" element={<CompaniesListPage />} />
            {/* Профиль компании */}
            <Route path="/companies/:companySlug" element={<CompanyProfilePage />} />
            {/* Проекты компании */}
            <Route path="/companies/:companySlug/projects" element={<ProjectsPage />} />
            {/* Детали проекта */}
            <Route
              path="/companies/:companySlug/projects/:projectId"
              element={<ProjectsDetailedPage />}
            />

            {/* Генерация остальных маршрутов из pages.ts */}
            {renderRoutes(pages)}
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
