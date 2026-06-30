import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import CreateProduct from './pages/CreateProduct';
import Passports from './pages/Passports';
import PassportDetails from './pages/PassportDetails';
import PublicVerify from './pages/PublicVerify';
import Warranty from './pages/Warranty';
import Repairs from './pages/Repairs';
import EmployeeManagement from './pages/EmployeeManagement';
import Companies from './pages/Companies';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import CustomerPortal from './pages/CustomerPortal';
import APIDocs from './pages/APIDocs';
import SystemLogs from './pages/SystemLogs';
import Calendar from './pages/Calendar';
import Tasks from './pages/Tasks';
import Roadmap from './pages/Roadmap';
import Announcements from './pages/Announcements';
import Settings from './pages/Settings';

// Setup TanStack React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
        <p className="mt-4 text-slate-400 font-medium text-sm">Authenticating session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

const PageWrapper = ({ children }) => (
  <motion.div
    className="min-h-screen bg-slate-950"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
        <Route path="/verify/:serialNumber" element={<PageWrapper><PublicVerify /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        <Route
          path="/dashboard"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/employees"
          element={
            <PageWrapper>
              <ProtectedRoute allowedRoles={['Manufacturer']}>
                <EmployeeManagement />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/companies"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Companies />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/inventory"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Inventory />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/reports"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/customer-portal"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <CustomerPortal />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/api-docs"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <APIDocs />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/system-logs"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <SystemLogs />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/calendar"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Calendar />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/tasks"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Tasks />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/roadmap"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Roadmap />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/announcements"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Announcements />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/settings"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/products/create"
          element={
            <PageWrapper>
              <ProtectedRoute allowedRoles={['Manufacturer']}>
                <CreateProduct />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/passports"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Passports />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/passports/:id"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <PassportDetails />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/warranty"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Warranty />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route
          path="/repairs"
          element={
            <PageWrapper>
              <ProtectedRoute>
                <Repairs />
              </ProtectedRoute>
            </PageWrapper>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AnimatedRoutes />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;