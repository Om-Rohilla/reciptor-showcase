'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  AlertCircle,
  Clock,
  Shield,
  ChevronDown,
  CheckCircle2,
  XCircle,
  FileText,
  Phone,
  Mail,
  HelpCircle,
  ArrowRight,
  PlusCircle,
} from 'lucide-react';

import { AIClaimAssistant } from '@/components/claim-assistance/AIClaimAssistant';

interface ClaimItem {
  id: string;
  productName: string;
  store: string;
  claimDate: string;
  status: 'pending' | 'in-progress' | 'resolved' | 'rejected';
  category: string;
  storeIcon: string;
  description: string;
  claimNumber: string;
  supportContact: {
    phone: string;
    email: string;
  };
  documents: {
    type: string;
    url: string;
  }[];
  timeline: {
    date: string;
    status: string;
    message: string;
  }[];
}

const mockClaims: ClaimItem[] = [
  {
    id: '1',
    productName: 'MacBook Pro M2',
    store: 'Apple Store',
    claimDate: '2024-03-15',
    status: 'in-progress',
    category: 'Electronics',
    storeIcon: '/icons/apple.svg',
    description: 'Display flickering issue',
    claimNumber: 'CLM-2024-001',
    supportContact: {
      phone: '+91 1800-425-0744',
      email: 'support@apple.com'
    },
    documents: [
      { type: 'Warranty Card', url: '/docs/warranty-1.pdf' },
      { type: 'Purchase Invoice', url: '/docs/invoice-1.pdf' },
      { type: 'Issue Photos', url: '/docs/photos-1.zip' }
    ],
    timeline: [
  {
        date: '2024-03-15',
        status: 'Claim Created',
        message: 'Claim submitted successfully'
      },
      {
        date: '2024-03-16',
        status: 'Under Review',
        message: 'Technical team reviewing the issue'
      }
    ]
  },
  {
    id: '2',
    productName: 'Samsung 4K TV',
    store: 'Croma',
    claimDate: '2024-03-10',
    status: 'pending',
    category: 'Electronics',
    storeIcon: '/icons/croma.svg',
    description: 'Dead pixels on screen',
    claimNumber: 'CLM-2024-002',
    supportContact: {
      phone: '+91 1800-267-7666',
      email: 'support@croma.com'
    },
    documents: [
      { type: 'Warranty Card', url: '/docs/warranty-2.pdf' },
      { type: 'Issue Photos', url: '/docs/photos-2.zip' }
    ],
    timeline: [
      {
        date: '2024-03-10',
        status: 'Claim Created',
        message: 'Claim submitted for review'
      }
    ]
  },
  {
    id: '3',
    productName: 'Nike Air Max',
    store: 'Nike',
    claimDate: '2024-03-01',
    status: 'resolved',
    category: 'Fashion',
    storeIcon: '/icons/nike.svg',
    description: 'Sole separation issue',
    claimNumber: 'CLM-2024-003',
    supportContact: {
      phone: '+91 1800-120-4444',
      email: 'support@nike.com'
    },
    documents: [
      { type: 'Warranty Card', url: '/docs/warranty-3.pdf' },
      { type: 'Issue Photos', url: '/docs/photos-3.zip' }
    ],
    timeline: [
      {
        date: '2024-03-01',
        status: 'Claim Created',
        message: 'Claim submitted successfully'
      },
      {
        date: '2024-03-03',
        status: 'Approved',
        message: 'Replacement approved'
      },
      {
        date: '2024-03-05',
        status: 'Resolved',
        message: 'Replacement product delivered'
      }
    ]
  }
];

const categories = [
  'All Categories',
  'Electronics',
  'Fashion',
  'Home Appliances',
  'Furniture',
  'Others',
];

const statusColors = {
  'pending': 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
  'in-progress': 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  'resolved': 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  'rejected': 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400',
};

const statusIcons = {
  'pending': Clock,
  'in-progress': AlertCircle,
  'resolved': CheckCircle2,
  'rejected': XCircle,
};

