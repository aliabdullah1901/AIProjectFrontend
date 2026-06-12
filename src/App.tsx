
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut } from '@clerk/clerk-react';
import { ThemeProvider } from './context/ThemeContext';
import { RootLayout } from './layouts/RootLayout';
import { Dashboard } from './pages/Dashboard';
import { ResumeScanner } from './pages/ResumeScanner';
import { JobMatcher } from './pages/JobMatcher';
import { TemplateGallery } from './pages/TemplateGallery';
import { AdminTemplates } from './pages/AdminTemplates';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';

// Clerk Environment Key Check
const CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!CLERK_PUBLISHABLE_KEY) {
  throw new Error('Missing Clerk Publishable Key mapping inside application metadata definitions.');
}

export default function App() {
  return (
    <ClerkProvider publishableKey={CLERK_PUBLISHABLE_KEY}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<RootLayout />}>
              {/* Public Interface Routes */}
              <Route index element={<Dashboard />} />
              <Route path="sign-in/*" element={<SignInPage />} />
              <Route path="sign-up/*" element={<SignUpPage />} />

              {/* Secure Route Injections Wrapped inside Client-Side Handshakes */}
              <Route path="resume-scanner" element={
                <>
                  <SignedIn><ResumeScanner /></SignedIn>
                  <SignedOut><Navigate to="/sign-in" replace /></SignedOut>
                </>
              } />
              <Route path="job-matcher" element={
                <>
                  <SignedIn><JobMatcher /></SignedIn>
                  <SignedOut><Navigate to="/sign-in" replace /></SignedOut>
                </>
              } />
              <Route path="builder" element={
                <>
                  <SignedIn><TemplateGallery /></SignedIn>
                  <SignedOut><Navigate to="/sign-in" replace /></SignedOut>
                </>
              } />
              <Route path="admin" element={
                <>
                  <SignedIn><AdminTemplates /></SignedIn>
                  <SignedOut><Navigate to="/sign-in" replace /></SignedOut>
                </>
              } />

              {/* Fallback Route Routing Guard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ClerkProvider>
  );
}