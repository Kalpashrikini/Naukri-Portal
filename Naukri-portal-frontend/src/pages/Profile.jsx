import "./Profile.css";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import profileService from "../services/profileService";

function Profile() {

    const userId = localStorage.getItem("userId");

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const data = await profileService.getProfile(userId);

            setProfile(data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return <h2 className="loading">Loading...</h2>;

    }

    if (!profile) {
        return (
            <h2 className="loading">
                Profile not found.
            </h2>
        );
    }

    return (

        <div className="profile-page">

            <div className="profile-card">

                <div className="profile-header">

                    <div className="profile-avatar">

                        {profile.user?.fullName?.charAt(0)}

                    </div>

                    <h2>{profile.user?.fullName}</h2>

                    <p>{profile.user?.email}</p>

                </div>

                <div className="profile-body">

                    <div className="profile-item">

                        <strong>Phone</strong>

                        <span>{profile.phone}</span>

                    </div>

                    <div className="profile-item">

                        <strong>Address</strong>

                        <span>{profile.address}</span>

                    </div>

                    <div className="profile-item">

                        <strong>City</strong>

                        <span>{profile.city}</span>

                    </div>

                    <div className="profile-item">

                        <strong>Country</strong>

                        <span>{profile.country}</span>

                    </div>

                    <div className="profile-item">

                        <strong>Qualification</strong>

                        <span>{profile.education}</span>

                    </div>

                    <div className="profile-item">

                        <strong>Experience</strong>

                        <span>{profile.experience} Years</span>

                    </div>

                    <div className="profile-item">

                        <strong>Skills</strong>

                        <span>{profile.skills}</span>

                    </div>

                </div>

                <div className="profile-buttons">

                    <Link

                        to="/edit-profile"

                        className="edit-btn"

                    >

                        Edit Profile

                    </Link>

                    <Link

                        to="/upload-resume"

                        className="resume-btn"

                    >

                        Upload Resume

                    </Link>

                </div>

            </div>

        </div>

    );

}

export default Profile;