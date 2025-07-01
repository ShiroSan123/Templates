import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import DynamicPage from './components/pages/DynamicPage';
import ProjectDetailsPage from './components/sections/ProjectDetailsPage';
import { pages } from './data/pages';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Главная');

  // рекурсивная генерация всех маршрутов
  const renderRoutes = (pageList: typeof pages) =>
    pageList.map((page) => (
      <React.Fragment key={page.path}>
        <Route
          path={page.path}
          element={
            /* если путь содержит :id → это детальная страница проекта */
            page.path.includes(':id')
              ? <ProjectDetailsPage tags={page.tags} />
              : <DynamicPage components={page.components} tags={page.tags} />
          }
        />
        {page.subPages && renderRoutes(page.subPages)}
      </React.Fragment>
    ));

  return (
    <AuthProvider>
      <BrowserRouter>
        <MainLayout
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        >
          <Routes>{renderRoutes(pages)}</Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
