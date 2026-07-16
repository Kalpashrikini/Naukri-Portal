import api from "./api";

const jobService = {

    // Get all jobs
    getAllJobs: async () => {
        const response = await api.get("/jobs");
        return response.data;
    },

    // Get job by id
    getJobById: async (id) => {
        const response = await api.get(`/jobs/${id}`);
        return response.data;
    },

    // Search by title
    searchByTitle: async (title) => {
        const response = await api.get("/jobs/search/title", {
            params: { title }
        });
        return response.data;
    },

    // Search by location
    searchByLocation: async (location) => {
        const response = await api.get("/jobs/search/location", {
            params: { location }
        });
        return response.data;
    },

    // Search by company
    searchByCompany: async (company) => {
        const response = await api.get("/jobs/search/company", {
            params: { company }
        });
        return response.data;
    },

    // Admin - Create Job
    createJob: async (adminId, jobData) => {
        const response = await api.post(`/jobs/${adminId}`, jobData);
        return response.data;
    },

    // Admin - Update Job
    updateJob: async (jobId, jobData) => {
        const response = await api.put(`/jobs/${jobId}`, jobData);
        return response.data;
    },

    // Admin - Delete Job
    deleteJob: async (jobId) => {
        const response = await api.delete(`/jobs/${jobId}`);
        return response.data;
    }

};

export default jobService;