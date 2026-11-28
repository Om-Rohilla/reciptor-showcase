'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { formatCurrency } from '@/lib/utils';
import { 
  Zap, 
  Clock, 
  Shield, 
  Search, 
  Copy, 
  RefreshCw, 
  CheckCircle, 
  ArrowRight, 
  LockIcon, 
  ScanLine, 
  Bell, 
  Brain,
  Database,
  FileText
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export const FeaturesSection = () => {
  const router = useRouter();
  
  // Refs for scroll animations
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  
  // Check if elements are in view
  const card1IsInView = useInView(card1Ref, { once: true, amount: 0.5 });
  const card2IsInView = useInView(card2Ref, { once: true, amount: 0.5 });
  const card3IsInView = useInView(card3Ref, { once: true, amount: 0.5 });
  
  // Simulated authentication state - in a real app, this would come from your auth context
  const [isSignedIn, setIsSignedIn] = useState(false);
  
  // Claim assistant state
  const [claimState, setClaimState] = useState<'preview' | 'input' | 'processing' | 'result'>('preview');
  const [userInput, setUserInput] = useState('My smartphone screen has developed dead pixels in the top corner...');
  const [copied, setCopied] = useState(false);

  // Feature items data for vertical stacked list 
  const mainFeatures = [
    {
      icon: <Zap className="h-6 w-6 text-[#FF3B30]" />,
      title: 'Smart Recognition',
      description: 'Our AI automatically extracts all important details from your receipts, so you don\'t have to manually enter any data.'
    },
    {
      icon: <Clock className="h-6 w-6 text-[#FF3B30]" />,
      title: 'Timely Reminders',
      description: 'Get notified before your warranty expires or when you\'re approaching the end of a return window.'
    },
    {
      icon: <Shield className="h-6 w-6 text-[#FF3B30]" />,
      title: 'Secure Storage',
      description: 'Your receipts are stored with bank-level encryption, keeping your purchase history safe and private.'
    },
    {
      icon: <Search className="h-6 w-6 text-[#FF3B30]" />,
      title: 'Powerful Search',
      description: 'Find any receipt instantly with our advanced search that lets you filter by date, store, category, or price.'
    }
  ];

  // Horizontal cards feature data
  const horizontalFeatures = [
    {
      ref: card1Ref,
      isInView: card1IsInView,
      icon: <ScanLine className="h-10 w-10 text-[#FF3B30]" />,
      title: 'Smart Scanning',
      description: 'AI reads printed or digital receipts instantly — no manual uploads needed.'
    },
    {
      ref: card2Ref,
      isInView: card2IsInView,
      icon: <Bell className="h-10 w-10 text-[#FF3B30]" />,
      title: 'Warranty Tracking',
      description: 'Never lose track of how much warranty time is left on your purchases.'
    },
    {
      ref: card3Ref,
      isInView: card3IsInView,
      icon: <Brain className="h-10 w-10 text-[#FF3B30]" />,
      title: 'Intelligent Insights',
      description: 'Get smart suggestions based on your spending, products, and receipt history.'
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.5, 
        delay: i * 0.15,
        ease: [0.25, 0.1, 0.25, 1] 
      }
    })
  };

  // Horizontal card animation variants
  const cardVariants = {
    hidden: { opacity: 0, x: -50, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0, 
      scale: 1,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.6
      }
    }
  };
  
  // Warranty card animation variants
  const warrantyCardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };
  
  const warrantyItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  // Claim form animation variants
  const formVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto',
      transition: { duration: 0.4 }
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.3 }
    }
  };

  // Button animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.03, transition: { duration: 0.1 } },
    tap: { scale: 0.97, transition: { duration: 0.1 } }
  };

  // Process claim handler
  const processClaim = () => {
    if (claimState === 'input' && userInput.trim()) {
      setClaimState('processing');
      
      // Simulate AI processing time
      setTimeout(() => {
        setClaimState('result');
      }, 2500);
    }
  };

  // Reset claim form
  const resetClaimForm = () => {
    setClaimState('input');
    setUserInput('');
    setCopied(false);
  };

  // Copy to clipboard
  const copyToClipboard = () => {
    const claimText = `Dear Gadget Hub India Support,

I am writing regarding my Smartphone XS Pro (Serial: XS928374655) purchased on 01/01/20XX for ${formatCurrency(79999)}. 

The device has developed dead pixels in the top corner of the screen. According to the warranty terms, this defect is covered under section 2.1 of the product warranty for 24 months. I have attached photos of the issue as requested.

Please advise on the next steps for repair or replacement. I can be reached at my registered contact information for any further details you might need.

Thank you for your assistance.

Sincerely,
Om`;
    
    navigator.clipboard.writeText(claimText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Handle the "Try it yourself" button click
  const handleTryItYourself = () => {
    if (isSignedIn) {
      // User is signed in, enable the real functionality
      setClaimState('input');
    } else {
      // User is not signed in, redirect to signup page
      router.push('/auth/signup');
    }
  };

  return (
    <section id="smart-features" className="w-full pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Section Header */}
        <motion.div 
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            AI-Powered Receipt Management
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Never Miss a Warranty Claim Again
          </p>
        </motion.div>

        {/* Two-Column Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-10">
          {/* Left Column: Vertically Stacked Feature Cards */}
          <motion.div 
            className="flex flex-col space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {mainFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                custom={index}
                variants={itemVariants}
                className="flex items-start group"
              >
                <div className="mt-1 flex-shrink-0 mr-4 p-3 bg-red-50 rounded-full transition-all duration-300 group-hover:bg-red-100">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
            
            {/* Smart Features Heading */}
            <motion.div 
              className="pt-4"
              custom={mainFeatures.length}
              variants={itemVariants}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Smart Features</h3>
              <div className="space-y-6">
                {horizontalFeatures.map((feature, index) => (
                  <div key={index} ref={feature.ref} className="w-full">
                    <motion.div 
                      className="bg-white rounded-xl p-5 shadow-md border border-gray-100 transform-gpu"
                      initial="hidden"
                      animate={feature.isInView ? "visible" : "hidden"}
                      variants={cardVariants}
                      custom={index}
                      transition={{ delay: index * 0.2 }}
                    >
                      <div className="flex items-center">
                        <div className="flex-shrink-0 mr-4 p-3 bg-red-50 rounded-full">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-1">{feature.title}</h3>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column: AI Claim Component */}
          <div className="flex justify-center items-center">
            <div className="w-full max-w-md flex flex-col">
              <div
                className="w-full relative mb-8"
              >
                {/* Removed blurry glow effect */}
                
                {/* Warranty Card */}
                <div 
                  className="w-full bg-white border-2 border-[#FF3B30] rounded-xl overflow-hidden shadow-xl font-mono relative z-10"
                >
                  {/* Warranty Active Banner */}
                  <div className="flex justify-between items-center bg-[#FF3B30]/10 py-2 px-4">
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-sm border border-[#FF3B30] mr-2 flex items-center justify-center">
                        <span className="text-[#FF3B30] text-xs">✓</span>
                      </div>
                      <span className="text-[#FF3B30] text-xs font-bold tracking-wider">WARRANTY ACTIVE</span>
                    </div>
                    <span className="text-[#FF3B30] text-xs font-bold tracking-wider">58% REMAINING</span>
                  </div>
                  
                  {/* Store Name */}
                  <div className="text-center py-3 font-bold border-b border-dashed border-gray-300">
                    <div className="text-lg text-gray-900">GADGET HUB INDIA</div>
                    <div className="flex justify-between text-xs mt-1 px-4">
                      <span className="text-gray-800 font-medium">Purchase Date: 01/01/20XX</span>
                      <span className="text-gray-800 font-medium">ORDER #: GHI-20XX-01-01-42789</span>
                    </div>
                  </div>
                  
                  {/* Customer Details */}
                  <div className="p-4 border-b border-dashed border-gray-300">
                    <div className="flex justify-between">
                      <div className="uppercase text-sm font-bold text-gray-900">Customer Details</div>
                      <div className="flex items-center uppercase text-sm text-green-600 font-semibold">
                        <CheckCircle className="h-3 w-3 mr-1" /> VERIFIED
                      </div>
                    </div>
                    <div className="flex justify-between mt-1">
                      <div className="text-sm text-gray-800">Customer Name:</div>
                      <div className="text-sm font-bold text-gray-900">Om</div>
                    </div>
                  </div>
                  
                  {/* Purchased Item */}
                  <div className="p-4 border-b border-dashed border-gray-300">
                    <div className="uppercase text-sm font-bold text-gray-900 mb-2">Purchased Item</div>
                    <div className="flex justify-between">
                      <div className="text-md font-bold text-gray-900">Smartphone XS Pro</div>
                      <div className="text-md font-bold text-gray-900">{formatCurrency(79999)}</div>
                    </div>
                    <div className="text-xs text-gray-700 font-medium mt-1">
                      Model: SM-XS12-PRO • Serial: XS928374655
                    </div>
                  </div>
                  
                  {/* Warranty Status */}
                  <div className="p-4 border-b border-dashed border-gray-300">
                    <div className="uppercase text-sm font-bold text-gray-900 mb-2">Warranty Status</div>
                    <div className="flex justify-between text-xs text-gray-800 font-medium">
                      <span>01/01/20XX</span>
                      <span className="font-bold">TODAY</span>
                      <span>01/01/20XX</span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#FF3B30] rounded-full"
                          style={{ width: "58%" }}
                        ></div>
                      </div>
                      <div className="text-xs text-[#FF3B30] text-center mt-1 font-bold">
                        58% of warranty period remaining
                      </div>
                    </div>
                  </div>
                  
                  {/* AI Claim Assistant */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Shield className="h-4 w-4 text-[#FF3B30] mr-2" />
                        <div className="uppercase text-sm font-bold text-gray-900">
                          AI Warranty Claim Assistant
                        </div>
                      </div>
                    </div>
                    
                    <p className="mt-2 text-xs text-gray-700 font-medium">
                      Describe your issue, and our AI will help you generate a professional warranty claim letter.
                    </p>
                    
                    {/* Preview State (Initial) */}
                    {claimState === 'preview' && (
                      <motion.div 
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="mt-3"
                      >
                        {/* Read-only example input */}
                        <div className="w-full p-2 text-xs border border-gray-300 rounded-md h-20 bg-gray-50 text-gray-700">
                          My smartphone screen has developed dead pixels in the top corner...
                        </div>
                        
                        {/* AI-generated claim preview */}
                        <div className="mt-4">
                          <div className="flex items-center mb-2">
                            <div className="bg-red-100 rounded-full h-5 w-5 flex items-center justify-center mr-2">
                              <span className="text-[#FF3B30] text-xs">AI</span>
                            </div>
                            <span className="text-xs font-bold text-gray-800">AI-Generated Claim:</span>
                          </div>
                          
                          <div className="p-4 bg-white border border-gray-200 rounded-md shadow-sm">
                            <div className="text-xs text-gray-900 leading-relaxed font-mono space-y-3">
                              <p className="font-semibold">Dear Gadget Hub India Support,</p>
                              
                              <p>I am writing regarding my Smartphone XS Pro (Serial: XS928374655) purchased on 01/01/20XX for {formatCurrency(79999)}.</p>
                              
                              <p>The device has developed dead pixels in the top corner of the screen. According to the warranty terms, this defect is covered under section 2.1 of the product warranty for 24 months. I have attached photos of the issue as requested.</p>
                              
                              <p>Please advise on the next steps for repair or replacement. I can be reached at my registered contact information for any further details you might need.</p>
                              
                              <p>Thank you for your assistance.</p>
                              
                              <p>Sincerely,<br/>Om</p>
                            </div>
                          </div>
                          
                          {/* Call to action button */}
                          <motion.button
                            onClick={handleTryItYourself}
                            className="mt-4 bg-[#FF3B30] text-white text-xs py-3 px-4 rounded-md hover:bg-[#E13028] transition-colors duration-200 w-full flex items-center justify-center"
                            variants={buttonVariants}
                            initial="initial"
                            whileHover="hover"
                            whileTap="tap"
                          >
                            <span className="mr-2 font-semibold">Try It Yourself</span>
                            {isSignedIn ? <ArrowRight className="h-3.5 w-3.5" /> : <LockIcon className="h-3.5 w-3.5" />}
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                    
                    {/* Input State */}
                    {claimState === 'input' && (
                      <motion.div 
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="mt-3"
                      >
                        <textarea
                          value={userInput}
                          onChange={(e) => setUserInput(e.target.value)}
                          placeholder="Describe your product issue here..."
                          className="w-full p-2 text-xs border border-gray-300 rounded-md h-20 focus:outline-none focus:ring-1 focus:ring-[#FF3B30] focus:border-[#FF3B30] text-gray-800"
                        />
                        <motion.button
                          onClick={processClaim}
                          className="mt-2 bg-[#FF3B30] text-white text-xs py-3 px-4 rounded-md hover:bg-[#E13028] transition-colors duration-200 w-full font-medium"
                          variants={buttonVariants}
                          initial="initial"
                          whileHover="hover"
                          whileTap="tap"
                        >
                          Generate Warranty Claim
                        </motion.button>
                      </motion.div>
                    )}
                    
                    {/* Processing State */}
                    {claimState === 'processing' && (
                      <motion.div 
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="mt-3 p-4 border border-gray-200 rounded-md"
                      >
                        <div className="flex flex-col items-center justify-center space-y-2">
                          <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-[#FF3B30]"
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 2.5 }}
                            ></motion.div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs font-bold animate-pulse text-gray-800">Generating professional warranty claim...</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    
                    {/* Result State */}
                    {claimState === 'result' && (
                      <motion.div 
                        variants={formVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="mt-3"
                      >
                        <div className="flex items-center mb-2">
                          <div className="bg-red-100 rounded-full h-5 w-5 flex items-center justify-center mr-2">
                            <span className="text-[#FF3B30] text-xs">AI</span>
                          </div>
                          <span className="text-xs font-bold text-gray-800">AI-Generated Claim:</span>
                        </div>
                        
                        <div className="p-4 bg-white border border-gray-200 rounded-md shadow-sm">
                          <div className="text-xs text-gray-900 leading-relaxed font-mono space-y-3">
                            <p className="font-semibold">Dear Gadget Hub India Support,</p>
                            
                            <p>I am writing regarding my Smartphone XS Pro (Serial: XS928374655) purchased on 01/01/20XX for {formatCurrency(79999)}.</p>
                            
                            <p>The device has developed dead pixels in the top corner of the screen. According to the warranty terms, this defect is covered under section 2.1 of the product warranty for 24 months. I have attached photos of the issue as requested.</p>
                            
                            <p>Please advise on the next steps for repair or replacement. I can be reached at my registered contact information for any further details you might need.</p>
                            
                            <p>Thank you for your assistance.</p>
                            
                            <p>Sincerely,<br/>Om</p>
                          </div>
                        </div>
                        
                        <div className="flex space-x-2 mt-3">
                          <motion.button
                            onClick={copyToClipboard}
                            className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs py-2 px-3 rounded transition-colors duration-200 flex-1 font-medium"
                            variants={buttonVariants}
                            initial="initial"
                            whileHover="hover"
                            whileTap="tap"
                          >
                            {copied ? (
                              <>
                                <CheckCircle className="h-3.5 w-3.5 mr-1.5 text-green-500" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 mr-1.5" />
                                <span>Copy to Clipboard</span>
                              </>
                            )}
                          </motion.button>
                          <motion.button
                            onClick={resetClaimForm}
                            className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs py-2 px-3 rounded transition-colors duration-200 font-medium"
                            variants={buttonVariants}
                            initial="initial"
                            whileHover="hover"
                            whileTap="tap"
                          >
                            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                            <span>New Claim</span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection; 