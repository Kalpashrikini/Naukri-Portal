import api from "./api";

const applicationService = {

    applyJob: async (userId, jobId) => {

        const response = await api.post(
            `/applications/apply?userId=${userId}&jobId=${jobId}`
        );

        return response.data;
    },

    getMyApplications: async (userId) => {

        const response = await api.get(
            `/applications/user/${userId}`
        );

        return response.data;
    },

    getApplicants: async (jobId) => {

        const response = await api.get(
            `/applications/job/${jobId}`
        );

        return response.data;
    },

    acceptApplication: async (applicationId) => {

        const response = await api.put(
            `/applications/accept/${applicationId}`
        );

        return response.data;
    },

    rejectApplication: async (applicationId) => {

        const response = await api.put(
            `/applications/reject/${applicationId}`
        );

        return response.data;
    }

};

export default applicationService;

