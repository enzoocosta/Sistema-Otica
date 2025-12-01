import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { auth } = useAuth();
  const location = useLocation();

  if (!auth.token) {
    // Não logado
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    // Logado, mas sem permissão
    // Redireciona para a home se for cliente ou dashboard se for admin
    const redirectPath = auth.role === 'admin' ? '/admin/dashboard' : '/';
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  // Logado e com permissão
  return children;
};

export default ProtectedRoute;