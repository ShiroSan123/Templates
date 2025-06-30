import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import DynamicPage from './components/pages/DynamicPage';
import { pages } from './data/pages';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Главная');

  // Рекурсивно собираем все маршруты, включая подстраницы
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
        <MainLayout activeSection={activeSection} setActiveSection={setActiveSection}>
          <Routes>{renderRoutes(pages)}</Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;