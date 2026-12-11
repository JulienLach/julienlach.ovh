import { Route, Routes } from 'react-router-dom';
import NotFoundPage from './pages/NotFoundPage';
import ProjectsPage from './pages/ProjectsPage';

// Le routeur est fourni par le point d'entrée : BrowserRouter dans le navigateur (main.tsx),
// StaticRouter au prérendu (entry-server.tsx).
export default function App() {
	return (
		<Routes>
			<Route path="/" element={<ProjectsPage />} />
			<Route path="*" element={<NotFoundPage />} />
		</Routes>
	);
}
