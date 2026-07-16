import api from "./api";

const authService = {

    register: async (userData) => {

        const response = await api.post(
            "/auth/register",
            userData
        );

        return response.data;

    },

    login: async (credentials) => {

        const response = await api.post(
            "/auth/login",
            credentials
        );

        return response.data;

    },

    getCurrentUser: () => {

        return JSON.parse(
            localStorage.getItem("user")
        );

    },

    logout: () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

    }

};

export default authService;