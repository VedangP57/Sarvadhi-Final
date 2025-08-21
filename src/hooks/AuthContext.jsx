import { createContext, useContext, useEffect, useReducer } from "react";

const AuthContext = createContext();

const FAKE_ADMIN = {
	name: "Jack",
	email: "jack@example.com",
	password: "qwerty",
	role: "admin",
};

const FAKE_EMPLOYEE = {
	name: "Jay",
	email: "jay@gmail.com",
	password: "12345",
	role: "employee",
};

const initialState = { user: null, isAuthenticated: false };

function reducer(state, action) {
	switch (action.type) {
		case "login":
			return { ...state, user: action.payload, isAuthenticated: true };
		case "logout":
			return { ...state, user: null, isAuthenticated: false };
		case "restore":
			return {
				...state,
				user: action.payload,
				isAuthenticated: !!action.payload,
			};
		default:
			throw new Error("Unknown action type!");
	}
}

function AuthProvider({ children }) {
	const [state, dispatch] = useReducer(reducer, initialState);

	useEffect(() => {
		const savedUser = localStorage.getItem("user");
		if (savedUser) {
			dispatch({ type: "restore", payload: JSON.parse(savedUser) });
		}
	}, []);

	function login(email, password) {
		let user = null;
		if (email === FAKE_ADMIN.email && password === FAKE_ADMIN.password) {
			user = FAKE_ADMIN;
		} else if (
			email === FAKE_EMPLOYEE.email &&
			password === FAKE_EMPLOYEE.password
		) {
			user = FAKE_EMPLOYEE;
		}

	 if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    dispatch({ type: "login", payload: user });
    return { success: true, user };
  } else {
    return { success: false, message: "Invalid email or password" };
  }
	}

	function logout() {
		localStorage.removeItem("user");
		dispatch({ type: "logout" });
	}

	return (
		<AuthContext.Provider value={{ ...state, login, logout }}>
			{children}
		</AuthContext.Provider>
	);
}

function useAuth() {
	const context = useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used inside AuthProvider");
	return context;
}

export { AuthProvider, useAuth };
