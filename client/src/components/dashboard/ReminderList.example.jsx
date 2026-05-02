import React from 'react';
import ReminderList from './ReminderList';

/**
 * Example usage of the ReminderList component
 * Demonstrates various reminder types, priorities, and due date states
 */
const ReminderListExample = () => {
  // Sample reminder data
  const reminders = [
    {
      id: '1',
      subject: 'Submit Math Assignment',
      type: 'assignment',
      priority: 'high',
      dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday (overdue)
    },
    {
      id: '2',
      subject: 'Physics Exam Preparation',
      type: 'exam',
      priority: 'high',
      dueDate: new Date().toISOString(), // Today
    },
    {
      id: '3',
      subject: 'Read Chapter 5 - Biology',
      type: 'reading',
      priority: 'medium',
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow (due soon)
    },
    {
      id: '4',
      subject: 'Review Chemistry Notes',
      type: 'note',
      priority: 'low',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
    },
    {
      id: '5',
      subject: 'Team Meeting',
      type: 'general',
      priority: 'medium',
      dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days from now
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Reminder List Examples
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Enhanced reminder list with priority indicators, due date highlighting, 
          icons, and hover effects.
        </p>
      </div>

      {/* Example 1: Full reminder list */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Full Reminder List
        </h3>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
          <ReminderList items={reminders} />
        </div>
      </div>

      {/* Example 2: High priority only */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          High Priority Reminders
        </h3>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
          <ReminderList 
            items={reminders.filter(r => r.priority === 'high')} 
          />
        </div>
      </div>

      {/* Example 3: Empty state */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Empty State
        </h3>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
          <ReminderList items={[]} />
        </div>
      </div>

      {/* Example 4: Without due dates */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          Reminders Without Due Dates
        </h3>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
          <ReminderList 
            items={[
              {
                id: '6',
                subject: 'Review study materials',
                type: 'note',
                priority: 'low',
              },
              {
                id: '7',
                subject: 'Practice problems',
                type: 'assignment',
                priority: 'medium',
              },
            ]} 
          />
        </div>
      </div>

      {/* Feature highlights */}
      <div className="bg-brand-50 dark:bg-brand-900/20 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-brand-900 dark:text-brand-100 mb-3">
          Features
        </h3>
        <ul className="space-y-2 text-sm text-brand-800 dark:text-brand-200">
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Priority badges with color coding (High: Red, Medium: Yellow, Low: Blue)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Due date highlighting (Overdue: Red border, Due Today/Soon: Yellow border)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Type-specific icons (Assignment, Exam, Reading, Note, General)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Smooth hover effects with scale and slide animations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Staggered entrance animations for list items</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Dark mode support with proper contrast</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-600 dark:text-brand-400">✓</span>
            <span>Empty state with helpful message</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ReminderListExample;
