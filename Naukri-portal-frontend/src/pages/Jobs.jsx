import "./Jobs.css";

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import jobService from "../services/jobService";

import Loader from "../components/Loader";
import Sidebar from "../components/Sidebar";
import JobCard from "../components/LatestJobs/JobCard";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    const [filteredJobs, setFilteredJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    const [searchParams] = useSearchParams();

    const title = searchParams.get("title") || "";

    const location = searchParams.get("location") || "";

    const [filters, setFilters] = useState({
        title: "",
        location: "",
        company: ""
    });

    useEffect(() => {

        loadJobs();

    }, []);

    useEffect(() => {

        filterJobs();

    }, [jobs, title, location, filters]);

    const loadJobs = async () => {

        try {

            const data = await jobService.getAllJobs();

            setJobs(data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const handleFilter = (newFilters) => {

        setFilters(newFilters);

    };

    const filterJobs = () => {

        let data = [...jobs];

        const searchTitle = filters.title || title;
        const searchLocation = filters.location || location;
        const searchCompany = filters.company;


        if (searchTitle) {

            data = data.filter(job =>
                job.title?.toLowerCase().includes(searchTitle.toLowerCase())
            );

        }

        if (searchLocation) {

            data = data.filter(job =>
                job.location?.toLowerCase().includes(searchLocation.toLowerCase())
            );

        }

        if (searchCompany) {

            data = data.filter(job => {

                // Supports both companyName and company.companyName

                const company =
                    job.company_name ||
                    job.company?.company_name ||
                    "";

                return company
                    .toLowerCase()
                    .includes(searchCompany.toLowerCase());

            });

        }

        setFilteredJobs(data);

    };

    if (loading) {

        return <Loader />;

    }

    return (

        <div className="jobs-page">

            <div className="container jobs-container">

                <Sidebar onFilter={handleFilter} />

                <div className="jobs-content">

                    <div className="jobs-header">

                        <h2>

                            Available Jobs

                        </h2>

                        <p>

                            {filteredJobs.length} Jobs Found

                        </p>

                    </div>

                    {

                        filteredJobs.length === 0 ?

                            (

                                <div className="no-jobs">

                                    No jobs found.

                                </div>

                            )

                            :

                            (

                                <div className="jobs-grid">

                                    {

                                        filteredJobs.map(job => (

                                            <JobCard

                                                key={job.id}

                                                job={job}

                                            />

                                        ))

                                    }

                                </div>

                            )

                    }

                </div>

            </div>

        </div>

    );

}

export default Jobs;