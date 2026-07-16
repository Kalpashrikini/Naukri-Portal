import "./Applicants.css";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import applicationService from "../../services/applicationService";

function Applicants() {

    const { jobId } = useParams();

    const [applicants, setApplicants] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadApplicants();
    }, []);

    const loadApplicants = async () => {

        try {

            const data = await applicationService.getApplicants(jobId);

            setApplicants(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const acceptApplicant = async (applicationId) => {

        try {

            await applicationService.acceptApplication(applicationId);

            loadApplicants();

        } catch (error) {

            console.log(error);

        }

    };

    const rejectApplicant = async (applicationId) => {

        try {

            await applicationService.rejectApplication(applicationId);

            loadApplicants();

        } catch (error) {

            console.log(error);

        }

    };

    if (loading) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="applicants-container">

            <h2>

                Applicants

            </h2>

            {

                applicants.length === 0 ?

                    (

                        <h3>No applicants found.</h3>

                    )

                    :

                    (

                        <table className="applicants-table">

                            <thead>

                                <tr>

                                    <th>Name</th>

                                    <th>Email</th>

                                    <th>Applied On</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    applicants.map(app => (

                                        <tr key={app.id}>

                                            <td>{app.user.fullName}</td>

                                            <td>{app.user.email}</td>

                                            <td>

                                                {new Date(app.appliedAt).toLocaleDateString()}

                                            </td>

                                            <td>{app.status}</td>

                                            <td>

                                                {

                                                    app.status === "PENDING" &&

                                                    <>

                                                        <button
                                                            className="accept-btn"
                                                            onClick={() => acceptApplicant(app.id)}
                                                        >
                                                            Accept
                                                        </button>

                                                        <button
                                                            className="reject-btn"
                                                            onClick={() => rejectApplicant(app.id)}
                                                        >
                                                            Reject
                                                        </button>

                                                    </>

                                                }

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    )

            }

        </div>

    );

}

export default Applicants;