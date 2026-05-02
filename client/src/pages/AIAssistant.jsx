import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { chatWithAI } from '../services/ai.service';
import toast from 'react-hot-toast';
import ChatWindow from '../components/ai/ChatWindow';
import QuickPrompts from '../components/ai/QuickPrompts';
import Skeleton from '../components/ui/Skeleton';
import { pageVariants, pageTransition } from '../utils/animations';
import { cn } from '../utils/cn';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    { 
      id: 'welcome',
      role: 'assistant', 
      content: 'Hi! I\'m your AI study assistant. Ask me anything about your studies, and I\'ll help you learn better!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Mock credit balance - in real app, this would come from user context
  const [creditBalance] = useState(42);

  // Quick prompt suggestions
  const quickPrompts = [
    'Explain this concept',
    'Create a study plan',
    'Generate a quiz',
    'Summarize my notes',
    'Suggest study tips'
  ];

  const send = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setIsTyping(true);

    try {
      const { data } = await chatWithAI([...messages, userMessage]);
      
      const aiMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.data.reply,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      toast.error('AI is currently unavailable. Please try again later.');
      
      // Remove the user message if AI fails
      setMessages((prev) => prev.filter(m => m.id !== userMessage.id));
    } finally {
      setLoading(false);
      setIsTyping(false);
    }
  };

  const handleQuickPrompt = (prompt) => {
    setInput(prompt);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <motion.div
      className="flex flex-col h-full max-w-5xl mx-auto"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
          AI Study Assistant
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Get instant help with your studies, explanations, and personalized learning support
        </p>
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Try asking:
          </p>
          <QuickPrompts prompts={quickPrompts} onPick={handleQuickPrompt} />
        </motion.div>
      )}

      {/* Chat Window */}
      <div className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden flex flex-col min-h-0">
        <ChatWindow 
          messages={messages}
          isTyping={isTyping}
          creditBalance={creditBalance}
          autoScroll={true}
          className="flex-1"
        />

        {/* Input Area */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask StudySync AI anything..."
              rows={1}
              className={cn(
                'flex-1 resize-none',
                'px-4 py-3 rounded-lg',
                'border border-gray-300 dark:border-gray-600',
                'bg-white dark:bg-gray-800',
                'text-gray-900 dark:text-white',
                'placeholder-gray-500 dark:placeholder-gray-400',
                'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
                'transition-shadow duration-200',
                'text-sm sm:text-base',
                'max-h-32 overflow-y-auto'
              )}
              disabled={loading}
              aria-label="Message input"
            />
            <button
              onClick={send}
              disabled={loading || !input.trim()}
              className={cn(
                'px-4 py-3 rounded-lg',
                'bg-brand-600 hover:bg-brand-700',
                'text-white font-medium',
                'transition-colors duration-200',
                'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
                'dark:focus:ring-offset-gray-900',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'flex items-center gap-2',
                'text-sm sm:text-base'
              )}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
          
          {/* Helper text */}
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AIAssistant;
