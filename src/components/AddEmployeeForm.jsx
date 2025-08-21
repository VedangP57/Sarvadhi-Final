import {
	Box,
	Button,
	Container,
	Flex,
	Stack,
	TextInput,
	Title,
} from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../hooks/EmployeeContext.jsx";

export default function AddEmployeeForm() {
	const { onAddEmployee, refreshEmployee } = useEmployees();
	const navigate = useNavigate();

	const { control, handleSubmit, reset } = useForm({
		defaultValues: {
			name: "",
			email: "",
			department: "",
			role: "",
		},
	});

	const onSubmit = async (data) => {
		const newEmployee = {
			name: data.name,
			email: data.email,
			department: data.department,
			role: data.role,
		};

		if (onAddEmployee) {
			await onAddEmployee(newEmployee);
			await refreshEmployee();
		}
		reset();
		navigate("/dashboard");
	};

	return (
		<Container size="xl" py="xl">
			<Box maw={500} mx="auto" mt="100">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Stack spacing="lg">
						<Title order={1}>Add New Employee</Title>

						<Controller
							name="name"
							control={control}
							render={({ field }) => (
								<TextInput
									label="Name"
									placeholder="Enter employee's full name"
									radius="md"
									{...field}
								/>
							)}
						/>

						<Controller
							name="email"
							control={control}
							render={({ field }) => (
								<TextInput
									label="Email"
									placeholder="Enter employee's email address"
									radius="md"
									{...field}
								/>
							)}
						/>

						<Controller
							name="department"
							control={control}
							render={({ field }) => (
								<TextInput
									label="Department"
									placeholder="Enter employee's department"
									radius="md"
									{...field}
								/>
							)}
						/>

						<Controller
							name="role"
							control={control}
							render={({ field }) => (
								<TextInput
									label="Role"
									placeholder="Enter employee's role"
									radius="md"
									{...field}
								/>
							)}
						/>

						<Flex justify="flex-end" gap="sm" mt="md">
							<Button variant="default" onClick={() => reset()} type="button">
								Cancel
							</Button>
							<Button type="submit">Add Employee</Button>
						</Flex>
					</Stack>
				</form>
			</Box>
		</Container>
	);
}
