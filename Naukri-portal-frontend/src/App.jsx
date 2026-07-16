import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/Admin";
import UserLayout from "./layouts/UserLayout";

// Pages
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import UploadResume from "./pages/UploadResume";

import MyApplications from "./pages/MyApplications";

import Dashboard from "./pages/Admin/Dashboard";
import AddJob from "./pages/Admin/AddJob";
import EditJob from "./pages/Admin/EditJob";
import ManageJobs from "./pages/Admin/ManageJobs";
import Applicants from "./pages/Admin/Applicants";


import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

import "./App.css";


function App() {
    return (
        <Routes>

            {/* ================= MAIN LAYOUT (USER + PUBLIC) ================= */}
            <Route element={<MainLayout />}>

                {/* PUBLIC ROUTES */}
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:id" element={<JobDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* USER ROUTES */}
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-profile"
                    element={
                        <ProtectedRoute>
                            <EditProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/upload-resume"
                    element={
                        <ProtectedRoute>
                            <UploadResume />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-applications"
                    element={
                        <ProtectedRoute>
                            <MyApplications />
                        </ProtectedRoute>
                    }
                />

            </Route>

            {/* ================= ADMIN LAYOUT ================= */}
            <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>

                <Route path="/admin/dashboard" element={<Dashboard />} />
                <Route path="/admin/add-job" element={<AddJob />} />
                <Route path="/admin/edit-job/:id" element={<EditJob />} />
                <Route path="/admin/manage-jobs" element={<ManageJobs />} />
                <Route path="/admin/applicants/:jobId" element={<Applicants />} />

            </Route>

            <Route
                path="/applicants/:jobId"
                element={<Applicants />}
            />

            {/* ================= 404 ================= */}
            <Route path="*" element={<NotFound />} />

        </Routes>
    );
}

export default App;