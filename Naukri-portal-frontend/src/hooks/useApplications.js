import { useState } from "react";
import applicationService from "../services/applicationService";

const useApplications = () => {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const userId = localStorage.getItem("userId");

    // APPLY JOB (FIXED)
    const applyForJob = async (jobId) => {
        try {

            const application = {
                userId,
                jobId
            };

            await applicationService.applyJob(application);

        } catch (err) {
            setError(err.message);
        }
    };

    const getMyApplications = async () => {
        try {
            setLoading(true);

            const data = await applicationService.getApplicationsByUser(userId);

            setApplications(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const getApplicantsByJob = async (jobId) => {
        try {
            return await applicationService.getApplicants(jobId);
        } catch (err) {
            setError(err.message);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await applicationService.updateStatus(id, status);
        } catch (err) {
            setError(err.message);
        }
    };

    return {
        applications,
        loading,
        error,
        applyForJob,
        getMyApplications,
        getApplicantsByJob,
        updateStatus
    };
};

export default useApplications;