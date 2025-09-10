// src/components/ProtectedRoute.jsx
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!token) {
    // user not logged in → redirect to login
    // and remember the page they wanted to visit
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // user logged in → show the page
  return children;
}
