import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const RoleRoute = ({ children, allowedRoles }) => {
  const { isLoggedIn, role, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="w-12 h-12 border-4 border-[#0B3D91] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(role)) {
    const isOfficerRole = role === 'admin' || role === 'officer';
    const wantsCitizenPortal = allowedRoles.includes('user') && !allowedRoles.some(r => r === 'admin' || r === 'officer');

    if (wantsCitizenPortal && isOfficerRole) {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (!wantsCitizenPortal && role === 'user') {
      return <Navigate to="/citizen/my-claims" replace />;
    }

    return <Navigate to={isOfficerRole ? '/admin-login' : '/login'} replace />;
  }

  return children;
};

export default RoleRoute;
