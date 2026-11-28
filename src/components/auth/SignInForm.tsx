'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { RoleToggle } from './RoleToggle';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
  email: string;
  password: string;
}

const inputClasses = "w-full px-6 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-[#FF3B30] focus:border-transparent outline-none transition-all text-gray-900 font-medium placeholder:text-gray-500 text-base";
const labelClasses = "block text-base font-semibold text-gray-700 mb-2 ml-1";

export const SignInForm = () => {
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<'user' | 'retailer'>('user');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // TODO: Implement sign in logic here
      console.log('Sign in attempt with:', { ...formData, role: activeRole });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, just redirect to dashboard
      router.push(`/${activeRole}/dashboard`);
    } catch {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full mx-auto">
      <RoleToggle activeRole={activeRole} onRoleChange={setActiveRole} />

      {error && (
        <div className="mb-6 p-4 text-base text-red-800 bg-red-50 rounded-full border border-red-100">
          {error}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.form
          key={activeRole}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label htmlFor="email" className={labelClasses}>
              {activeRole === 'retailer' ? 'Business Email' : 'Email'}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className={inputClasses}
              placeholder={`Enter your ${activeRole === 'retailer' ? 'business ' : ''}email`}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelClasses}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <div className="flex justify-end">
              <Link
                href="/auth/reset"
                className="text-sm text-[#FF3B30] hover:text-[#FF3B30]/80 mt-2 font-medium"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#FF3B30] text-white py-3.5 px-6 rounded-full font-semibold text-lg hover:bg-[#FF3B30]/90 focus:outline-none focus:ring-2 focus:ring-[#FF3B30] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 mt-8"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-base text-gray-600 mt-6">
            Don't have an account?{' '}
            <Link href="/auth/signup" className="font-semibold text-[#FF3B30] hover:text-[#FF3B30]/80 underline">
              Sign up
            </Link>
          </p>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}; 