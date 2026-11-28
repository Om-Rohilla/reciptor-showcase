'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Copy,
  CheckCircle,
  FileText,
  Bot,
  Loader2,
  Mail,
  Upload,
  ArrowLeft,
  Edit2,
} from 'lucide-react';
import Image from 'next/image';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  preview?: string;
}

interface AIClaimAssistantProps {
  onClose: () => void;
}

interface Step {
  id: 'description' | 'requirements' | 'upload' | 'review';
  title: string;
}

const steps: Step[] = [
  { id: 'description', title: 'Describe Issue' },
  { id: 'requirements', title: 'AI Analysis' },
  { id: 'upload', title: 'Upload Documents' },
  { id: 'review', title: 'Review & Send' },
];

export function AIClaimAssistant({ onClose }: AIClaimAssistantProps) {
  const [currentStep, setCurrentStep] = useState<Step['id']>('description');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isMessageCopied, setIsMessageCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  const analyzeWithAI = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: description,
          mode: 'analyze',
        }),
      });
      const data = await res.json();
      if (data.error) {
        setAiResponse(`Sorry, I couldn't analyze your issue right now: ${data.error}`);
      } else {
        setAiResponse(data.reply);
      }
    } catch {
      setAiResponse('Unable to reach AI assistant. Please check your connection and try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDescriptionSubmit = async () => {
    setCurrentStep('requirements');
    await analyzeWithAI();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []).map(file => ({
      id: Math.random().toString(36).substring(7),
      name: file.name,
      type: file.type,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
    }));
    setFiles([...files, ...uploadedFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(file => file.id !== id));
  };

  const [isGenerating, setIsGenerating] = useState(false);

  const generateMessage = async () => {
    setIsGenerating(true);
    setCurrentStep('review');

    try {
      const context = `Uploaded documents: ${files.map(f => f.name).join(', ')}`;
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Write a warranty claim message for this issue:\n\n${description}\n\nDocuments I have: ${files.map(f => f.name).join(', ')}`,
          mode: 'generate',
          context,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setGeneratedMessage(`Dear Support Team,\n\nI am writing to report an issue with my product.\n\nIssue Description:\n${description}\n\nI have attached the following supporting documents:\n${files.map(f => `- ${f.name}`).join('\n')}\n\nPlease review my case and advise on the next steps.\n\nThank you for your assistance.`);
      } else {
        setGeneratedMessage(data.reply);
      }
    } catch {
      setGeneratedMessage(`Dear Support Team,\n\nI am writing to report an issue with my product.\n\nIssue Description:\n${description}\n\nI have attached the following supporting documents:\n${files.map(f => `- ${f.name}`).join('\n')}\n\nPlease review my case and advise on the next steps.\n\nThank you for your assistance.`);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedMessage);
    setIsMessageCopied(true);
    setTimeout(() => setIsMessageCopied(false), 2000);
  };

  const sendEmail = () => {
    const subject = encodeURIComponent('Product Support Request');
    const body = encodeURIComponent(generatedMessage);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="w-6 h-6 text-[#FF3B30]" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                AI Claim Assistant
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="mt-6 mb-2">
            <div className="flex items-center justify-between relative">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className="flex flex-col items-center relative z-10"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      index <= currentStepIndex
                        ? 'border-[#FF3B30] bg-[#FF3B30] text-white'
                        : 'border-gray-300 dark:border-gray-700 text-gray-400'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span className="mt-2 text-xs font-medium text-gray-600 dark:text-gray-400">
                    {step.title}
                  </span>
                </div>
              ))}
              {/* Progress Bar */}
              <div className="absolute top-4 left-0 h-0.5 bg-gray-200 dark:bg-gray-700 w-full -z-10" />
              <div
                className="absolute top-4 left-0 h-0.5 bg-[#FF3B30] -z-10 transition-all duration-300"
                style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {currentStep === 'description' && (
            <motion.div
              key="description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Describe Your Issue
                </h3>
                <p className="text-gray-500">
                  Tell us what's wrong with your product in your own words
                </p>
              </div>

              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="E.g., My headphones stopped working after 2 weeks of use. There's no sound coming from the left ear..."
                  className="w-full h-40 pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20 resize-none"
                />
              </div>

              <button
                onClick={handleDescriptionSubmit}
                disabled={!description.trim()}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#FF3B30] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#FF3B30]/90 transition-colors"
              >
                Continue
                <Send className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {currentStep === 'requirements' && (
            <motion.div
              key="requirements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {isProcessing ? (
                <div className="text-center py-12">
                  <Loader2 className="w-8 h-8 text-[#FF3B30] animate-spin mx-auto" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                    Analyzing Your Issue
                  </h3>
                  <p className="mt-2 text-gray-500">
                    Our AI is reviewing your description to determine what's needed...
                  </p>
                </div>
              ) : (
                <>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <Bot className="w-6 h-6 text-[#FF3B30] mt-1" />
                      <div className="space-y-2">
                        <p className="text-gray-900 dark:text-white whitespace-pre-line">
                          {aiResponse}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setCurrentStep('description')}
                      className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      onClick={() => setCurrentStep('upload')}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#FF3B30] text-white rounded-xl hover:bg-[#FF3B30]/90 transition-colors"
                    >
                      Continue to Upload
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}

          {currentStep === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Upload Required Documents
                </h3>
                <p className="text-gray-500">
                  Please provide the documents mentioned in the previous step
                </p>
              </div>

              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-8">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  <Upload className="w-10 h-10 text-gray-400 mb-4" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Drop files here or click to upload
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    Supports images, PDFs, and documents
                  </span>
                </label>
              </div>

              {files.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {files.map(file => (
                    <div
                      key={file.id}
                      className="relative bg-gray-50 dark:bg-gray-800 rounded-xl p-4"
                    >
                      <button
                        onClick={() => removeFile(file.id)}
                        className="absolute top-2 right-2 p-1 bg-white dark:bg-gray-700 rounded-full shadow-sm"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-3">
                        {file.preview ? (
                          <Image
                            src={file.preview}
                            alt={file.name}
                            width={48}
                            height={48}
                            className="rounded-lg object-cover"
                          />
                        ) : (
                          <FileText className="w-12 h-12 text-gray-400" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {file.type}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentStep('requirements')}
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={generateMessage}
                  disabled={files.length === 0}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#FF3B30] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#FF3B30]/90 transition-colors"
                >
                  Generate Message
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {currentStep === 'review' && (
            <motion.div
              key="review"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {isGenerating ? (
                <div className="text-center py-12">
                  <Loader2 className="w-8 h-8 text-[#FF3B30] animate-spin mx-auto" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                    Crafting Your Message
                  </h3>
                  <p className="mt-2 text-gray-500">
                    AI is writing a professional claim message for you...
                  </p>
                </div>
              ) : (
              <>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Review Your Message
                </h3>
                <p className="text-gray-500">
                  AI-generated message ready. Review, edit, or send it.
                </p>
              </div>

              <div className="relative bg-gray-50 dark:bg-gray-800 rounded-xl p-6">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {isEditing ? (
                  <textarea
                    value={generatedMessage}
                    onChange={(e) => setGeneratedMessage(e.target.value)}
                    className="w-full h-64 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF3B30]/20 font-mono text-sm"
                  />
                ) : (
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300 font-mono">
                    {generatedMessage}
                  </pre>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentStep('upload')}
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={copyToClipboard}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  {isMessageCopied ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Message
                    </>
                  )}
                </button>
                <button
                  onClick={sendEmail}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#FF3B30] text-white rounded-xl hover:bg-[#FF3B30]/90 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </button>
              </div>
              </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
} 