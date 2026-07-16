import "./Register.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        fullName: "",
        email: "",
        password: "",
        role: "JOB_SEEKER"

    });

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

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
        setMessage("");

        try {

            const response = await authService.register(formData);

            setMessage(response);

            setTimeout(() => {

                navigate("/login");

            }, 2000);

        }

        catch (err) {

            console.log(err.response);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                (typeof err.response?.data === "string"
                    ? err.response.data
                    : "Registration Failed")
            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="register-page">

            <div className="register-card">

                <div className="register-header">

                    <h1>Create Account</h1>

                    <p>Join India's Smart Job Portal</p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <label>Full Name</label>

                        <input

                            type="text"

                            name="fullName"

                            value={formData.fullName}

                            onChange={handleChange}

                            required

                        />

                    </div>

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

                    <div className="input-group">

                        <label>Register As</label>

                        <select

                            name="role"

                            value={formData.role}

                            onChange={handleChange}

                        >

                            <option value="JOB_SEEKER">

                                Job Seeker

                            </option>

                            <option value="ADMIN">

                                Employer

                            </option>

                        </select>

                    </div>

                    {

                        error &&

                        <p className="error">

                            {error}

                        </p>

                    }

                    {

                        message &&

                        <p className="success">

                            {message}

                        </p>

                    }

                    <button

                        type="submit"

                        className="register-btn"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                "Creating Account..."

                                :

                                "Register"

                        }

                    </button>

                </form>

                <div className="login-link">

                    Already have an account?

                    <Link to="/login">

                        Login

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Register;