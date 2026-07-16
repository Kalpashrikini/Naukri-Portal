import "./ManageJobs.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import jobService from "../../services/jobService";

function ManageJobs() {

    const [jobs, setJobs] = useState([]);
    const navigate = useNavigate();

    const fetchJobs = async () => {
        try {
            const data = await jobService.getAllJobs();
            setJobs(data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const deleteJob = async (id) => {
        try {
            await jobService.deleteJob(id);
            fetchJobs();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="manage-container">

            <h2>Manage Jobs</h2>

            {jobs.map(job => (
                <div key={job.id} className="job-card">

                    <h3>{job.title}</h3>
                    <p>{job.companyName}</p>
                    <p>{job.location}</p>
                    <button
                        onClick={() => navigate(`/admin/applicants/${job.id}`)}
                    >
                        View Applicants
                    </button>

                    <button onClick={() => navigate(`/admin/edit-job/${job.id}`)}>
                        Edit
                    </button>

                    <button onClick={() => navigate(`/applicants/${job.id}`)}>
                        Applicants
                    </button>

                    <button onClick={() => deleteJob(job.id)}>
                        Delete
                    </button>
                </div>
            ))}

        </div>
    );
}

export default ManageJobs;