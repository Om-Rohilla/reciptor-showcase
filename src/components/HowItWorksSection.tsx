'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Store, CheckCircle, FileText, Bell, PieChart, Users, Upload } from 'lucide-react';

export const HowItWorksSection = () => {
  // Animation variants for sections and cards
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.5, 
        delay: i * 0.1,
        ease: [0.25, 0.1, 0.25, 1] 
      }
    })
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.2 } },
    tap: { scale: 0.97, transition: { duration: 0.1 } }
  };

  // Features data for users
  const userFeatures = [
    {
      icon: <FileText className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Digital Storage',
      description: 'Store all your purchase receipts in one secure place'
    },
    {
      icon: <CheckCircle className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Warranty Tracking',
      description: 'Get smart reminders before warranties expire'
    },
    {
      icon: <User className="h-5 w-5 text-[#FF3B30]" />,
      title: 'AI Claim Assistant',
      description: 'Generate professional warranty claims instantly'
    },
    {
      icon: <Bell className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Smart Notifications',
      description: 'Never miss a return window or warranty period'
    }
  ];

  // Features data for retailers
  const retailerFeatures = [
    {
      icon: <FileText className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Digital Issuance',
      description: 'Send and manage digital receipts for customers'
    },
    {
      icon: <PieChart className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Analytics Dashboard',
      description: 'Track sales, warranties, and customer data'
    },
    {
      icon: <Users className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Customer Management',
      description: 'Handle warranty claims and support efficiently'
    },
    {
      icon: <Upload className="h-5 w-5 text-[#FF3B30]" />,
      title: 'Bulk Operations',
      description: 'Upload and manage receipts in bulk'
    }
  ];

  // Comparison features data
  const userComparison = [
    'Digital Receipts — Store and organize all your receipts digitally',
    'Smart Search — Find any receipt instantly with powerful search',
    'Return Reminders — Never miss a return window again',
    'Warranty Tracking — Keep track of all your warranty periods'
  ];

  const retailerComparison = [
    'Digital Receipt Generation — Create and send digital receipts instantly',
    'Analytics Dashboard — Track sales and customer behavior',
    'Customer Engagement — Direct communication channel with customers',
    'Easy Integration — Seamless integration with existing POS systems'
  ];

  return (
    <section id="solution" className="w-full pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            One Platform, Two Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Reciptor provides specialized solutions for both everyday users and retailers, streamlining the receipt management process for everyone involved.
          </p>
        </motion.div>

        {/* Main Feature Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8">
          {/* Left Column: For Users */}
          <motion.div 
            className="bg-white rounded-xl p-8 shadow-md border border-gray-100"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={sectionVariants}
          >
            {/* Title with Icon */}
            <div className="flex justify-center items-center mb-2">
              <User className="h-6 w-6 text-[#FF3B30]" />
            </div>
            
            <h3 className="text-xl font-bold text-center text-gray-800 mb-2">For Users</h3>
            
            {/* Subtitle */}
            <p className="text-sm text-center text-gray-500 mb-8">
              Personal Receipt Management
            </p>
            
            {/* Feature List */}
            <div className="space-y-6 mb-8">
              {userFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  custom={index}
                  variants={itemVariants}
                  className="flex items-start"
                >
                  <div className="mt-1 flex-shrink-0 mr-3">
                    {feature.icon}
                  </div>
                  <div>
                    <h5 className="text-md font-semibold text-gray-800 mb-1">{feature.title}</h5>
                    <p className="text-xs text-gray-500">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* CTA Button */}
            <motion.button
              className="w-full py-3 px-6 border border-[#FF3B30] text-[#FF3B30] font-medium rounded-full"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              Perfect for Personal Use
            </motion.button>
          </motion.div>
          
          {/* Right Column: For Retailers */}
          <motion.div 
            className="bg-white rounded-xl p-8 shadow-md border border-gray-100"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={sectionVariants}
          >
            {/* Title with Icon */}
            <div className="flex justify-center items-center mb-2">
              <Store className="h-6 w-6 text-[#FF3B30]" />
            </div>
            
            <h3 className="text-xl font-bold text-center text-gray-800 mb-2">For Retailers</h3>
            
            {/* Subtitle */}
            <p className="text-sm text-center text-gray-500 mb-8">
              Business Receipt Management
            </p>
            
            {/* Feature List */}
            <div className="space-y-6 mb-8">
              {retailerFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  custom={index}
                  variants={itemVariants}
                  className="flex items-start"
                >
                  <div className="mt-1 flex-shrink-0 mr-3">
                    {feature.icon}
                  </div>
                  <div>
                    <h5 className="text-md font-semibold text-gray-800 mb-1">{feature.title}</h5>
                    <p className="text-xs text-gray-500">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* CTA Button */}
            <motion.button
              className="w-full py-3 px-6 border border-[#FF3B30] text-[#FF3B30] font-medium rounded-full"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              Ideal for Businesses
            </motion.button>
          </motion.div>
        </div>
        
        {/* Feature Comparison Section */}
        <motion.div
          className="bg-white rounded-xl p-8 shadow-md border border-gray-100 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center items-center mb-6">
            <CheckCircle className="h-5 w-5 text-[#FF3B30] mr-2" />
            <h3 className="text-xl font-bold text-gray-800">Feature Comparison</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* User Comparison Card */}
            <motion.div 
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h4 className="font-medium text-lg text-gray-800 mb-6 flex items-center justify-center">
                <User className="h-5 w-5 text-[#FF3B30] mr-2" />
                For Users
              </h4>
              
              <ul className="space-y-4">
                {userComparison.map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.3,
                      delay: 0.2 + (index * 0.1)
                    }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            {/* Retailer Comparison Card */}
            <motion.div 
              className="bg-gray-50 rounded-xl p-6 border border-gray-200 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <h4 className="font-medium text-lg text-gray-800 mb-6 flex items-center justify-center">
                <Store className="h-5 w-5 text-[#FF3B30] mr-2" />
                For Retailers
              </h4>
              
              <ul className="space-y-4">
                {retailerComparison.map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.3,
                      delay: 0.2 + (index * 0.1)
                    }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-600">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection; 