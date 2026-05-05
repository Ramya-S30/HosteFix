import { Routes, Route, Navigate } from "react-router-dom";
import { Login } from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";

import StudentDashboard from "../pages/student/Dashboard";
import RaiseComplaint from "../pages/student/RaiseComplaint";
import MyComplaints from "../pages/student/MyComplaints";

import AdminDashboard from "../pages/admin/Dashboard";
import AllComplaints from "../pages/admin/AllComplaints";

const AppRoutes = () => (
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route element={<ProtectedRoute allowedRoles={['student']}><DashboardLayout /></ProtectedRoute>}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/raise-complaint" element={<RaiseComplaint />} />
            <Route path="/student/my-complaints" element={<MyComplaints />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']}><DashboardLayout /></ProtectedRoute>}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/complaints" element={<AllComplaints />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
);

export default AppRoutes;
