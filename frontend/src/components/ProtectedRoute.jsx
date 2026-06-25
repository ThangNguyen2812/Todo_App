import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/AuthHook.js";

export default function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div style={{ color: "#fff", textAlign: "center", padding: "2rem" }}>Loading...</div>;
    }

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}