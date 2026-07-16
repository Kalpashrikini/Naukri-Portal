import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function ProtectedRoute({

    children,

    requiredRole = null

}) {

    const {

        loading,

        isAuthenticated,

        user

    } = useAuth();

    // ==========================
    // Loading Screen
    // ==========================

    if (loading) {

        return (

            <div
                style={{
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "24px",
                    fontWeight: "600"
                }}
            >

                Loading...

            </div>

        );

    }

    // ==========================
    // User Not Logged In
    // ==========================

    if (!isAuthenticated) {

        return <Navigate to="/login" replace />;

    }

    // ==========================
    // Role Checking
    // ==========================

    if (

        requiredRole &&

        user?.role !== requiredRole

    ) {

        return <Navigate to="/" replace />;

    }

    // ==========================
    // Allow Access
    // ==========================

    return children;

}

export default ProtectedRoute;