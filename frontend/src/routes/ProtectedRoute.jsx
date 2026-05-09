import { Navigate } from "react-router-dom";

import { useAuth }
from "../context/AuthContext";

function ProtectedRoute({
  children,
  allowedRoles,
}) {

  const {
    user,
    loading,
  } = useAuth();


  if (loading) {
    return (
      <h1 className="text-center mt-10 text-2xl">
        Loading...
      </h1>
    );
  }

  

  if (!user) {
    return <Navigate to="/login" />;
  }


  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;