import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isAuthenticated = Cookies.get("isAuthenticated");

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}