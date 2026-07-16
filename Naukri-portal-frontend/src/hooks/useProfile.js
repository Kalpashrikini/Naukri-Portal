import { useState } from "react";
import api from "../services/api";

const useProfile = () => {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const userId = localStorage.getItem("userId");

    const getProfile = async () => {
        try {
            setLoading(true);

            const res = await api.get(`/users/${userId}`);

            setProfile(res.data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (data) => {
        try {
            await api.put(`/profile/${userId}`, data);
        } catch (err) {
            setError(err.message);
        }
    };

    const uploadResume = async (file) => {
        try {
            const formData = new FormData();
            formData.append("file", file);

            await api.post(`/profile/${userId}/upload-resume`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

        } catch (err) {
            setError(err.message);
        }
    };

    return {
        profile,
        loading,
        error,
        getProfile,
        updateProfile,
        uploadResume
    };
};

export default useProfile;