import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 10000
});

// Request Interceptor
api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)

);

// Response Interceptor
api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response) {

            switch (error.response.status) {

                case 401:

                    localStorage.removeItem("token");
                    localStorage.removeItem("user");

                    window.location.href = "/login";

                    break;

                case 403:

                    alert("Access Denied");

                    break;

                case 404:

                    console.log("Resource Not Found");

                    break;

                case 500:

                    console.log("Server Error");

                    break;

                default:

                    console.log(error.response.data);

            }

        }

        return Promise.reject(error);

    }

);

export default api;