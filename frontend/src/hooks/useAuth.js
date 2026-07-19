import { useAuth as useCtxAuth } from '../context/AuthContext';

/**
 * useAuth Hook
 * Simplified wrapper around AuthContext to provide consistent API across the app.
 */
const useAuth = () => {
  const ctx = useCtxAuth();

  const isOfficerSession =
    sessionStorage.getItem('isLoggingInAsAdmin') === 'true' ||
    !!localStorage.getItem('adminToken');

  return {
    ...ctx,
    loading: ctx.loading,
    isLoading: ctx.loading,
    isLoggedIn: ctx.isLoggedIn ?? !!(ctx.token && ctx.profile),
    role: ctx.profile?.role || ctx.role || 'guest',
    isAdmin:
      isOfficerSession &&
      (ctx.profile?.role === 'admin' || ctx.profile?.role === 'officer')
  };
};

export default useAuth;
