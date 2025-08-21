"use client";
import {
	Box,
	Button,
	Container,
	Flex,
	Stack,
	Textarea,
	TextInput,
	Title,
} from "@mantine/core";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useProjects } from "../hooks/ProjectContext.jsx";

export default function CreateProjectForm() {
	const { onAddProject, refreshProjects } = useProjects();
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			projectName: "",
			description: "",
			task: "",
		},
	});

	const onSubmit = async (data) => {
		const newProject = {
			projectName: data.projectName,
			description: data.description,
			task: data.task, // ✅ Corrected to task
		};

		await onAddProject(newProject);
		await refreshProjects();
		reset();
		navigate("/projects");
	};

	return (
		<Container size="xl" py="xl">
			<Box maw={500} mx="auto" mt="100">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Stack spacing="lg">
						<Title order={2}>Create Project</Title>

						{/* Project Name */}
						<TextInput
							label="Project Name"
							placeholder="Enter Project Name"
							radius="md"
							{...register("projectName", {
								required: "Project name is required",
							})}
							error={errors.projectName?.message}
						/>

						{/* Description */}
						<Textarea
							label="Description"
							placeholder="Enter project details..."
							minRows={4}
							autosize
							{...register("description", {
								required: "Description is required",
							})}
							error={errors.description?.message}
						/>

						{/* Task */}
						<TextInput
							label="Task"
							placeholder="Enter Task"
							radius="md"
							{...register("task", {
								required: "Task is required",
							})}
							error={errors.task?.message}
						/>

						{/* Buttons */}
						<Flex justify="flex-end" gap="sm" mt="md">
							<Link to="/projects">
								<Button variant="default">Cancel</Button>
							</Link>
							<Button type="submit">Create Project</Button>
						</Flex>
					</Stack>
				</form>
			</Box>
		</Container>
	);
}
