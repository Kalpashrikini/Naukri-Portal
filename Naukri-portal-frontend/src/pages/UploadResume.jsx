import "./UploadResume.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import profileService from "../services/profileService";

function UploadResume() {

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const handleFileChange = (e) => {

        setFile(e.target.files[0]);

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!file) {

            setError("Please select a resume.");

            return;

        }

        setLoading(true);

        setError("");

        try {

            const formData = new FormData();

            formData.append("file", file);

            const response = await profileService.uploadResume(userId, formData);

            setMessage(response);

            setTimeout(() => {

                navigate("/profile");

            }, 1500);

        }

        catch (err) {

            setError(

                err.response?.data ||

                "Resume upload failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="upload-page">

            <div className="upload-card">

                <h2>Upload Resume</h2>

                <p>

                    Upload your latest resume in PDF or DOC format.

                </p>

                <form onSubmit={handleSubmit}>

                    <input

                        type="file"

                        accept=".pdf,.doc,.docx"

                        onChange={handleFileChange}

                    />

                    {

                        error &&

                        <p className="upload-error">

                            {error}

                        </p>

                    }

                    {

                        message &&

                        <p className="upload-success">

                            {message}

                        </p>

                    }

                    <button

                        type="submit"

                        className="upload-btn"

                        disabled={loading}

                    >

                        {

                            loading

                                ? "Uploading..."

                                : "Upload Resume"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default UploadResume;