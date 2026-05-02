import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import MessageBubble from './MessageBubble';
import EmptyState from '../ui/EmptyState';
import { MessageSquare, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Enhanced ChatWindow Component
 * 
 * Displays a list of chat messages with typing indicators, smooth scrolling,
 * credit balance display, and empty state handling.
 * 
 * Validates: Requirements 4.2, 4.5, 4.6, 15.7
 */
const ChatWindow = ({ 
  messages = [], 
  isTyping = false,
  creditBalance = null,
  autoScroll = true,
  className,
}) => {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (autoScroll && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'end',
      });
    }
  }, [messages, isTyping, autoScroll]);

  // Typing indicator component
  const TypingIndicator = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center gap-2 px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-2xl max-w-[80px] w-fit"
    >
      <div className="flex gap-1">
        <motion.div
          className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
        />
        <motion.div
          className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
        />
        <motion.div
          className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
        />
      </div>
    </motion.div>
  );

  // Credit balance indicator
  const CreditBalanceIndicator = () => {
    if (creditBalance === null) return null;

    const isLow = creditBalance < 10;
    const isCritical = creditBalance < 5;

    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium',
          'border backdrop-blur-sm',
          isCritical && 'bg-error-50 dark:bg-error-900/20 border-error-200 dark:border-error-800 text-error-700 dark:text-error-400',
          isLow && !isCritical && 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800 text-warning-700 dark:text-warning-400',
          !isLow && 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-400'
        )}
      >
        <Sparkles className="w-4 h-4" />
        <span>{creditBalance} credits</span>
        {isCritical && <span className="text-xs">(Low!)</span>}
      </motion.div>
    );
  };

  // Empty state when no messages
  if (messages.length === 0) {
    return (
      <div className={cn('flex flex-col h-full', className)}>
        {creditBalance !== null && (
          <div className="flex justify-end p-4 border-b border-gray-200 dark:border-gray-700">
            <CreditBalanceIndicator />
          </div>
        )}
        <EmptyState
          icon={<MessageSquare className="w-16 h-16 text-brand-400" />}
          title="Start a conversation"
          description="Ask me anything about your studies. I'm here to help you learn better!"
          className="flex-1"
        />
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Credit balance header */}
      {creditBalance !== null && (
        <div className="flex justify-end p-4 border-b border-gray-200 dark:border-gray-700">
          <CreditBalanceIndicator />
        </div>
      )}

      {/* Messages container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
        {messages.map((message, index) => (
          <MessageBubble
            key={message.id || index}
            message={{
              id: message.id || `msg-${index}`,
              role: message.role,
              content: message.content,
              timestamp: message.timestamp || new Date(),
            }}
          />
        ))}

        {/* Typing indicator */}
        {isTyping && <TypingIndicator />}

        {/* Scroll anchor */}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

ChatWindow.displayName = 'ChatWindow';

export default ChatWindow;
