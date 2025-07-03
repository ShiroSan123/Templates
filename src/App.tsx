import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './components/layout/MainLayout';
import DynamicPage from './components/pages/DynamicPage';
import ProjectDetailsPage from './components/sections/ProjectDetailsPage';
import { pages } from './data/pages';
import Profile from './components/sections/Profile';

const App: React.FC = () => {
	const [activeSection, setActiveSection] = useState<string>('Главная');

	// рекурсивная генерация всех маршрутов
	const renderRoutes = (pageList: typeof pages) =>
	pageList.map((page) => (
		<React.Fragment key={page.path}>
			<Route
				path={page.path}
				element={
					page.components.includes(Profile)
						? <Profile />
						: page.path.includes(':id')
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
					<Routes>
						<Route path="/team/:id" element={<Profile />} />
						{renderRoutes(pages)}
					</Routes>
				</MainLayout>
			</BrowserRouter>
		</AuthProvider>
	);
};

export default App;
