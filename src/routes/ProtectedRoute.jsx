import { Navigate } from "react-router-dom";
import { isAdmin } from "../services/adminAuthService";

const ProtectedRoute = ({ children, role }) => {
  if (role === "admin" && !isAdmin()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export default ProtectedRoute;
