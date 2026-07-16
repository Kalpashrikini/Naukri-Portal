import "./JobDetails.css";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    FaBuilding,
    FaMapMarkerAlt,
    FaMoneyBillWave,
    FaCalendarAlt
} from "react-icons/fa";

import jobService from "../services/jobService";
import applicationService from "../services/applicationService";
import Loader from "../components/Loader";

function JobDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const role = localStorage.getItem("role");

    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);

    const [applying, setApplying] = useState(false);

    useEffect(() => {

        loadJob();

    }, []);

    const loadJob = async () => {

        try {

            const data = await jobService.getJobById(id);

            setJob(data);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    const applyJob = async () => {

        if(role==="ADMIN"){

            alert("Admins cannot apply for jobs.");

            return;

        }

        setApplying(true);

        try{

            await applicationService.applyJob(userId,id);

            alert("Application submitted successfully.");

            navigate("/my-applications");

        }

        catch(error){

            alert(

                error.response?.data ||

                "Unable to apply."

            );

        }

        finally{

            setApplying(false);

        }

    };

    if(loading){

        return <Loader/>;

    }

    return(

        <div className="job-details-page">

            <div className="job-details-card">

                <div className="job-top">

                    <div className="company-logo">

                        {job.company_name?.charAt(0) || "J"}

                    </div>

                    <div>

                        <h1>{job.title}</h1>

                        <h3>{job.company_name || "Unknown Company"}</h3>

                    </div>

                </div>

                <div className="job-info">

                    <div>

                        <FaMapMarkerAlt/>

                        {job.location || "Location not specified"}

                    </div>

                    <div>

                        <FaMoneyBillWave/>

                        {job.salary || "Negotiable"}

                    </div>

                    <div>

                        <FaCalendarAlt/>

                        {

                            new Date(

                                job.createdAt

                            ).toLocaleDateString()

                        }

                    </div>

                </div>

                <div className="section">

                    <h2>Description</h2>

                    <p>

                        {job.description || "No description available"}

                    </p>

                </div>

                <div className="section">

                    <h2>Requirements</h2>

                    <p>

                        {job.requirements || "No requirements listed"}

                    </p>

                </div>

                {

                    role!=="ADMIN" &&

                    <button

                        className="apply-btn"

                        onClick={applyJob}

                        disabled={applying}

                    >

                        {

                            applying

                            ?

                            "Applying..."

                            :

                            "Apply Now"

                        }

                    </button>

                }

            </div>

        </div>

    );

}

export default JobDetails;