import { useAppContext } from "../context/appContext";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useAppContext();
  const { pathname } = useLocation();

  if (!user) {
    // remember the page so login can bring the user back to it
    return <Navigate to="/login" state={{ from: pathname }} replace />;
  }
  return children;
};

export default ProtectedRoute;
