import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, 
  BookOpen, 
  Brain, 
  FileText, 
  HelpCircle,
  Sparkles 
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { hoverScale, tapScale } from '../../utils/animations';

/**
 * Enhanced QuickPrompts Component
 * 
 * Displays interactive prompt chips with icons, hover animations, and responsive layout.
 * 
 * Validates: Requirements 4.4, 12.2, 12.6
 */

// Icon mapping for different prompt types
const getPromptIcon = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();
  
  if (lowerPrompt.includes('explain') || lowerPrompt.includes('what')) {
    return HelpCircle;
  }
  if (lowerPrompt.includes('study') || lowerPrompt.includes('plan')) {
    return BookOpen;
  }
  if (lowerPrompt.includes('quiz') || lowerPrompt.includes('test')) {
    return Brain;
  }
  if (lowerPrompt.includes('summary') || lowerPrompt.includes('summarize')) {
    return FileText;
  }
  if (lowerPrompt.includes('idea') || lowerPrompt.includes('suggest')) {
    return Lightbulb;
  }
  
  return Sparkles;
};

const QuickPrompts = ({ 
  prompts = [], 
  onPick,
  className 
}) => {
  if (prompts.length === 0) return null;

  return (
    <div 
      className={cn(
        'flex flex-wrap gap-2',
        className
      )}
      role="list"
      aria-label="Quick prompt suggestions"
    >
      {prompts.map((prompt, index) => {
        const Icon = getPromptIcon(prompt);
        
        return (
          <motion.button
            key={`${prompt}-${index}`}
            onClick={() => onPick?.(prompt)}
            className={cn(
              'inline-flex items-center gap-2',
              'px-4 py-2 rounded-full',
              'text-sm font-medium',
              'bg-brand-50 dark:bg-brand-900/20',
              'text-brand-700 dark:text-brand-300',
              'border border-brand-200 dark:border-brand-800',
              'hover:bg-brand-100 dark:hover:bg-brand-900/30',
              'hover:border-brand-300 dark:hover:border-brand-700',
              'transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
              'dark:focus:ring-offset-gray-900',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
            whileHover={hoverScale}
            whileTap={tapScale}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: index * 0.05,
              type: 'spring',
              stiffness: 400,
              damping: 25
            }}
            role="listitem"
            aria-label={`Quick prompt: ${prompt}`}
          >
            <Icon className="w-4 h-4" aria-hidden="true" />
            <span>{prompt}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

QuickPrompts.displayName = 'QuickPrompts';

export default QuickPrompts;
