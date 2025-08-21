import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import { AppProviders } from "./hooks/Providers.jsx";
import AddNewEmployee from "./pages/Admin/AddNewEmployee.jsx";
import AddProject from "./pages/Admin/AddProject.jsx";
import AddTask from "./pages/Admin/AddTask.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import LoginPage from "./pages/Admin/LoginPage.jsx";
import PageNotFound from "./pages/Admin/PageNotFound.jsx";
import ProjectDetailPage from "./pages/Admin/ProjectDetailPage.jsx";
import ProjectListingPage from "./pages/Admin/ProjectListingPage.jsx";
import { theme } from "./theme";
export default function App() {
	return (
		<MantineProvider theme={theme}>
			<AppProviders>
				<Router>
					<NavBar />
					<Routes>
						<Route path="/" element={<LoginPage />} />
						<Route path="dashboard" element={<Dashboard />} />
						<Route path="projects" element={<ProjectListingPage />} />
						<Route path="projects/detail" element={<ProjectDetailPage />} />
						<Route path="task" element={<AddTask />} />
						<Route path="projects/add" element={<AddProject />} />
						<Route path="employee" element={<AddNewEmployee />} />
						<Route path="*" element={<PageNotFound />} />
					</Routes>
				</Router>
			</AppProviders>
		</MantineProvider>
	);
}
