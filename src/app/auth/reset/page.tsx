'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Receipt } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function PasswordResetPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const supabase = useMemo(() => createClient(), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/login`,
      });
      if (resetError) throw resetError;
      setSuccess(true);
    } catch {
      setError('Failed to send reset link. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F8F9FB]">
      <div className="w-full max-w-md mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Red accent bar */}
          <div className="h-2 bg-[#FF3B30]"></div>
          
          <div className="p-8">
            {/* Logo and Header */}
            <div className="text-center mb-6">
              <motion.div 
                className="inline-flex justify-center mb-3"
                animate={{ 
                  y: [0, -5, 0],
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2,
                  ease: "easeInOut" 
                }}
              >
                <Receipt className="h-12 w-12 text-[#FF3B30]" />
              </motion.div>
              <h1 className="text-2xl font-bold font-mono mb-1">Reset Password</h1>
              <p className="text-gray-600 text-sm">
                Enter your email to receive a password reset link
              </p>
            </div>
            
            {success ? (
              <div className="text-center">
                <div className="mb-4 p-3 bg-green-50 text-green-800 rounded-lg">
                  <p>
                    A password reset link has been sent to <strong>{email}</strong>. 
                    Please check your inbox and follow the instructions to reset your password.
                  </p>
                </div>
                
                <Link 
                  href="/auth/login" 
                  className="inline-block mt-4 text-[#FF3B30] hover:underline"
                >
                  Return to login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="space-y-4 mb-6">
                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <div className={`flex items-center border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg px-3 py-2 focus-within:border-[#FF3B30] transition-colors`}>
                      <Mail className={`w-5 h-5 mr-2 ${error ? 'text-red-500' : 'text-gray-400'}`} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 outline-none bg-transparent text-sm"
                        placeholder="Enter your email"
                      />
                    </div>
                    {error && (
                      <p className="mt-1 text-xs text-red-500">{error}</p>
                    )}
                  </div>
                </div>
                
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#FF3B30] text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:bg-[#FF3B30]/90 focus:outline-none focus:ring-2 focus:ring-[#FF3B30] focus:ring-opacity-50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed font-mono"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </div>
                  ) : (
                    'Send Reset Link'
                  )}
                </motion.button>
                
                {/* Back to Login Link */}
                <div className="text-center mt-5 text-sm text-gray-600">
                  Remember your password?{' '}
                  <Link href="/auth/login" className="text-[#FF3B30] font-medium hover:underline">
                    Back to login
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 