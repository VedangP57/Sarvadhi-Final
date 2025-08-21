"use client";
import {
	Box,
	Button,
	Container,
	Flex,
	Select,
	Stack,
	TextInput,
	Title,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/TaskContext.jsx";

const assigneeOptions = [
	{ value: "john", label: "John Doe" },
	{ value: "jane", label: "Jane Smith" },
	{ value: "michael", label: "Michael Johnson" },
];

const statusOptions = [
	{ value: "not started", label: "Not Started" },
	{ value: "in-progress", label: "In Progress" },
	{ value: "completed", label: "Completed" },
];

const priorityOptions = [
	{ value: "low", label: "Low" },
	{ value: "medium", label: "Medium" },
	{ value: "high", label: "High" },
];

export default function AddTaskForm() {
	const { onAddTask, refreshTasks } = useTasks();
	const navigate = useNavigate();

	const {
		register,
		control,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			taskName: "",
			assignee: "",
			status: "",
			priority: "",
			dueDate: null,
		},
	});

	const onSubmit = async (data) => {
		const newTask = {
			task: data.taskName,
			assignee: data.assignee,
			status: data.status,
			priority: data.priority,
			dueDate: data.dueDate,
		};

		await onAddTask(newTask);
		await refreshTasks();
		reset();
		navigate("/projects/detail");
	};

	return (
		<Box mt="50" ml="100">
			<Container size="sm">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Stack spacing="lg" maw={500} w="100%">
						<Title order={2} ta="center">
							Add New Task
						</Title>

						{/* Task Name */}
						<TextInput
							label="Task Name"
							{...register("taskName", { required: "Task name is required" })}
							error={errors.taskName?.message}
						/>

						{/* Assignee */}
						<Controller
							name="assignee"
							control={control}
							rules={{ required: "Assignee is required" }}
							render={({ field }) => (
								<Select
									label="Assignee"
									placeholder="Select assignee"
									data={assigneeOptions}
									{...field}
									error={errors.assignee?.message}
								/>
							)}
						/>

						{/* Status */}
						<Controller
							name="status"
							control={control}
							rules={{ required: "Status is required" }}
							render={({ field }) => (
								<Select
									label="Status"
									placeholder="Select status"
									data={statusOptions}
									{...field}
									error={errors.status?.message}
								/>
							)}
						/>

						{/* Priority */}
						<Controller
							name="priority"
							control={control}
							rules={{ required: "Priority is required" }}
							render={({ field }) => (
								<Select
									label="Priority"
									placeholder="Select priority"
									data={priorityOptions}
									{...field}
									error={errors.priority?.message}
								/>
							)}
						/>

						{/* Due Date */}
						<Controller
							name="dueDate"
							control={control}
							rules={{ required: "Due date is required" }}
							render={({ field }) => (
								<DateInput
									label="Due Date"
									placeholder="Pick a date"
									clearable
									{...field}
									error={errors.dueDate?.message}
								/>
							)}
						/>

						<Flex justify="flex-end" gap="sm" mt="md">
							<Link to="/projects/detail">
								<Button variant="default">Cancel</Button>
							</Link>
							<Button type="submit">Submit</Button>
						</Flex>
					</Stack>
				</form>
			</Container>
		</Box>
	);
}
