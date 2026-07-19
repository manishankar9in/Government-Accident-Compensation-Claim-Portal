import React from 'react';
import { useLocation } from 'react-router-dom';
import PublicLayout from './PublicLayout';
import CitizenLayout from './CitizenLayout';
import AdminLayout from './AdminLayout';

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  if (pathname.startsWith('/admin/') || pathname === '/admin') {
    return <AdminLayout>{children}</AdminLayout>;
  }

  if (pathname.startsWith('/citizen/') || pathname === '/citizen') {
    return <CitizenLayout>{children}</CitizenLayout>;
  }

  return <PublicLayout>{children}</PublicLayout>;
};

export default Layout;
