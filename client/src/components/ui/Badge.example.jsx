import React, { useState } from 'react';
import Badge from './Badge';

/**
 * Badge Component Examples
 * Demonstrates all variants, sizes, and features of the Badge component
 */
const BadgeExamples = () => {
  const [tags, setTags] = useState(['React', 'JavaScript', 'CSS']);

  const handleRemoveTag = (index) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  return (
    <div className="p-8 space-y-8 bg-gray-50 dark:bg-gray-900">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Badge Component Examples</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Badges are used for labels, status indicators, and tags throughout the application.
        </p>
      </div>

      {/* Variants */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Variants</h3>
        <div className="flex flex-wrap gap-3">
          <Badge variant="default">Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="brand">Brand</Badge>
        </div>
      </section>

      {/* Sizes */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Sizes</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Badge size="sm" variant="brand">Small</Badge>
          <Badge size="md" variant="brand">Medium</Badge>
          <Badge size="lg" variant="brand">Large</Badge>
        </div>
      </section>

      {/* With Dot Indicator */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">With Dot Indicator</h3>
        <div className="flex flex-wrap gap-3">
          <Badge dot variant="default">Offline</Badge>
          <Badge dot variant="success">Online</Badge>
          <Badge dot variant="warning">Away</Badge>
          <Badge dot variant="error">Busy</Badge>
          <Badge dot variant="info">In Meeting</Badge>
          <Badge dot variant="brand">Active</Badge>
        </div>
      </section>

      {/* Removable Badges */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Removable Badges</h3>
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, index) => (
            <Badge
              key={index}
              variant="brand"
              removable
              onRemove={() => handleRemoveTag(index)}
            >
              {tag}
            </Badge>
          ))}
          {tags.length === 0 && (
            <p className="text-gray-500 dark:text-gray-400">All tags removed</p>
          )}
        </div>
      </section>

      {/* Status Indicators */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Status Indicators</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-gray-700 dark:text-gray-300">Task Status:</span>
            <Badge dot variant="success" size="sm">Completed</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-700 dark:text-gray-300">Build Status:</span>
            <Badge dot variant="warning" size="sm">In Progress</Badge>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-700 dark:text-gray-300">Server Status:</span>
            <Badge dot variant="error" size="sm">Failed</Badge>
          </div>
        </div>
      </section>

      {/* Notification Badges */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Notification Badges</h3>
        <div className="flex flex-wrap gap-4">
          <div className="relative inline-block">
            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg">
              Messages
            </button>
            <Badge variant="error" size="sm" className="absolute -top-2 -right-2">3</Badge>
          </div>
          <div className="relative inline-block">
            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg">
              Notifications
            </button>
            <Badge variant="brand" size="sm" className="absolute -top-2 -right-2">12</Badge>
          </div>
        </div>
      </section>

      {/* Category Tags */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Category Tags</h3>
        <div className="flex flex-wrap gap-2">
          <Badge variant="info" size="sm">Mathematics</Badge>
          <Badge variant="success" size="sm">Science</Badge>
          <Badge variant="warning" size="sm">History</Badge>
          <Badge variant="brand" size="sm">Literature</Badge>
          <Badge variant="default" size="sm">Art</Badge>
        </div>
      </section>

      {/* Combined Features */}
      <section>
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Combined Features</h3>
        <div className="flex flex-wrap gap-3">
          <Badge dot removable variant="success" size="lg" onRemove={() => console.log('Removed')}>
            Active Session
          </Badge>
          <Badge dot removable variant="warning" size="md" onRemove={() => console.log('Removed')}>
            Pending Review
          </Badge>
          <Badge dot removable variant="error" size="sm" onRemove={() => console.log('Removed')}>
            Urgent
          </Badge>
        </div>
      </section>

      {/* Dark Mode Preview */}
      <section className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 text-white">Dark Mode</h3>
        <div className="flex flex-wrap gap-3">
          <Badge variant="default">Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="brand">Brand</Badge>
        </div>
      </section>
    </div>
  );
};

export default BadgeExamples;
