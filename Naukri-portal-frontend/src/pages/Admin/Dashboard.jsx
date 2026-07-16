import "./Dashboard.css";
import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <div className="dashboard-container">
            <h1>Admin Dashboard</h1>

            <div className="dashboard-cards">

                <Link to="/admin/add-job" className="card">
                    Add Job
                </Link>

                <Link to="/admin/manage-jobs" className="card">
                    Manage Jobs
                </Link>

                <Link to="/jobs" className="card">
                    View All Jobs
                </Link>

            </div>
        </div>
    );
}

export default Dashboard;