import "@mantine/core/styles.css";
import DashboardStats from "../../components/DashboardStats.jsx";
import EmployeeTable from "../../components/EmployeeTable.jsx";
import ProjectTable from "../../components/ProjectTable.jsx";
export default function Dashboard() {
	return (
		<>
			<DashboardStats />
			<EmployeeTable />
			<ProjectTable />
		</>
	);
}
