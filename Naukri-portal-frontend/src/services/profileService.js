import api from "./api";

const profileService = {

    getProfile: async (id) => {

        const response = await api.get(

            `/profile/${id}`

        );

        return response.data;

    },

    updateProfile: async (id, profile) => {

        const response = await api.put(

            `/profile/${id}`,

            profile

        );

        return response.data;

    },

    uploadResume: async (id, formData) => {

        const response = await api.post(

            `/profile/upload-resume/${id}`,

            formData,

            {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            }

        );

        return response.data;

    }

};

export default profileService;