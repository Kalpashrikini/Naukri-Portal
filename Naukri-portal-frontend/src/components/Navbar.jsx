import "./Navbar.css";

import { Link, NavLink, useNavigate } from "react-router-dom";

import { useState } from "react";

import {
    FaBars,
    FaTimes,
    FaUserCircle
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";

function Navbar() {

    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);

    const {

        user,

        logout,

        isAuthenticated,

        isAdmin,

        isUser

    } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="navbar">

            <div className="container navbar-container">

                <Link
                    to="/"
                    className="logo"
                >

                    Naukri<span>Portal</span>

                </Link>

                <ul
                    className={
                        menuOpen
                            ? "nav-links active"
                            : "nav-links"
                    }
                >

                    <li>

                        <NavLink
                            to="/"
                            onClick={() => setMenuOpen(false)}
                        >

                            Home

                        </NavLink>

                    </li>

                    <li>

                        <NavLink
                            to="/jobs"
                            onClick={() => setMenuOpen(false)}
                        >

                            Jobs

                        </NavLink>

                    </li>

                    {

                        isAuthenticated &&
                        isUser &&

                        <>

                            <li>

                                <NavLink
                                    to="/profile"
                                    onClick={() => setMenuOpen(false)}
                                >

                                    Dashboard

                                </NavLink>

                            </li>

                            <li>

                                <NavLink
                                    to="/my-applications"
                                    onClick={() => setMenuOpen(false)}
                                >

                                    Applications

                                </NavLink>

                            </li>

                        </>

                    }

                    {

                        isAuthenticated &&
                        isAdmin &&

                        <>

                            <li>

                                <NavLink
                                    to="/admin/dashboard"
                                    onClick={() => setMenuOpen(false)}
                                >

                                    Admin

                                </NavLink>

                            </li>

                            <li>

                                <NavLink
                                    to="/admin/manage-jobs"
                                    onClick={() => setMenuOpen(false)}
                                >

                                    Manage Jobs

                                </NavLink>

                            </li>

                        </>

                    }

                </ul>

                <div className="navbar-right">

                    {

                        !isAuthenticated ?

                        <>

                            <button

                                className="login-btn"

                                onClick={() => navigate("/login")}

                            >

                                Login

                            </button>

                            <button

                                className="register-btn"

                                onClick={() => navigate("/register")}

                            >

                                Register

                            </button>

                        </>

                        :

                        <>

                            <div className="user-box">

                                <FaUserCircle />

                                <span>

                                    {user?.email}

                                </span>

                            </div>

                            <button

                                className="logout-btn"

                                onClick={handleLogout}

                            >

                                Logout

                            </button>

                        </>

                    }

                </div>

                <div

                    className="hamburger"

                    onClick={() =>

                        setMenuOpen(!menuOpen)

                    }

                >

                    {

                        menuOpen ?

                        <FaTimes/>

                        :

                        <FaBars/>

                    }

                </div>

            </div>

        </nav>

    );

}

export default Navbar;