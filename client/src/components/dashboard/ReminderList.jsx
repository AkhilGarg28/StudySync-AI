import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Calendar, 
  BookOpen, 
  FileText, 
  Clock,
  AlertCircle 
} from 'lucide-react';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';
import { containerVariants, itemVariants } from '../../utils/animations';

/**
 * ReminderList component displays a list of reminders with priority indicators,
 * due date highlighting, icons, and hover effects
 * 
 * Validates: Requirements 3.5, 20.1
 * 
 * @param {Object} props
 * @param {Array} props.items - Array of reminder objects
 * @param {string} props.items[].id - Unique identifier
 * @param {string} props.items[].subject - Reminder subject/title
 * @param {string} props.items[].message - Reminder message (fallback if no subject)
 * @param {string} props.items[].type - Reminder type (assignment, exam, reading, note, general)
 * @param {string} props.items[].priority - Priority level (high, medium, low)
 * @param {Date|string} props.items[].dueDate - Due date for the reminder
 * @param {string} props.className - Additional CSS classes
 */
const ReminderList = ({ items = [], className }) => {
  // Icon mapping for different reminder types
  const getTypeIcon = (type) => {
    const iconMap = {
      assignment: FileText,
      exam: BookOpen,
      reading: BookOpen,
      note: Bell,
      general: Bell,
    };
    const Icon = iconMap[type] || Bell;
    return <Icon className="w-4 h-4" />;
  };

  // Get priority badge variant
  const getPriorityVariant = (priority) => {
    const variantMap = {
      high: 'error',
      medium: 'warning',
      low: 'info',
    };
    return variantMap[priority] || 'default';
  };

  // Get priority label
  const getPriorityLabel = (priority) => {
    const labelMap = {
      high: 'High',
      medium: 'Medium',
      low: 'Low',
    };
    return labelMap[priority] || 'Normal';
  };

  // Calculate due date status
  const getDueDateStatus = (dueDate) => {
    if (!dueDate) return null;
    
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { status: 'overdue', label: 'Overdue', variant: 'error' };
    } else if (diffDays === 0) {
      return { status: 'today', label: 'Due Today', variant: 'warning' };
    } else if (diffDays <= 2) {
      return { status: 'soon', label: 'Due Soon', variant: 'warning' };
    } else {
      return { status: 'upcoming', label: formatDueDate(due), variant: 'default' };
    }
  };

  // Format due date for display
  const formatDueDate = (date) => {
    const due = new Date(date);
    const now = new Date();
    const diffDays = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

    if (diffDays <= 7) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    }

    return due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Empty state
  if (items.length === 0) {
    return (
      <div className={cn('text-center py-8', className)}>
        <Bell className="w-12 h-12 mx-auto text-gray-300 dark:text-gray-600 mb-3" />
        <p className="text-sm text-gray-500 dark:text-gray-400">No reminders</p>
      </div>
    );
  }

  return (
    <motion.div
      className={cn('space-y-2', className)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((reminder, index) => {
        const dueDateStatus = getDueDateStatus(reminder.dueDate);
        
        return (
          <motion.div
            key={reminder.id || index}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02, 
              x: 4,
              transition: { type: 'spring', stiffness: 400 } 
            }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'group relative rounded-lg p-3 transition-all duration-200',
              'bg-white dark:bg-gray-800',
              'border border-gray-200 dark:border-gray-700',
              'hover:shadow-md hover:border-brand-300 dark:hover:border-brand-600',
              'cursor-pointer',
              // Due date highlighting
              dueDateStatus?.status === 'overdue' && 'border-l-4 border-l-error-500',
              dueDateStatus?.status === 'today' && 'border-l-4 border-l-warning-500',
              dueDateStatus?.status === 'soon' && 'border-l-4 border-l-warning-400'
            )}
          >
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className={cn(
                'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center',
                'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400',
                'group-hover:bg-brand-100 dark:group-hover:bg-brand-900/30',
                'transition-colors duration-200'
              )}>
                {getTypeIcon(reminder.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-1">
                    {reminder.subject || reminder.message}
                  </h4>
                  
                  {/* Priority Badge */}
                  {reminder.priority && (
                    <Badge 
                      variant={getPriorityVariant(reminder.priority)} 
                      size="sm"
                    >
                      {getPriorityLabel(reminder.priority)}
                    </Badge>
                  )}
                </div>

                {/* Due Date */}
                {dueDateStatus && (
                  <div className="flex items-center gap-1.5 mt-1">
                    {dueDateStatus.status === 'overdue' ? (
                      <AlertCircle className="w-3.5 h-3.5 text-error-500" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
                    )}
                    <span className={cn(
                      'text-xs font-medium',
                      dueDateStatus.status === 'overdue' && 'text-error-600 dark:text-error-400',
                      dueDateStatus.status === 'today' && 'text-warning-600 dark:text-warning-400',
                      dueDateStatus.status === 'soon' && 'text-warning-600 dark:text-warning-400',
                      dueDateStatus.status === 'upcoming' && 'text-gray-500 dark:text-gray-400'
                    )}>
                      {dueDateStatus.label}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

ReminderList.displayName = 'ReminderList';

export default ReminderList;
