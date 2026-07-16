import { Outlet } from "react-router-dom";

function UserLayout() {
    return (
        <div>

            {/* USER CONTENT */}
            <div style={{
                minHeight: "calc(100vh - 160px)",
                padding: "20px"
            }}>
                <Outlet />
            </div>

        </div>
    );
}

export default UserLayout;