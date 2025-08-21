import { Container, Grid, Paper, Text, Title } from "@mantine/core";
import { useEmployees } from "../hooks/EmployeeContext.jsx";
import { useProjects } from "../hooks/ProjectContext.jsx";

export default function Dashboard() {
	const { employees } = useEmployees();
	const { projects } = useProjects();

	return (
		<Container size="lg" py="xl" mt="lg">
			<Grid gutter="lg" mb="xl">
				<Grid.Col span={6}>
					<Paper
						withBorder
						shadow="md"
						radius="lg"
						p="xl"
						style={{ minHeight: 120 }}
					>
						<Text size="sm" c="dimmed">
							Total Projects
						</Text>
						<Title order={3}>{projects.length}</Title>
					</Paper>
				</Grid.Col>

				<Grid.Col span={6}>
					<Paper
						withBorder
						shadow="md"
						radius="lg"
						p="xl"
						style={{ minHeight: 120 }}
					>
						<Text size="sm" c="dimmed">
							Total Employees
						</Text>
						<Title order={3}>{employees.length}</Title>
					</Paper>
				</Grid.Col>
			</Grid>
		</Container>
	);
}
