import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

// token-এর মেয়াদ আছে কিনা দেখা (UX-এর জন্য)। আসল নিরাপত্তা backend-এর token যাচাইয়ে।
const isTokenValid = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return !payload.exp || payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem('adminToken');

  if (!token || !isTokenValid(token)) {
    localStorage.removeItem('adminToken');
    return <Navigate to="/st-admin-secure/login" replace state={{ from: location }} />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;