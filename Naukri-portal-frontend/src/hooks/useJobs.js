import { useState } from "react";
import jobService from "../services/jobService";

const useJobs = () => {

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getAllJobs = async () => {
        try {
            setLoading(true);
            const data = await jobService.getAllJobs();
            setJobs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const getJobById = async (id) => {
        try {
            return await jobService.getJobById(id);
        } catch (err) {
            setError(err.message);
        }
    };

    const searchJobs = async (type, value) => {
        try {
            setLoading(true);

            let data = [];

            if (type === "title") {
                data = await jobService.searchByTitle(value);
            }

            if (type === "location") {
                data = await jobService.searchByLocation(value);
            }

            if (type === "company") {
                data = await jobService.searchByCompany(value);
            }

            setJobs(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return {
        jobs,
        loading,
        error,
        getAllJobs,
        getJobById,
        searchJobs
    };
};

export default useJobs;