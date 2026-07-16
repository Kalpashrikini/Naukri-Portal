import "./MyApplications.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import applicationService from "../services/applicationService";
import Loader from "../components/Loader";

import {
    FaMapMarkerAlt,
    FaBuilding,
    FaMoneyBillWave,
    FaCalendarAlt
} from "react-icons/fa";

function MyApplications() {

    const userId = localStorage.getItem("userId");

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadApplications();

    }, []);

    const loadApplications = async () => {

        try {

            const data = await applicationService.getMyApplications(userId);

            setApplications(data);

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    if(loading){

        return <Loader/>;

    }

    return(

        <div className="applications-page">

            <div className="container">

                <div className="page-title">

                    <h1>My Applications</h1>

                    <p>

                        Total Applications : {applications.length}

                    </p>

                </div>

                {

                    applications.length===0 ?

                    (

                        <div className="empty">

                            <h2>No Applications Yet</h2>

                            <p>

                                Start applying for jobs.

                            </p>

                            <Link

                                to="/jobs"

                                className="browse-btn"

                            >

                                Browse Jobs

                            </Link>

                        </div>

                    )

                    :

                    (

                        <div className="application-grid">

                            {

                                applications.map(application=>(

                                    <div

                                        className="application-card"

                                        key={application.id}

                                    >

                                        <div className="card-header">

                                            <h2>

                                                {

                                                    application.job.title

                                                }

                                            </h2>

                                            <span className={`status ${application.status.toLowerCase()}`}>

                                                {

                                                    application.status

                                                }

                                            </span>

                                        </div>

                                        <div className="card-body">

                                            <p>

                                                <FaBuilding/>

                                                {

                                                    application.job.companyName

                                                }

                                            </p>

                                            <p>

                                                <FaMapMarkerAlt/>

                                                {

                                                    application.job.location

                                                }

                                            </p>

                                            <p>

                                                <FaMoneyBillWave/>

                                                {

                                                    application.job.salary

                                                }

                                            </p>

                                            <p>

                                                <FaCalendarAlt/>

                                                {

                                                    new Date(

                                                        application.appliedAt

                                                    ).toLocaleDateString()

                                                }

                                            </p>

                                        </div>

                                        <Link

                                            to={`/jobs/${application.job.id}`}

                                            className="view-btn"

                                        >

                                            View Job

                                        </Link>

                                    </div>

                                ))

                            }

                        </div>

                    )

                }

            </div>

        </div>

    );

}

export default MyApplications;