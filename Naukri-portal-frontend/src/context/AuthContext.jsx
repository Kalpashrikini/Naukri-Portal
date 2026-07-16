import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    // ===========================
    // STATES
    // ===========================

    const [user, setUser] = useState(null);

    const [token, setToken] = useState("");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // ===========================
    // LOAD USER FROM LOCAL STORAGE
    // ===========================

    useEffect(() => {

        const savedUser = localStorage.getItem("user");

        const savedToken = localStorage.getItem("token");

        if (savedUser && savedToken) {

            setUser(JSON.parse(savedUser));

            setToken(savedToken);

        }

        setLoading(false);

    }, []);

    // ===========================
    // LOGIN
    // ===========================

    const login = async (credentials) => {

        try {

            setLoading(true);

            setError("");

            const response = await authService.login(credentials);

            const loggedInUser = {

                id: response.id,

                email: response.email,

                role: response.role

            };

            localStorage.setItem(
                "token",
                response.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(loggedInUser)
            );

            setToken(response.token);

            setUser(loggedInUser);

            return {
                success: true,
                user: loggedInUser
            };
        }

        catch (err) {

            const message =
                err.response?.data ||
                "Invalid email or password.";

            setError(message);

            return {

                success: false,

                message

            };

        }

        finally {

            setLoading(false);

        }

    };

    // ===========================
    // REGISTER
    // ===========================

    const register = async (data) => {

        try {

            setLoading(true);

            setError("");

            const response =
                await authService.register(data);

            return {

                success: true,

                message: response

            };

        }

        catch (err) {

            const message =
                err.response?.data ||
                "Registration failed.";

            setError(message);

            return {

                success: false,

                message

            };

        }

        finally {

            setLoading(false);

        }

    };

    // ===========================
    // LOGOUT
    // ===========================

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setToken("");

        setUser(null);

    };

    // ===========================
    // ROLE CHECKS
    // ===========================

    const isAuthenticated = !!token;

    const isAdmin =
        user?.role === "ADMIN";

    const isUser =
        user?.role === "JOB_SEEKER";

    // ===========================
    // CONTEXT VALUE
    // ===========================

    const value = {

        user,

        token,

        loading,

        error,

        login,

        logout,

        register,

        isAuthenticated,

        isAdmin,

        isUser

    };

    return (

        <AuthContext.Provider value={value}>

            {children}

        </AuthContext.Provider>

    );

};

export const useAuthContext = () => {

    return useContext(AuthContext);

};