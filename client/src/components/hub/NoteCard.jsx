import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Calendar, Paperclip, Eye } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';
import { hoverLift } from '../../utils/animations';

/**
 * Enhanced NoteCard Component
 * 
 * Displays note information with preview text, tags, metadata, and hover animations.
 * 
 * Validates: Requirements 5.1, 5.6, 12.2, 20.1
 */
const NoteCard = ({ note, onOpen, className }) => {
  if (!note) return null;

  // Format date
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Truncate preview text
  const truncateText = (text, maxLength = 120) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  // Get difficulty badge variant
  const getDifficultyVariant = (difficulty) => {
    const lower = difficulty?.toLowerCase();
    if (lower === 'easy') return 'success';
    if (lower === 'medium') return 'warning';
    if (lower === 'hard') return 'error';
    return 'default';
  };

  return (
    <motion.div
      whileHover={hoverLift}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <Card
        variant="elevated"
        padding="none"
        hoverable
        clickable
        onClick={() => onOpen?.(note)}
        className={cn('overflow-hidden', className)}
      >
        {/* Header with subject and difficulty */}
        <div className="px-4 pt-4 pb-3 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between gap-2 mb-2">
            <Badge variant="brand" size="sm">
              {note.subject || 'General'}
            </Badge>
            {note.difficulty && (
              <Badge 
                variant={getDifficultyVariant(note.difficulty)} 
                size="sm"
              >
                {note.difficulty}
              </Badge>
            )}
          </div>
          
          {/* Topic/Title */}
          <h3 className="font-semibold text-base text-gray-900 dark:text-white line-clamp-2">
            {note.topic || 'Untitled Note'}
          </h3>
        </div>

        {/* Body with preview */}
        <div className="px-4 py-3">
          {note.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
              {truncateText(note.description)}
            </p>
          )}
        </div>

        {/* Footer with metadata */}
        <div className="px-4 pb-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-3">
            {/* Date */}
            {note.createdAt && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatDate(note.createdAt)}</span>
              </div>
            )}
            
            {/* Attachments count */}
            {note.attachments && note.attachments.length > 0 && (
              <div className="flex items-center gap-1">
                <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{note.attachments.length}</span>
              </div>
            )}
          </div>

          {/* Views */}
          {note.views !== undefined && (
            <div className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{note.views}</span>
            </div>
          )}
        </div>

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="px-4 pb-4 pt-2 border-t border-gray-100 dark:border-gray-700">
            <div className="flex flex-wrap gap-1.5">
              {note.tags.slice(0, 3).map((tag, index) => (
                <Badge 
                  key={`${tag}-${index}`} 
                  variant="default" 
                  size="sm"
                >
                  {tag}
                </Badge>
              ))}
              {note.tags.length > 3 && (
                <Badge variant="default" size="sm">
                  +{note.tags.length - 3}
                </Badge>
              )}
            </div>
          </div>
        )}
      </Card>
    </motion.div>
  );
};

NoteCard.displayName = 'NoteCard';

export default NoteCard;
