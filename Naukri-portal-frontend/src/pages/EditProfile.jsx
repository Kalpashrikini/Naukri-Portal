import "./EditProfile.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import profileService from "../services/profileService";

function EditProfile() {

    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");

    const [formData, setFormData] = useState({

        fullName: "",
        phone: "",
        address: "",
        city: "",
        country: "",
        qualification: "",
        experience: "",
        skills: ""

    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const data = await profileService.getProfile(userId);

            setFormData({

                fullName: data.fullName || "",
                phone: data.phone || "",
                address: data.address || "",
                city: data.city || "",
                country: data.country || "",
                qualification: data.qualification || "",
                experience: data.experience || "",
                skills: data.skills || ""

            });

        }

        catch(error){

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try{

            await profileService.updateProfile(userId, formData);

            navigate("/profile");

        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };

    return(

        <div className="edit-profile-page">

            <div className="edit-profile-card">

                <h2>Edit Profile</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone"
                            value={formData.phone}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="country"
                            placeholder="Country"
                            value={formData.country}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="qualification"
                            placeholder="Qualification"
                            value={formData.qualification}
                            onChange={handleChange}
                        />

                        <input
                            type="number"
                            name="experience"
                            placeholder="Experience"
                            value={formData.experience}
                            onChange={handleChange}
                        />

                        <textarea
                            name="skills"
                            placeholder="Skills"
                            rows="5"
                            value={formData.skills}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="save-btn"
                    >

                        {

                            loading

                            ?

                            "Saving..."

                            :

                            "Save Changes"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditProfile;