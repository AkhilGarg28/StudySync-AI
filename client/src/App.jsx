import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { ThemeProvider } from './hooks/useTheme';
import Layout from './components/layout/Layout';
import Skeleton from './components/ui/Skeleton';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy load pages for code splitting
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const KnowledgeHub = lazy(() => import('./pages/KnowledgeHub'));
const AIAssistant = lazy(() => import('./pages/AIAssistant'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const StudyRooms = lazy(() => import('./pages/StudyRooms'));
const ActiveRoom = lazy(() => import('./pages/ActiveRoom'));
const Bookmarks = lazy(() => import('./pages/Bookmarks'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const ReviewSession = lazy(() => import('./pages/ReviewSession'));
const KnowledgeGraphPage = lazy(() => import('./pages/KnowledgeGraph'));
const StudyAssistant = lazy(() => import('./pages/StudyAssistant'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Loading fallback component
const PageLoader = () => (
  <div className="p-6 space-y-4">
    <Skeleton variant="rectangular" height={200} />
    <Skeleton variant="text" count={3} />
  </div>
);

// Private route wrapper
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <PageLoader />;
  }
  
  return user ? children : <Navigate to="/login" replace />;
};

// App routes component
function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <SocketProvider>
                <Layout />
              </SocketProvider>
            </PrivateRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="hub" element={<KnowledgeHub />} />
          <Route path="ai" element={<AIAssistant />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="rooms" element={<StudyRooms />} />
          <Route path="rooms/:id" element={<ActiveRoom />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="review" element={<ReviewSession />} />
          <Route path="graph" element={<KnowledgeGraphPage />} />
          <Route path="study-assistant" element={<StudyAssistant />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

// Main App component
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'var(--toast-bg)',
                  color: 'var(--toast-color)',
                },
              }}
            />
            <AppRoutes />
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
