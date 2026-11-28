'use client';

import { useMemo, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, RefreshCw, Database, AlertCircle } from 'lucide-react';
import { AnimatedAuthLayout } from "@/components/auth/AnimatedAuthLayout";
import { createClient } from '@/lib/supabase/client';

export default function VerifyEmailPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [showDevMode, setShowDevMode] = useState(false);
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const handleEmailVerification = useCallback(async () => {
    try {
      setMessage('Email verified successfully! Redirecting...');
      localStorage.removeItem('verificationEmail');
      setTimeout(() => {
        router.push('/auth/login');
      }, 2000);
    } catch {
      setMessage('Verification failed. Please try again.');
    }
  }, [router]);

  useEffect(() => {
    const storedEmail = localStorage.getItem('verificationEmail');
    const urlParams = new URLSearchParams(window.location.search);
    const emailFromUrl = urlParams.get('email');
    
    const userEmail = emailFromUrl || storedEmail;
    if (userEmail) {
      setEmail(userEmail);
    } else {
      router.push('/auth/signup');
    }

    const urlHash = window.location.hash;
    if (urlHash.includes('access_token') || urlHash.includes('type=email_confirmation')) {
      handleEmailVerification();
    }
  }, [router, handleEmailVerification]);

  const handleResendEmail = async () => {
    if (!email) return;

    setIsResending(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email,
      });
      if (error) throw error;
      setMessage('✅ Verification email sent! Please check your inbox and spam folder.');
    } catch {
      setMessage('❌ Failed to resend email. Please try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <AnimatedAuthLayout 
      title="Verify Your Email" 
      subtitle="Please check your inbox to complete signup"
    >
      <div className="text-center mb-6">
        <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-blue-500" />
        </div>
        
        <h3 className="text-base font-semibold mb-1">Verification Email Sent</h3>
        <p className="text-xs text-gray-600 mb-4">
          We&apos;ve sent a verification link to:
        </p>
        
        <div className="bg-gray-50 py-2 px-3 rounded-md text-sm font-medium text-gray-800 mb-4">
          {email || 'your email address'}
        </div>
        
        <p className="text-xs text-gray-600 mb-4">
          Click the link in the email to activate your account. Check your spam folder if you don&apos;t see it.
        </p>

        {/* Real email instructions */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-center gap-1 mb-1">
            <AlertCircle className="w-4 h-4 text-yellow-600" />
            <span className="text-xs font-semibold text-yellow-800">Using Real Email</span>
          </div>
          <p className="text-xs text-yellow-700">
            Check your <strong>actual email inbox</strong> for the verification link. 
            It may take a few minutes to arrive.
        </p>
        </div>
      </div>
      
      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-4 p-2 text-xs rounded-lg border shadow-sm ${
            message.includes('✅') 
              ? 'text-green-600 bg-green-50 border-green-200' 
              : message.includes('❌')
              ? 'text-red-600 bg-red-50 border-red-200'
              : 'text-gray-600 bg-gray-50 border-gray-100'
          }`}
        >
          {message}
        </motion.div>
      )}
      
      <div className="flex flex-col space-y-3">
        <motion.button
          type="button"
          disabled={isResending}
          onClick={handleResendEmail}
          className="w-full bg-blue-100 text-blue-700 font-medium py-2 px-3 rounded-lg hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed text-xs flex items-center justify-center"
          whileHover={{ scale: isResending ? 1 : 1.02 }}
          whileTap={{ scale: isResending ? 1 : 0.98 }}
        >
          {isResending ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-1.5 h-3 w-3 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </div>
          ) : (
            <div className="flex items-center justify-center gap-1.5">
              <RefreshCw className="w-3 h-3" />
              Resend Verification Email
            </div>
          )}
        </motion.button>

        {/* Developer Mode Toggle */}
        <button
          type="button"
          onClick={() => setShowDevMode(!showDevMode)}
          className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
        >
          🛠️ Developer Testing Options
        </button>

        {/* Developer Mode Panel */}
        <AnimatePresence>
          {showDevMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2"
            >
              <div className="flex items-center gap-1 mb-2">
                <Database className="w-3 h-3 text-gray-600" />
                <span className="text-xs font-semibold text-gray-700">Manual Confirmation (Testing)</span>
              </div>
              
              <p className="text-xs text-gray-600 mb-2">
                For testing: Run this SQL in Supabase to confirm your account manually:
              </p>
              
              <div className="bg-gray-800 text-gray-200 p-2 rounded text-xs font-mono overflow-x-auto">
                {`UPDATE auth.users 
SET email_confirmed_at = NOW()
WHERE email = '${email}';`}
              </div>
              
              <p className="text-xs text-gray-500 mt-1">
                Then try logging in at <Link href="/auth/login" className="text-blue-600 hover:underline">/auth/login</Link>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        
        <Link 
          href="/auth/login"
          className="text-center text-xs text-[#FF3B30] hover:text-[#FF3B30]/80 font-medium hover:underline"
        >
          ← Back to Login
        </Link>

        <Link 
          href="/auth/signup"
          className="text-center text-xs text-gray-500 hover:text-gray-700 font-medium hover:underline"
        >
          ← Back to Signup
        </Link>
      </div>
    </AnimatedAuthLayout>
  );
} 