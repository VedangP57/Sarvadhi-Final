import { Button, Container, Flex, Group } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext.jsx";
import { ROLE_BASED_MENU } from "../hooks/menuConfig.js";

export default function Navbar() {
	const { user, isAuthenticated, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/");
	};

	const menuItems =
		isAuthenticated && user?.role ? ROLE_BASED_MENU[user.role] || [] : [];

	return (
		<div style={{ borderBottom: "1px solid #eaeaea", background: "white" }}>
			<Container size="xl">
				<Flex justify="space-between" align="center" py="sm">
					{/* Left: Logo (Always Visible) */}
					<Group>
						<img src="/36.svg" alt="Sarvadhi" style={{ height: 40 }} />
						<img src="/47.svg" alt="Sarvadhi" style={{ height: 40 }} />
					</Group>

					{/* Right: Menu + Buttons (Visible only when authenticated) */}
					{isAuthenticated ? (
						<Group spacing="xl" ml="xl">
							{/* Navigation Menu */}
							<Group spacing={40} mr="lg">
								{menuItems.map((item) => (
									<NavLink
										key={item.label}
										to={item.path}
										className={({ isActive }) =>
											`nav-link ${isActive ? "active" : ""}`
										}
										style={{
											fontWeight: 500,
											position: "relative",
											paddingBottom: "4px",
											textDecoration: "none",
											color: "inherit",
										}}
									>
										{item.label}
									</NavLink>
								))}
							</Group>

							{/* Buttons */}
							<Group spacing="md">
								<Button variant="light" radius="md" onClick={handleLogout}>
									Logout
								</Button>
								<Link to="/">
									<Button variant="light" radius="md" onClick={handleLogout}>
										<IconArrowLeft size={18} />
									</Button>
								</Link>
							</Group>
						</Group>
					) : null}
				</Flex>
			</Container>

			<style>
				{`
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: 2px;
            background-color: #228be6;
            transition: width 0.3s ease;
          }

          .nav-link.active::after {
            width: 100%;
          }
        `}
			</style>
		</div>
	);
}
