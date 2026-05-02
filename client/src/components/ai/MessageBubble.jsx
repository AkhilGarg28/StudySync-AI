import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, User, Bot } from 'lucide-react';
import { timeAgo } from '../../utils/formatDate';
import { cn } from '../../utils/cn';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * MessageBubble Component
 * 
 * Displays chat messages with distinct styling for user vs AI messages.
 * Supports markdown rendering, syntax highlighting, and code copying.
 * 
 * Validates: Requirements 4.1, 4.3, 4.7, 4.8, 4.9
 */
const MessageBubble = ({ message }) => {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [copiedCode, setCopiedCode] = useState(null);

  const isUser = message?.role === 'user';
  const isAI = message?.role === 'assistant' || message?.role === 'ai';

  // Handle code copy
  const handleCopyCode = async (code, index) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(index);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  // Animation variants for message entrance
  const messageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 25,
      },
    },
  };

  // Disable animations if user prefers reduced motion
  const animationProps = prefersReducedMotion
    ? {}
    : {
        initial: 'hidden',
        animate: 'visible',
        variants: messageVariants,
      };

  return (
    <motion.div
      {...animationProps}
      className={cn(
        'flex gap-3 mb-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {/* AI Avatar */}
      {isAI && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-md">
            <Bot className="w-5 h-5 text-white" />
          </div>
        </div>
      )}

      {/* Message Content */}
      <div
        className={cn(
          'max-w-[80%] md:max-w-[70%]',
          isUser && 'order-first'
        )}
      >
        {/* Message Bubble */}
        <div
          className={cn(
            'rounded-2xl px-4 py-3 shadow-sm',
            isUser
              ? 'bg-brand-500 text-white rounded-tr-sm'
              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 rounded-tl-sm'
          )}
        >
          {/* Render markdown for AI messages, plain text for user */}
          {isAI ? (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown
                components={{
                  // Custom code block renderer with syntax highlighting
                  code({ node, inline, className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    const codeString = String(children).replace(/\n$/, '');
                    const codeIndex = `${message.id}-${codeString.substring(0, 20)}`;

                    return !inline && match ? (
                      <div className="relative group my-4">
                        {/* Language label and copy button */}
                        <div className="flex items-center justify-between bg-gray-900 dark:bg-gray-950 text-gray-300 px-4 py-2 rounded-t-lg text-xs font-mono">
                          <span className="uppercase">{match[1]}</span>
                          <button
                            onClick={() => handleCopyCode(codeString, codeIndex)}
                            className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-gray-800 transition-colors"
                            aria-label="Copy code"
                          >
                            {copiedCode === codeIndex ? (
                              <>
                                <Check className="w-4 h-4 text-green-400" />
                                <span className="text-green-400">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        {/* Syntax highlighted code */}
                        <SyntaxHighlighter
                          style={theme === 'dark' ? oneDark : oneLight}
                          language={match[1]}
                          PreTag="div"
                          className="!mt-0 !rounded-t-none !rounded-b-lg"
                          {...props}
                        >
                          {codeString}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code
                        className={cn(
                          'bg-gray-100 dark:bg-gray-900 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded text-sm font-mono',
                          className
                        )}
                        {...props}
                      >
                        {children}
                      </code>
                    );
                  },
                  // Style other markdown elements
                  p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal list-inside mb-2 space-y-1">{children}</ol>,
                  li: ({ children }) => <li className="ml-2">{children}</li>,
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      {children}
                    </a>
                  ),
                  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
                  em: ({ children }) => <em className="italic">{children}</em>,
                  h1: ({ children }) => <h1 className="text-xl font-bold mb-2 mt-4 first:mt-0">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-lg font-bold mb-2 mt-3 first:mt-0">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-base font-bold mb-2 mt-2 first:mt-0">{children}</h3>,
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-gray-300 dark:border-gray-600 pl-4 italic my-2">
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {message?.content || ''}
              </ReactMarkdown>
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
              {message?.content || ''}
            </p>
          )}
        </div>

        {/* Timestamp */}
        <div
          className={cn(
            'flex items-center gap-1.5 mt-1.5 px-2',
            isUser ? 'justify-end' : 'justify-start'
          )}
        >
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {message?.timestamp ? timeAgo(message.timestamp) : 'Just now'}
          </span>
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 flex items-center justify-center shadow-md">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default MessageBubble;
