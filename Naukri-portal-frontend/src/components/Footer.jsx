import "./Footer.css";

import {

    FaFacebookF,

    FaLinkedinIn,

    FaInstagram,

    FaGithub

} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {

    return (

        <footer className="footer">

            <div className="container footer-container">

                <div className="footer-col">

                    <h2>

                        Job<span>Portal</span>

                    </h2>

                    <p>

                        Your gateway to thousands of career opportunities.

                        Search jobs, apply online and build your future.

                    </p>

                </div>

                <div className="footer-col">

                    <h3>

                        Quick Links

                    </h3>

                    <Link to="/">Home</Link>

                    <Link to="/jobs">Jobs</Link>

                    <Link to="/login">Login</Link>

                    <Link to="/register">Register</Link>

                </div>

                <div className="footer-col">

                    <h3>

                        Job Seekers

                    </h3>

                    <Link to="/dashboard">

                        Dashboard

                    </Link>

                    <Link to="/profile">

                        Profile

                    </Link>

                    <Link to="/upload-resume">

                        Upload Resume

                    </Link>

                    <Link to="/my-applications">

                        Applications

                    </Link>

                </div>

                <div className="footer-col">

                    <h3>

                        Follow Us

                    </h3>

                    <div className="social-icons">

                        <a href="#">

                            <FaFacebookF/>

                        </a>

                        <a href="#">

                            <FaLinkedinIn/>

                        </a>

                        <a href="#">

                            <FaInstagram/>

                        </a>

                        <a href="#">

                            <FaGithub/>

                        </a>

                    </div>

                </div>

            </div>

            <div className="copyright">

                © 2026 JobPortal. All Rights Reserved.

            </div>

        </footer>

    );

}

export default Footer;