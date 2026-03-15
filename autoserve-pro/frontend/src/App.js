import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Provider, useSelector } from 'react-redux';
import store from './store';

import Sidebar   from './components/common/Sidebar';
import Topbar    from './components/common/Topbar';
import Toast     from './components/common/Toast';

import Login         from './pages/Login';
import Dashboard     from './pages/Dashboard';
import Requests      from './pages/Requests';
import Mechanics     from './pages/Mechanics';
import Customers     from './pages/Customers';
import Reports       from './pages/Reports';
import Notifications from './pages/Notifications';
import Settings      from './pages/Settings';

import useSocket from './hooks/useSocket';
import useToast  from './hooks/useToast';

import './styles/global.css';
import './styles/components.css';
import './App.css';

// Protected layout — wraps all authenticated pages
const AppShell = () => {
  const { user } = useSelector((s) => s.auth);
  const { toasts, showToast, removeToast } = useToast();
  useSocket();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content">
          <Routes>
            <Route path="/"              element={<Dashboard     showToast={showToast} />} />
            <Route path="/requests"      element={<Requests      showToast={showToast} />} />
            <Route path="/mechanics"     element={<Mechanics     showToast={showToast} />} />
            <Route path="/customers"     element={<Customers     showToast={showToast} />} />
            <Route path="/reports"       element={<Reports       showToast={showToast} />} />
            <Route path="/notifications" element={<Notifications showToast={showToast} />} />
            <Route path="/settings"      element={<Settings      showToast={showToast} />} />
            <Route path="*"              element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

// Public route — redirect to home if already logged in
const PublicRoute = ({ children }) => {
  const { user } = useSelector((s) => s.auth);
  return user ? <Navigate to="/" replace /> : children;
};

const AppRoutes = () => (
  <Routes>
    <Route
      path="/login"
      element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      }
    />
    <Route path="/*" element={<AppShell />} />
  </Routes>
);

const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </Provider>
);

export default App;
