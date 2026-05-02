import React from 'react';
import SubjectProgress from './SubjectProgress';

/**
 * Example usage of the enhanced SubjectProgress component
 * Demonstrates color coding, percentage labels, and hover effects
 */
const SubjectProgressExample = () => {
  // Sample data with different progress levels
  const subjectData = [
    { name: 'Mathematics', value: 85 },      // Success (green) - 71-100%
    { name: 'Physics', value: 92 },          // Success (green) - 71-100%
    { name: 'Chemistry', value: 60 },        // Warning (yellow) - 41-70%
    { name: 'Biology', value: 45 },          // Warning (yellow) - 41-70%
    { name: 'Computer Science', value: 30 }, // Error (red) - 0-40%
    { name: 'English', value: 78 },          // Success (green) - 71-100%
  ];

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
          Subject Progress
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Track your progress across different subjects with color-coded visual indicators.
          Hover over progress bars to see the interactive effects.
        </p>
      </div>

      {/* Main example */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Your Subjects
        </h3>
        <SubjectProgress items={subjectData} />
      </div>

      {/* Color coding legend */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Color Coding Guide
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-3 bg-green-600 rounded-full"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>71-100%</strong> - Excellent progress (Green)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-3 bg-yellow-600 rounded-full"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>41-70%</strong> - Good progress (Yellow)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-3 bg-red-600 rounded-full"></div>
            <span className="text-sm text-gray-700 dark:text-gray-300">
              <strong>0-40%</strong> - Needs attention (Red)
            </span>
          </div>
        </div>
      </div>

      {/* Features list */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Enhanced Features
        </h3>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Visual progress bars with smooth animations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Color coding based on progress percentage</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Percentage labels for each subject</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Hover effects with scale animation</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Staggered entrance animations</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Dark mode support</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-500 mt-0.5">✓</span>
            <span>Accessibility with ARIA labels</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SubjectProgressExample;
