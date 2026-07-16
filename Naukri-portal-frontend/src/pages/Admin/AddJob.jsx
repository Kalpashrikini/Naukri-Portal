import "./AddJob.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import jobService from "../../services/jobService";

function AddJob() {

    const navigate = useNavigate();

    const [job, setJob] = useState({
        title: "",
        companyName: "",
        location: "",
        salary: "",
        description: "",
        requirements: ""
    });

    const handleChange = (e) => {
        setJob({ ...job, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const adminId = localStorage.getItem("userId");

        try {
            await jobService.createJob(adminId, job);

            alert("Job Added Successfully");
            navigate("/admin/manage-jobs");

        } catch (err) {
            alert("Error creating job");
            console.log(err);
        }
    };

    return (
        <div className="addjob-container">

            <h2>Add Job</h2>

            <form onSubmit={handleSubmit} className="addjob-form">

                <input name="title" placeholder="Title" onChange={handleChange} required />
                <input name="companyName" placeholder="Company" onChange={handleChange} required />
                <input name="location" placeholder="Location" onChange={handleChange} required />
                <input name="salary" placeholder="Salary" onChange={handleChange} required />

                <textarea name="description" placeholder="Description" onChange={handleChange} required />
                <textarea name="requirements" placeholder="Requirements" onChange={handleChange} required />

                <button type="submit">Add Job</button>

            </form>

        </div>
    );
}

export default AddJob;