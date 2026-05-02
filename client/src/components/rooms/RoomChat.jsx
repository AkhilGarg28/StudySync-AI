import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../../utils/cn';

/**
 * Enhanced RoomChat component for study room messaging
 * 
 * @param {Object} props
 * @param {Array} props.messages - Array of message objects
 * @param {string} props.messages[].id - Message ID
 * @param {string} props.messages[].userId - User ID
 * @param {string} props.messages[].userName - User name
 * @param {string} props.messages[].text - Message text
 * @param {Date|string} props.messages[].timestamp - Message timestamp
 * @param {string} props.messages[].userColor - User color for identification
 * @param {Object} props.messages[].reaction - Optional reaction object
 * @param {string} props.currentUserId - Current user's ID for highlighting own messages
 * @param {Function} props.onReact - Callback for adding reactions (optional)
 */
const RoomChat = ({ 
  messages = [], 
  currentUserId,
  onReact 
}) => {
  const chatEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages]);

  // User color palette for consistent identification
  const userColors = [
    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  ];

  // Get user color based on userId hash
  const getUserColor = (userId) => {
    if (!userId) return userColors[0];
    const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return userColors[hash % userColors.length];
  };

  // Format timestamp
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return '';
    try {
      const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
      return formatDistanceToNow(date, { addSuffix: true });
    } catch (error) {
      return '';
    }
  };

  if (messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-center py-8">
        <div className="text-gray-500 dark:text-gray-400">
          <p className="text-sm">No messages yet</p>
          <p className="text-xs mt-1">Be the first to say hello!</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={chatContainerRef}
      className="flex flex-col space-y-3 overflow-y-auto h-full p-4 scroll-smooth"
    >
      {messages.map((message, index) => {
        const { id, userId, userName, text, timestamp, userColor, reaction } = message;
        const isOwnMessage = userId === currentUserId;
        const colorClass = userColor || getUserColor(userId);

        return (
          <motion.div
            key={id || index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'flex flex-col',
              isOwnMessage ? 'items-end' : 'items-start'
            )}
          >
            {/* Message bubble */}
            <div
              className={cn(
                'max-w-[80%] rounded-lg px-3 py-2 shadow-sm',
                isOwnMessage
                  ? 'bg-brand-600 text-white'
                  : colorClass
              )}
            >
              {/* User name (only for others' messages) */}
              {!isOwnMessage && (
                <div className="text-xs font-semibold mb-1 opacity-90">
                  {userName || 'Anonymous'}
                </div>
              )}

              {/* Message text */}
              <div className="text-sm break-words whitespace-pre-wrap">
                {text}
              </div>

              {/* Reaction (if present) */}
              {reaction && (
                <div className="mt-1 text-xs opacity-75">
                  {reaction.emoji} {reaction.count > 1 && reaction.count}
                </div>
              )}
            </div>

            {/* Timestamp */}
            {timestamp && (
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 px-1">
                {formatTimestamp(timestamp)}
              </div>
            )}
          </motion.div>
        );
      })}

      {/* Scroll anchor */}
      <div ref={chatEndRef} />
    </div>
  );
};

export default RoomChat;
