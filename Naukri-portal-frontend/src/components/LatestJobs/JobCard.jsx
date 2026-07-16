import "./JobCard.css";

import { Link } from "react-router-dom";

import {
    FaMapMarkerAlt,
    FaBuilding,
    FaMoneyBillWave,
    FaCalendarAlt,
    FaArrowRight
} from "react-icons/fa";

function JobCard({ job }) {

    return (

        <div className="job-card">

            <div className="job-card-header">

                <div className="company-logo">

                    {job.company_name?.charAt(0)}

                </div>

                <div>

                    <h3>{job.title}</h3>

                    <span>{job.company_name}</span>

                </div>

            </div>

            <div className="job-meta">

                <div>

                    <FaMapMarkerAlt />

                    <span>{job.location}</span>

                </div>

                <div>

                    <FaMoneyBillWave />

                    <span>{job.salary}</span>

                </div>

                <div>

                    <FaCalendarAlt />

                    <span>

                        {job.createdAt
                            ? new Date(job.createdAt).toLocaleDateString()
                            : "Recently Posted"}

                    </span>

                </div>

            </div>

            <p className="job-description">

                {job.description?.length > 150
                    ? job.description.substring(0,150)+"..."
                    : job.description}

            </p>

            <div className="requirements">

                {

                    job.requirements?.split(",").slice(0,3).map((skill,index)=>(

                        <span key={index}>

                            {skill.trim()}

                        </span>

                    ))

                }

            </div>

            <div className="job-footer">

                <Link
                    to={`/jobs/${job.id}`}
                    className="details-btn"
                >

                    View Details

                    <FaArrowRight />

                </Link>

            </div>

        </div>

    );

}

export default JobCard;