'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Store } from 'lucide-react';
import { useUserRole, UserRole } from '@/hooks/useUserRole';

export const RoleSelector = () => {
  const { role, changeRole, saveRoleAndRedirect, isLoading, error } = useUserRole();
  const [selectedRole, setSelectedRole] = useState<UserRole>(role);

  const handleRoleSelect = (newRole: UserRole) => {
    setSelectedRole(newRole);
    changeRole(newRole);
  };

  const handleContinue = () => {
    saveRoleAndRedirect();
  };

  const roles = [
    {
      id: 'user' as UserRole,
      title: 'Customer',
      description: 'I want to manage my receipts and warranties',
      icon: Users,
      features: [
        'Upload and organize receipts',
        'Track warranty periods',
        'AI-powered claim assistance',
        'Spending analytics'
      ]
    },
    {
      id: 'retailer' as UserRole,
      title: 'Retailer',
      description: 'I want to send receipts to customers',
      icon: Store,
      features: [
        'Send digital receipts',
        'Manage warranty claims',
        'Customer analytics',
        'Product management'
      ]
    }
  ];

  return (
    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-4xl mx-auto">
      {error && (
        <div className="mb-6 p-4 text-base text-red-800 bg-red-50 rounded-full border border-red-100">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {roles.map((roleOption, index) => (
          <motion.div
            key={roleOption.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`
              relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-200
              ${selectedRole === roleOption.id 
                ? 'border-[#FF3B30] bg-[#FF3B30]/5 shadow-lg' 
                : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
              }
            `}
            onClick={() => handleRoleSelect(roleOption.id)}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-3 rounded-lg ${
                selectedRole === roleOption.id 
                  ? 'bg-[#FF3B30] text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                <roleOption.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{roleOption.title}</h3>
                <p className="text-sm text-gray-600">{roleOption.description}</p>
              </div>
            </div>
            
            <ul className="space-y-2">
              {roleOption.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    selectedRole === roleOption.id ? 'bg-[#FF3B30]' : 'bg-gray-400'
                  }`} />
                  {feature}
                </li>
              ))}
            </ul>

            {selectedRole === roleOption.id && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-4 right-4 w-6 h-6 bg-[#FF3B30] rounded-full flex items-center justify-center"
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={handleContinue}
        disabled={isLoading}
        className="w-full bg-[#FF3B30] text-white py-3.5 px-6 rounded-full font-semibold text-lg hover:bg-[#FF3B30]/90 focus:outline-none focus:ring-2 focus:ring-[#FF3B30] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        {isLoading ? 'Setting up your account...' : 'Continue'}
      </motion.button>
    </div>
  );
};
