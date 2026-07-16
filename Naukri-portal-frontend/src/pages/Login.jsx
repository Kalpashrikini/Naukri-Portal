import "./Login.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


import useAuth from "../hooks/useAuth";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        email: "",
        password: ""

    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const { login } = useAuth();

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        const result = await login(formData);

        setLoading(false);

        if (!result.success) {

            setError(result.message);

            return;

        }

        const user = JSON.parse(localStorage.getItem("user"));

        localStorage.setItem("userId", user.id);

        localStorage.setItem("role", user.role);

        window.location.href =
            user.role === "ADMIN"
                ? "/admin/dashboard"
                : "/profile";
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <div className="login-header">

                    <h1>Naukri Portal</h1>

                    <p>Welcome Back</p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <label>Email</label>

                        <input

                            type="email"

                            name="email"

                            value={formData.email}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="input-group">

                        <label>Password</label>

                        <input

                            type="password"

                            name="password"

                            value={formData.password}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    {

                        error &&

                        <p className="error">

                            {error}

                        </p>

                    }

                    <button

                        type="submit"

                        className="login-btn"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                "Logging In..."

                                :

                                "Login"

                        }

                    </button>

                </form>

                <div className="login-links">

                    <Link to="/forgot-password">

                        Forgot Password?

                    </Link>

                </div>

                <div className="register-link">

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Login;