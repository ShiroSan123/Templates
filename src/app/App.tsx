import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../shared/context/AuthContext';
import { TasksProvider } from '../shared/context/TasksContext';
import { SidebarMenuProvider } from '@/shared/context/SidebarMenuContext';
import MainLayout from '../shared/components/layout/MainLayout';
import DynamicPage from '../pages/DynamicPage';
import { pages } from '../data/pages';
import CompaniesListPage from '../features/companyManagement/CompaniesListPage';
import CompanyProfilePage from '../features/companyManagement/CompanyProfilePage';
import ProjectsPage from '../sections/Projects';
import ProjectsDetailedPage from '../sections/ProjectDetailsPage';
import ScrollToTop from '../shared/utils/scrollToTop';
import NotFoundPage from '../pages/404';
import { AppProvider } from './AppContext';
import { ThemeWrapper } from '@/components/ui/ThemeWrapper';
import { AIChatProvider } from '@/AI/hooks/UseAIChatContext';
import AISettingsPage from '@/AI/components/AISettingsPage';
import ChatPage from '@/AI/components/ChatPage';
import { BottomBar } from '@/components/BottomBar';
import { ThemeSpinnerOverlay } from '@/components/ThemeSpinnerOverlay';
import InspectPage from '@/pages/InspectPage/InspectPage';

const App: React.FC = () => {
  // Если MainLayout сам управляет состоянием сайдбара – можно убрать это состояние
  const [activeSection, setActiveSection] = useState<string>('Главная');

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
    <AppProvider>
      <AuthProvider>
        <TasksProvider>
          <SidebarMenuProvider> {/* <-- новый провайдер */}
            <BrowserRouter>
              <ScrollToTop />
              <ThemeWrapper>
                {/* MainLayout сам отрендерит Sidebar и пробросит нужные пропсы */}
                <MainLayout
                  activeSection={activeSection}
                  setActiveSection={setActiveSection}
                >
                  <Routes>
                    <Route path="/companies" element={<CompaniesListPage />} />
                    <Route path="/companies/:companySlug" element={<CompanyProfilePage />} />
                    <Route path="/companies/:companySlug/projects" element={<ProjectsPage />} />
                    <Route
                      path="/companies/:companySlug/projects/:projectId"
                      element={<ProjectsDetailedPage />}
                    />
                    <Route
                      path="/AIChatBot"
                      element={
                        <AIChatProvider>
                          <ChatPage />
                        </AIChatProvider>
                      }
                    />
                    <Route
                      path="/AIChatBot/AIsettings"
                      element={
                        <AIChatProvider>
                          <AISettingsPage />
                        </AIChatProvider>
                      }
                    />
                    {renderRoutes(pages)}
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </MainLayout>
								<BottomBar />
								<ThemeSpinnerOverlay />
              </ThemeWrapper>
            </BrowserRouter>
          </SidebarMenuProvider>
        </TasksProvider>
      </AuthProvider>
    </AppProvider>
  );
};

export default App;