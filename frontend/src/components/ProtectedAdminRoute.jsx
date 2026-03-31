import { Navigate } from "react-router-dom";

export default function ProtectedAdminRoute({ children }) {
  const isAdmin = localStorage.getItem("isAdmin");
  return isAdmin === "true" ? children : <Navigate to="/admin-login" />;
}
