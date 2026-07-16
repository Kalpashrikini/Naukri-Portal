import "./Hero.css";
import { useNavigate } from "react-router-dom";
import heroImage from "../assests/images/undraw_job-hunt_5umi.svg";

function Hero() {

    const navigate = useNavigate();

    return (

        <section className="hero">

            <div className="container hero-container">

                <div className="hero-left">

                    <span className="hero-badge">
                        🚀 India's Smart Job Portal
                    </span>

                    <h1>

                        Find Your

                        <span> Dream Job </span>

                        Today

                    </h1>

                    <p>

                        Search thousands of jobs from top companies.

                        Apply online, upload your resume, and

                        start your career journey with ease.

                    </p>

                    <div className="hero-buttons">

                        <button

                            className="btn btn-primary"

                            onClick={() => navigate("/jobs")}

                        >

                            Find Jobs

                        </button>

                        <button

                            className="btn btn-outline"

                            onClick={() => navigate("/register")}

                        >

                            Get Started

                        </button>

                    </div>

                    <div className="hero-stats">

                        <div>

                            <h2>10K+</h2>

                            <span>Jobs</span>

                        </div>

                        <div>

                            <h2>500+</h2>

                            <span>Companies</span>

                        </div>

                        <div>

                            <h2>15K+</h2>

                            <span>Candidates</span>

                        </div>

                    </div>

                </div>

                <div className="hero-right">

                    <img

                        src={heroImage}

                        alt="Job Search"

                    />

                </div>

            </div>

        </section>

    );

}

export default Hero;