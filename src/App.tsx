import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { ChatbotButton } from '@/components/features/ChatbotButton';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { isAuthenticated } from '@/lib/auth';

// Pages
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { UserDashboard } from '@/pages/user/UserDashboard';
import { UserBooksPage } from '@/pages/user/UserBooksPage';
import { UserHistoryPage } from '@/pages/user/UserHistoryPage';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { AdminBooksPage } from '@/pages/admin/AdminBooksPage';
import { AdminAddBookPage } from '@/pages/admin/AdminAddBookPage';
import { OrgDashboard } from '@/pages/org/OrgDashboard';

function App() {
  return (
    <ThemeProvider>
      <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={isAuthenticated() ? <Navigate to="/user/dashboard" replace /> : <LoginPage />}
        />
        <Route
          path="/register"
          element={isAuthenticated() ? <Navigate to="/user/dashboard" replace /> : <RegisterPage />}
        />

        {/* User Routes */}
        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute allowedRoles={['user']}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/books"
          element={
            <ProtectedRoute allowedRoles={['user']}>
              <UserBooksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/history"
          element={
            <ProtectedRoute allowedRoles={['user']}>
              <UserHistoryPage />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/books"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminBooksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/books/add"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminAddBookPage />
            </ProtectedRoute>
          }
        />

        {/* Organization Routes */}
        <Route
          path="/org/dashboard"
          element={
            <ProtectedRoute allowedRoles={['organization']}>
              <OrgDashboard />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Components */}
      <ChatbotButton />
      <Toaster />
      </Router>
    </ThemeProvider>
  );
}

export default App;
