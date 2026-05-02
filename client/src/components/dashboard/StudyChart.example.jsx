import React from 'react';
import StudyChart from './StudyChart';
import { ThemeProvider } from '../../hooks/useTheme';

/**
 * Example usage of the StudyChart component
 * 
 * This example demonstrates:
 * - Chart with smooth animations
 * - Custom tooltips with additional information
 * - Interactive legend (click to toggle datasets)
 * - Dark mode support
 * - Design system colors
 * - Trend indicators
 */
const StudyChartExample = () => {
  return (
    <ThemeProvider>
      <div className="p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              StudyChart Component
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Enhanced chart component with animations, tooltips, and dark mode support
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Features
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Smooth line chart with curved lines (tension: 0.4)</li>
              <li>Animated data transitions (1000ms duration)</li>
              <li>Custom tooltips with comparison to target</li>
              <li>Interactive legend - click to show/hide datasets</li>
              <li>Dark mode support with adjusted colors</li>
              <li>Design system colors (brand purple)</li>
              <li>Trend indicator showing weekly progress</li>
              <li>Summary statistics in footer</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Live Example
            </h2>
            <StudyChart />
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Usage Instructions
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-gray-300">
                <li>Hover over data points to see detailed tooltips</li>
                <li>Click on legend items to show/hide datasets</li>
                <li>Toggle dark mode to see color adjustments</li>
                <li>Observe the smooth animations when data loads</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default StudyChartExample;
