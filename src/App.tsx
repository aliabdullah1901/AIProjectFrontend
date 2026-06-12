import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut, useAuth } from '@clerk/clerk-react';
import { ThemeProvider } from './context/ThemeContext';
import { RootLayout } from './layouts/RootLayout';
import { Dashboard } from './pages/Dashboard';
import { ResumeScanner } from './pages/ResumeScanner';
import { JobMatcher } from './pages/JobMatcher';
import { TemplateGallery } from './pages/TemplateGallery';
import { AdminTemplates } from './pages/AdminTemplates';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';

const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Loading fallback component to completely handle the white screen / flicker issue
const AuthGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isLoaded, isSignedIn } = useAuth();

  // Wait until Clerk completely resolves the cookie check before making decisions
  if (!isLoaded) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-white dark:bg-[#0f172a]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              {/* Public Pages */}
              <Route index element={<Dashboard />} />
              <Route path="sign-in/*" element={<SignInPage />} />
              <Route path="sign-up/*" element={<SignUpPage />} />

              {/* Secure App Pages wrapped with our new flicker guard */}
              <Route path="resume-scanner" element={<AuthGuard><ResumeScanner /></AuthGuard>} />
              <Route path="job-matcher" element={<AuthGuard><JobMatcher /></AuthGuard>} />
              <Route path="builder" element={<AuthGuard><TemplateGallery /></AuthGuard>} />
              <Route path="admin" element={<AuthGuard><AdminTemplates /></AuthGuard>} />

              {/* Fallback Catch-All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ClerkProvider>
  );
}