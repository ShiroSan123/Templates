import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import DynamicPage from './components/pages/DynamicPage';
import { pages } from './data/pages';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Home');

  return (
    <BrowserRouter>
      <MainLayout activeSection={activeSection} setActiveSection={setActiveSection}>
        <Routes>
          {pages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<DynamicPage components={page.components} />}
            />
          ))}
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;