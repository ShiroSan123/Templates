import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../shared/context/AuthContext';
import MainLayout from '../shared/components/layout/MainLayout';
import DynamicPage from '../pages/DynamicPage';
import { pages } from '../data/pages';
import CompaniesListPage from '../features/companyManagement/CompaniesListPage';
import CompanyProfilePage from '../features/companyManagement/CompanyProfilePage';
import ProjectsPage from '../sections/Projects';
import ProjectsDetailedPage from '../sections/ProjectDetailsPage';
import ScrollToTop from '../shared/utils/scrollToTop';
import { usePageTracking } from '../shared/hooks/usePageTracking';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Главная');

  usePageTracking(); // ✅ GA4 tracking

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
            <Route path="/companies" element={<CompaniesListPage />} />
            <Route path="/companies/:companySlug" element={<CompanyProfilePage />} />
            <Route path="/companies/:companySlug/projects" element={<ProjectsPage />} />
            <Route
              path="/companies/:companySlug/projects/:projectId"
              element={<ProjectsDetailedPage />}
            />
            {renderRoutes(pages)}
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
