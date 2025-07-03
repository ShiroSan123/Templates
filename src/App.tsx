import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import DynamicPage from './components/pages/DynamicPage';
import { pages } from './data/pages';
import CompanyProfilePage from './components/sections/CompanyProfilePage';
import ProjectsPage from './components/sections/ProjectsPage';
import ProjectDetailPage from './components/sections/ProjectDetailsPage';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Главная');

  const renderRoutes = (pageList: typeof pages) =>
    pageList.map((page) => (
      <Route
        key={page.path}
        path={page.path}
        element={<DynamicPage components={page.components} tags={page.tags} />}
      >
        {page.subPages && renderRoutes(page.subPages)}
      </Route>
    ));

  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout activeSection={activeSection} setActiveSection={setActiveSection}>
          <Routes>
            {renderRoutes(pages)}
            <Route path="/companies/:companySlug" element={<CompanyProfilePage />} />
            <Route path="/companies/:companySlug/projects" element={<ProjectsPage />} />
            <Route path="/companies/:companySlug/projects/:projectId" element={<ProjectDetailPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
