import "./Home.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import LatestJobs from "../components/LatestJobs/LatestJobs";
import FeaturedCompanies from "../components/FeaturedCompanies";

import jobService from "../services/jobService";

import {
    FaBriefcase,
    FaUsers,
    FaBuilding,
    FaArrowRight
} from "react-icons/fa";

function Home() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try {

            const data = await jobService.getAllJobs();

            setJobs(data);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    const latestJobs = jobs.slice(0,6);

    return(

        <>

            {/* HERO */}

            <Hero />

            {/* SEARCH */}

            <SearchBar />

            {/* STATS */}

            <section className="stats-section">

                <div className="container stats-grid">

                    <div className="stat-card">

                        <FaBriefcase/>

                        <h2>

                            {jobs.length}+

                        </h2>

                        <p>

                            Live Jobs

                        </p>

                    </div>

                    <div className="stat-card">

                        <FaUsers/>

                        <h2>

                            15K+

                        </h2>

                        <p>

                            Candidates

                        </p>

                    </div>

                    <div className="stat-card">

                        <FaBuilding/>

                        <h2>

                            500+

                        </h2>

                        <p>

                            Companies

                        </p>

                    </div>

                </div>

            </section>

            {/* FEATURED COMPANIES */}

            <FeaturedCompanies/>

            {/* LATEST JOBS */}

            <section className="latest-home">

                <div className="container">

                    <div className="section-title">

                        <h2>

                            Latest Jobs

                        </h2>

                        <p>

                            Find your dream career.

                        </p>

                    </div>

                    <LatestJobs

                        jobs={latestJobs}

                        loading={loading}

                    />

                    <div className="view-all">

                        <button

                            onClick={()=>navigate("/jobs")}

                        >

                            View All Jobs

                            <FaArrowRight/>

                        </button>

                    </div>

                </div>

            </section>

            {/* CTA */}

            <section className="home-cta">

                <div className="container">

                    <h2>

                        Ready to Build Your Career?

                    </h2>

                    <p>

                        Discover thousands of opportunities from top companies.

                    </p>

                    <button

                        onClick={()=>navigate("/register")}

                    >

                        Create Free Account

                    </button>

                </div>

            </section>

        </>

    );

}

export default Home;