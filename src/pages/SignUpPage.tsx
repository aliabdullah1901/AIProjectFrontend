import React from 'react';
import { SignUp } from '@clerk/clerk-react';

export const SignUpPage: React.FC = () => {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 flex flex-col items-center">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Create Account</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Join over 42,000+ job seekers upgrading their core resume visibility matrix paths.</p>
        </div>

        <SignUp 
          routing="path" 
          path="/sign-up" 
          signInUrl="/sign-in"
          appearance={{
            elements: {
              formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold rounded-xl transition-all',
              card: 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-2xl',
              headerTitle: 'hidden',
              headerSubtitle: 'hidden',
              footerActionLink: 'text-indigo-600 hover:text-indigo-500 dark:text-indigo-400'
            }
          }}
        />
      </div>
    </div>
  );
};