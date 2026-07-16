import "./LatestJobs.css";

import { useEffect, useState } from "react";

import jobService from "../../services/jobService";

import Loader from "../Loader";

import JobCard from "./JobCard";

function LatestJobs() {

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadJobs();

    }, []);

    const loadJobs = async () => {

        try{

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

    if(loading){

        return <Loader />;

    }

    return(

        <section className="latest-jobs">

            <div className="container">

                <div className="section-title">

                    <h2>

                        Latest Jobs

                    </h2>

                    <p>

                        Explore recently posted opportunities

                    </p>

                </div>

                <div className="jobs-grid">

                    {

                        jobs.slice(0,6).map(job=>(

                            <JobCard

                                key={job.id}

                                job={job}

                            />

                        ))

                    }

                </div>

            </div>

        </section>

    );

}

export default LatestJobs;