import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import CreatePortfolio from './pages/CreatePortfolio';
import Projects from './pages/Projects';
import CreateProject from './pages/CreateProject';
import AdminPanel from './pages/AdminPanel';
import PublicPortfolios from './pages/PublicPortfolios';
import NotFound from './pages/NotFound';
import PortfolioPreview from './pages/PortfolioPreview';
import { Home as HomeIcon, Moon, Sun } from 'lucide-react';

function GlobalNavigation({ isLightTheme, onToggleTheme }: { isLightTheme: boolean; onToggleTheme: () => void }) {
  const location = useLocation();
  const homePath = location.pathname === '/dashboard' ? '/' : '/dashboard';
  const homeTitle = location.pathname === '/dashboard' ? 'Go to Home' : 'Go to Dashboard';

  return (
    <>
      <Link
        to={homePath}
        title={homeTitle}
        className="fixed top-4 left-4 z-[100] inline-flex items-center justify-center rounded-full bg-blue-950 p-3 text-white shadow-lg transition-colors hover:bg-blue-800"
      >
        <HomeIcon className="h-5 w-5" />
      </Link>
      <button
        type="button"
        title={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
        aria-label={isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'}
        onClick={onToggleTheme}
        className="fixed top-4 right-4 z-[100] inline-flex items-center justify-center rounded-full bg-blue-950 p-3 text-white shadow-lg transition-colors hover:bg-blue-800"
      >
        {isLightTheme ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </button>
    </>
  );
}

function App() {
  const [isLightTheme, setIsLightTheme] = useState(() => localStorage.getItem('theme') === 'light');

  useEffect(() => {
    document.body.classList.toggle('light-theme', isLightTheme);
    localStorage.setItem('theme', isLightTheme ? 'light' : 'dark');
  }, [isLightTheme]);

  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <GlobalNavigation
            isLightTheme={isLightTheme}
            onToggleTheme={() => setIsLightTheme((currentTheme) => !currentTheme)}
          />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password/:token" element={<ResetPassword />} />
            <Route path="/portfolios" element={<PublicPortfolios />} />
            <Route path="/portfolio/me/:id" element={<PortfolioPreview />} />
            <Route path="/portfolio/me" element={<PortfolioPreview />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/portfolio/create"
              element={
                <ProtectedRoute>
                  <Layout>
                    <CreatePortfolio />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/portfolio/edit"
              element={
                <ProtectedRoute>
                  <Layout>
                    <CreatePortfolio />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Projects />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/create"
              element={
                <ProtectedRoute>
                  <Layout>
                    <CreateProject />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:id/edit"
              element={
                <ProtectedRoute>
                  <Layout>
                    <CreateProject />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <Layout>
                    <AdminPanel />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Redirect unknown routes */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;