export default function ClaimAssistancePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [expandedClaim, setExpandedClaim] = useState<string | null>(null);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  const filteredClaims = mockClaims
    .filter(claim => {
      const matchesSearch = claim.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        claim.claimNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All Categories' || claim.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

  const handleNewClaim = () => {
    setIsAIAssistantOpen(true);
  };

  const handleDownloadDocument = (url: string) => {
    window.open(url, '_blank');
  };

  const handleContactSupport = (type: 'phone' | 'email', value: string) => {
    if (type === 'phone') {
      window.open(`tel:${value}`, '_self');
    } else {
      window.open(`mailto:${value}`, '_self');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900" style={{ marginLeft: '180px' }}>
      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Claim Assistance</h1>
              <p className="text-sm text-gray-500">Track and manage your warranty claims</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleNewClaim}
                className="flex items-center gap-1.5 px-4 py-2 bg-[#FF3B30] text-white rounded-lg text-sm hover:bg-[#FF3B30]/90 transition-colors"
                >
                <PlusCircle className="w-4 h-4" />
                New Claim
              </button>
            </div>
                  </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search claims by product or claim number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20"
              />
                  </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 text-sm font-medium rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
              ))}
              </select>
            </div>
          </div>
              </div>

        {/* Claims List */}
        <div className="space-y-4">
          {filteredClaims.map((claim) => {
            const StatusIcon = statusIcons[claim.status];
            return (
                  <motion.div
                key={claim.id}
                initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
              >
                {/* Claim Header */}
                <div
                  className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  onClick={() => setExpandedClaim(expandedClaim === claim.id ? null : claim.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        <Shield className="h-6 w-6 text-gray-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {claim.productName}
                          </h3>
                          <span className="text-sm text-gray-500">
                            {claim.claimNumber}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          {claim.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[claim.status]}`}>
                        <StatusIcon className="w-3 h-3" />
                        {claim.status.split('-').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1)
                        ).join(' ')}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          expandedClaim === claim.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedClaim === claim.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-gray-200 dark:border-gray-700"
                  >
                    <div className="p-4 space-y-4">
                      {/* Support Contact */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleContactSupport('phone', claim.supportContact.phone)}
                          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          {claim.supportContact.phone}
                        </button>
                        <button
                          onClick={() => handleContactSupport('email', claim.supportContact.email)}
                          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                        >
                          <Mail className="w-4 h-4" />
                          {claim.supportContact.email}
                        </button>
              </div>

                      {/* Documents */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                          Documents
                        </h4>
                        <div className="flex gap-2">
                          {claim.documents.map((doc, index) => (
                <button
                              key={index}
                              onClick={() => handleDownloadDocument(doc.url)}
                              className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                              <FileText className="w-3 h-3" />
                              {doc.type}
                </button>
                          ))}
            </div>
          </div>

                      {/* Timeline */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                          Claim Timeline
                        </h4>
                        <div className="space-y-3">
                          {claim.timeline.map((event, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-3"
                            >
                              <div className="w-1.5 h-1.5 mt-2 rounded-full bg-[#FF3B30]" />
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {event.status}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {new Date(event.date).toLocaleDateString('en-IN', {
                                      year: 'numeric',
                                      month: 'short',
                                      day: 'numeric',
                                    })}
                      </span>
                                </div>
                                <p className="text-sm text-gray-500">
                                  {event.message}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Help Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Need Help?
                </h3>
                <p className="text-sm text-gray-500">
                  Our support team is here to assist you with your warranty claims
                </p>
              </div>
            </div>
            <button
              onClick={() => window.open('mailto:support@reciptor.com', '_self')}
              className="flex items-center gap-1 text-[#FF3B30] text-sm font-medium hover:underline"
            >
              Contact Support
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* AI Assistant Modal */}
      {isAIAssistantOpen && (
        <AIClaimAssistant onClose={() => setIsAIAssistantOpen(false)} />
      )}
    </div>
  );
} 
 