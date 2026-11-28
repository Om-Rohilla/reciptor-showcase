'use client';

import React from 'react';
import { Shield, Smartphone, Key, History } from 'lucide-react';

export const SecuritySettings = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Security Settings
      </h2>

      <div className="space-y-4">
        {/* Two-Factor Authentication */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-blue-600" />
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Two-Factor Authentication
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Add an extra layer of security to your account
                </p>
              </div>
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Enable
            </button>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <History className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Active Sessions
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage your active sessions across devices
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Chrome - Windows
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last active: 2 minutes ago
                </p>
              </div>
              <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                End Session
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Safari - iPhone
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last active: 1 hour ago
                </p>
              </div>
              <button className="text-red-600 hover:text-red-700 text-sm font-medium">
                End Session
              </button>
            </div>
          </div>
        </div>

        {/* Login History */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Login History
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Review your recent login activity
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
              <p className="font-medium text-gray-900 dark:text-white">
                Successful login from Chrome
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                IP: 192.168.1.1 • Today at 2:30 PM
              </p>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
              <p className="font-medium text-gray-900 dark:text-white">
                Failed login attempt
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                IP: 192.168.1.2 • Yesterday at 4:15 PM
              </p>
            </div>
          </div>
        </div>

        {/* Security Recommendations */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <Key className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Security Recommendations
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Improve your account security
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-lg">
              <Shield className="w-5 h-5" />
              <p className="text-sm">Enable two-factor authentication for better security</p>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-lg">
              <Shield className="w-5 h-5" />
              <p className="text-sm">Your password strength is good</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 