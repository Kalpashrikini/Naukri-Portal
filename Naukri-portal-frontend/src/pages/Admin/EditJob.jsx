import "./EditJob.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jobService from "../../services/jobService";

function EditJob() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState({
        title: "",
        companyName: "",
        location: "",
        salary: "",
        description: "",
        requirements: ""
    });

    useEffect(() => {
        loadJob();
    }, []);

    const loadJob = async () => {
        try {
            const data = await jobService.getJobById(id);
            setJob(data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setJob({ ...job, [e.target.name]: e.target.value });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await jobService.updateJob(id, job);

            alert("Job Updated Successfully");
            navigate("/admin/manage-jobs");

        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="editjob-container">

            <h2>Edit Job</h2>

            <form onSubmit={handleUpdate}>

                <input name="title" value={job.title || ""} onChange={handleChange} />
                <input name="companyName" value={job.companyName || ""} onChange={handleChange} />
                <input name="location" value={job.location || ""} onChange={handleChange} />
                <input name="salary" value={job.salary || ""} onChange={handleChange} />

                <textarea name="description" value={job.description || ""} onChange={handleChange} />
                <textarea name="requirements" value={job.requirements || ""} onChange={handleChange} />

                <button type="submit">Update</button>

            </form>

        </div>
    );
}

export default EditJob;