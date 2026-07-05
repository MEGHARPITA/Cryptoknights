import React, { lazy, Suspense } from 'react';
import { Navigate } from 'react-router-dom';
import { ProtectedRoute, GuestRoute } from './guards';
import CreatorLayout from '../layouts/CreatorLayout';
import ReceiverLayout from '../layouts/ReceiverLayout';
import AuthLayout from '../layouts/AuthLayout';

// Lazy-loaded pages to support bundle-splitting
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const CreatorDashboard = lazy(() => import('../pages/CreatorDashboard'));
const ReceiverDashboard = lazy(() => import('../pages/ReceiverDashboard'));
const AdminLogs = lazy(() => import('../pages/AdminLogs'));

export const LoadingFallback = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-slate-950 z-50 text-white">
    <div className="flex flex-col items-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      <span className="text-sm font-semibold tracking-wider text-slate-400">Loading CryptoKnights...</span>
    </div>
  </div>
);

const RootResolver = () => {
  const token = localStorage.getItem("token");
  const userJson = localStorage.getItem("user");
  
  if (!token || !userJson) {
    return <Navigate to="/login" replace />;
  }
  
  try {
    const user = JSON.parse(userJson);
    return <Navigate to={user.role === 'creator' ? '/creator' : '/receiver'} replace />;
  } catch (e) {
    localStorage.clear();
    return <Navigate to="/login" replace />;
  }
};

export const routes = [
 {
  path: '/',
  element: (
    <Suspense fallback={<LoadingFallback />}>
      <CreatorLayout />
    </Suspense>
  ),
  children: [
    {
      index: true,
      element: <AdminLogs />
    }
  ]
},
  {
    path: '/login',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <GuestRoute>
          <AuthLayout />
        </GuestRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <Login />
      }
    ]
  },
  {
    path: '/register',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <GuestRoute>
          <AuthLayout />
        </GuestRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <Register />
      }
    ]
  },
  {
    path: '/creator',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProtectedRoute allowedRoles={['creator']}>
          <CreatorLayout />
        </ProtectedRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <CreatorDashboard />
      }
    ]
  },
  {
    path: '/logs',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProtectedRoute allowedRoles={['creator']}>
          <CreatorLayout />
        </ProtectedRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <AdminLogs />
      }
    ]
  },
  {
    path: '/receiver',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProtectedRoute allowedRoles={['receiver']}>
          <ReceiverLayout />
        </ProtectedRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: <ReceiverDashboard />
      }
    ]
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
];
export default routes;
