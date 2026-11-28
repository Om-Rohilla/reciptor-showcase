'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { RoleToggle } from './RoleToggle';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  businessName?: string;
  businessEmail?: string;
  businessPhone?: string;
  agreeToTerms: boolean;
}

const inputClasses = "w-full px-6 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-[#FF3B30] focus:border-transparent outline-none transition-all text-gray-900 font-medium placeholder:text-gray-500 text-base";
const labelClasses = "block text-base font-semibold text-gray-700 mb-2 ml-1";

export const SignUpForm = () => {
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<'user' | 'retailer'>('user');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    businessName: '',
    businessEmail: '',
    businessPhone: '',
    agreeToTerms: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Validate password strength
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Implement sign up logic here
      console.log('Sign up attempt with:', { ...formData, role: activeRole });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, just redirect to dashboard
      router.push(`/${activeRole}/dashboard`);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-xl mx-auto">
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
          {activeRole === 'retailer' && (
            <div>
              <label htmlFor="businessName" className={labelClasses}>
                Business Name
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                required
                value={formData.businessName}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="Enter your business name"
              />
            </div>
          )}

          <div>
            <label htmlFor="name" className={labelClasses}>
              {activeRole === 'retailer' ? 'Username' : 'Full Name'}
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleInputChange}
              className={inputClasses}
              placeholder={activeRole === 'retailer' ? 'Enter username' : 'Enter your full name'}
            />
          </div>

          <div>
            <label htmlFor="email" className={labelClasses}>
              {activeRole === 'retailer' ? 'Business Email' : 'Email'}
            </label>
            <input
              id="email"
              name={activeRole === 'retailer' ? 'businessEmail' : 'email'}
              type="email"
              required
              value={activeRole === 'retailer' ? formData.businessEmail : formData.email}
              onChange={handleInputChange}
              className={inputClasses}
              placeholder={`Enter your ${activeRole === 'retailer' ? 'business ' : ''}email`}
            />
          </div>

          <div>
            <label htmlFor="phone" className={labelClasses}>
              {activeRole === 'retailer' ? 'Business Phone' : 'Phone Number'}
            </label>
            <input
              id="phone"
              name={activeRole === 'retailer' ? 'businessPhone' : 'phone'}
              type="tel"
              required
              value={activeRole === 'retailer' ? formData.businessPhone : formData.phone}
              onChange={handleInputChange}
              className={inputClasses}
              placeholder={`Enter your ${activeRole === 'retailer' ? 'business ' : ''}phone number`}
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
                placeholder="Create a password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className={labelClasses}>
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className={inputClasses}
                placeholder="Confirm your password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-500 ml-1">
              Must be at least 8 characters long
            </p>
          </div>

          <div className="flex items-center">
            <input
              id="agreeToTerms"
              name="agreeToTerms"
              type="checkbox"
              required
              checked={formData.agreeToTerms}
              onChange={handleInputChange}
              className="h-5 w-5 text-[#FF3B30] focus:ring-[#FF3B30] border-gray-300 rounded"
            />
            <label htmlFor="agreeToTerms" className="ml-3 block text-base text-gray-700">
              I agree to the{' '}
              <Link href="/terms" className="text-[#FF3B30] hover:text-[#FF3B30]/80 underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-[#FF3B30] hover:text-[#FF3B30]/80 underline">
                Privacy Policy
              </Link>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#FF3B30] text-white py-3.5 px-6 rounded-full font-semibold text-lg hover:bg-[#FF3B30]/90 focus:outline-none focus:ring-2 focus:ring-[#FF3B30] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 mt-8"
          >
            {isLoading ? 'Creating account...' : 'Sign Up'}
          </button>

          <p className="text-center text-base text-gray-600 mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-semibold text-[#FF3B30] hover:text-[#FF3B30]/80 underline">
              Sign in
            </Link>
          </p>
        </motion.form>
      </AnimatePresence>
    </div>
  );
}; 