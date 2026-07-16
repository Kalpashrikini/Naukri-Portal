import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
    return (
        <div style={{ display: "flex" }}>

            {/* SIDEBAR */}
            <aside style={{
                width: "220px",
                minHeight: "100vh",
                background: "#111",
                color: "#fff",
                padding: "20px"
            }}>

                <h2>Admin Panel</h2>

                <nav style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>

                    <Link to="/admin/dashboard" style={{ color: "white" }}>Dashboard</Link>
                    <Link to="/admin/add-job" style={{ color: "white" }}>Add Job</Link>
                    <Link to="/admin/manage-jobs" style={{ color: "white" }}>Manage Jobs</Link>

                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <div style={{ flex: 1, padding: "20px" }}>
                <Outlet />
            </div>

        </div>
    );
}

export default AdminLayout;