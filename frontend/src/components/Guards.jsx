import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = () => {
  const { user, token } = useAuth();
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export const RoleRoute = ({ allowedRoles }) => {
  const { user } = useAuth();

  if (user && !allowedRoles.includes(user.rol)) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--accent-danger)' }}>Acceso Denegado</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Tu rol ({user.rol}) no tiene permisos para ver esta página.</p>
      </div>
    );
  }

  return <Outlet />;
};
