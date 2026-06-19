import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const userJson = localStorage.getItem("user");
  const location = useLocation();

  if (!token || !userJson) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  try {
    const user = JSON.parse(userJson);
    if (allowedRoles && !allowedRoles.includes(user.role)) {
      // If unauthorized role, redirect to root resolver
      return <Navigate to="/" replace />;
    }
  } catch (e) {
    localStorage.clear();
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export const GuestRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const userJson = localStorage.getItem("user");
  const location = useLocation();

  if (token && userJson) {
    try {
      const user = JSON.parse(userJson);
      const from = location.state?.from?.pathname || (user.role === 'creator' ? '/creator' : '/receiver');
      return <Navigate to={from} replace />;
    } catch (e) {
      localStorage.clear();
    }
  }

  return children;
};
