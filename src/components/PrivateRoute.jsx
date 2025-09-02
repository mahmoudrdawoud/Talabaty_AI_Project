import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export default function PrivateRoute({ children, role }) {
  const { user } = useContext(UserContext);

  /////////////////////////////////////////////////////////////
  if (!user || (role && user.role.toLowerCase() !== role.toLowerCase())) {
    return <Navigate to="/login" replace />;
  }
  /////////////////////////////////////////////////////////////
  return children;
}
