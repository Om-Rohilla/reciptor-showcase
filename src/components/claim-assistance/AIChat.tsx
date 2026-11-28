'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { AIChat as AIChatProps, Message } from '@/types/claims';

export const AIChat = ({ messages, onSendMessage, isTyping }: AIChatProps) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      {/* AI Status */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-sm text-gray-600 dark:text-gray-300">AI Assistant Online</span>
      </div>

      {/* Chat Messages */}
      <div className="space-y-4 h-[400px] overflow-y-auto mb-4 p-2">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`
                  max-w-[80%] rounded-lg p-3
                  ${message.type === 'user' 
                    ? 'bg-[#FF3B30] text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'}
                `}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex gap-1 items-center text-gray-500 dark:text-gray-400"
            >
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-100" />
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-200" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Message Input */}
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 rounded-lg border dark:border-gray-600 p-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
        <button
          type="submit"
          className="bg-[#FF3B30] text-white rounded-lg px-4 hover:bg-[#FF6B5B] transition-colors"
          disabled={!input.trim()}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}; 