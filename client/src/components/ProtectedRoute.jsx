import { Navigate } from "react-router-dom";
import { isDemoMode } from "../services/demoData";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token && !isDemoMode()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
