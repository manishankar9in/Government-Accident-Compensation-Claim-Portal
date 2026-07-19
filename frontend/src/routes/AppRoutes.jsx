import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Lazy loading pages for performance optimization
const Home = lazy(() => import('../pages/public/Home'));
const Schemes = lazy(() => import('../pages/public/Schemes'));
const Contact = lazy(() => import('../pages/public/Contact'));
const FAQ = lazy(() => import('../pages/public/FAQ'));

const CitizenLogin = lazy(() => import('../pages/auth/CitizenLogin'));
const CitizenRegister = lazy(() => import('../pages/auth/CitizenRegister'));
const AdminLogin = lazy(() => import('../pages/auth/AdminLogin'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));

const MyClaims = lazy(() => import('../pages/citizen/MyClaims'));
const SubmitClaim = lazy(() => import('../pages/citizen/SubmitClaim'));
const ClaimDetails = lazy(() => import('../pages/citizen/ClaimDetails'));
const Notifications = lazy(() => import('../pages/citizen/Notifications'));
const CitizenProfile = lazy(() => import('../pages/citizen/Profile'));

const AdminDashboard = lazy(() => import('../pages/Admin/Dashboard'));
const AdminClaims = lazy(() => import('../pages/Admin/Claims'));
const AdminClaimReview = lazy(() => import('../pages/Admin/ClaimReview'));
const AdminSchemes = lazy(() => import('../pages/Admin/Schemes'));
const AdminUsers = lazy(() => import('../pages/Admin/Users'));
const AdminReports = lazy(() => import('../pages/Admin/Reports'));
const AdminSettings = lazy(() => import('../pages/Admin/Settings'));
const AdminLogs = lazy(() => import('../pages/Admin/Logs'));

const NotFound = lazy(() => import('../pages/NotFound'));

const Loader = () => (
  <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8FAFC' }}>
    <div style={{ width: '48px', height: '48px', border: '4px solid #0B3D91', borderTopColor: 'transparent', borderRadius: '50%' }} className="animate-spin" />
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/track-claim" element={<Navigate to="/login" replace />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<CitizenLogin />} />
        <Route path="/register" element={<CitizenRegister />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* CITIZEN ROUTES (Protected) */}
        <Route path="/citizen" element={<ProtectedRoute><Navigate to="/citizen/my-claims" replace /></ProtectedRoute>} />
        <Route path="/citizen/my-claims" element={<ProtectedRoute><RoleRoute allowedRoles={['user']}><MyClaims /></RoleRoute></ProtectedRoute>} />
        <Route path="/citizen/submit-claim" element={<ProtectedRoute><RoleRoute allowedRoles={['user']}><SubmitClaim /></RoleRoute></ProtectedRoute>} />
        <Route path="/citizen/claim/:id" element={<ProtectedRoute><RoleRoute allowedRoles={['user']}><ClaimDetails /></RoleRoute></ProtectedRoute>} />
        <Route path="/citizen/notifications" element={<ProtectedRoute><RoleRoute allowedRoles={['user']}><Notifications /></RoleRoute></ProtectedRoute>} />
        <Route path="/citizen/profile" element={<ProtectedRoute><RoleRoute allowedRoles={['user']}><CitizenProfile /></RoleRoute></ProtectedRoute>} />

        {/* ADMIN ROUTES (Protected) */}
        <Route path="/admin" element={<ProtectedRoute><Navigate to="/admin/dashboard" replace /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><RoleRoute allowedRoles={['admin', 'officer']}><AdminDashboard /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/claims" element={<ProtectedRoute><RoleRoute allowedRoles={['admin', 'officer']}><AdminClaims /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/claims/:id" element={<ProtectedRoute><RoleRoute allowedRoles={['admin', 'officer']}><AdminClaimReview /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/schemes" element={<ProtectedRoute><RoleRoute allowedRoles={['admin', 'officer']}><AdminSchemes /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><RoleRoute allowedRoles={['admin', 'officer']}><AdminUsers /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute><RoleRoute allowedRoles={['admin']}><AdminReports /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><RoleRoute allowedRoles={['admin']}><AdminSettings /></RoleRoute></ProtectedRoute>} />
        <Route path="/admin/logs" element={<ProtectedRoute><RoleRoute allowedRoles={['admin']}><AdminLogs /></RoleRoute></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
