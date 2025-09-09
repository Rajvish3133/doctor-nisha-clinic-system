import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const RoleRoute = ({ allow }) => {
  const user = useSelector((s) => s.auth.user);
  return allow?.includes(user?.role) ? <Outlet /> : <Navigate to="/" replace />;
};

export default RoleRoute;
