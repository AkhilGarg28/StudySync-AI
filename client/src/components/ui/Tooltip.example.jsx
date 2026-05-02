import React from 'react';
import Tooltip from './Tooltip';
import Button from './Button';

/**
 * Tooltip Component Examples
 * Demonstrates various tooltip configurations and use cases
 */

export default function TooltipExamples() {
  return (
    <div className="p-8 space-y-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
          Tooltip Examples
        </h2>
      </div>

      {/* Placement Options */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Placement Options
        </h3>
        <div className="flex items-center justify-center gap-8 p-12 bg-white dark:bg-gray-800 rounded-lg">
          <Tooltip content="Tooltip on top" placement="top">
            <Button variant="outline">Top</Button>
          </Tooltip>

          <Tooltip content="Tooltip on bottom" placement="bottom">
            <Button variant="outline">Bottom</Button>
          </Tooltip>

          <Tooltip content="Tooltip on left" placement="left">
            <Button variant="outline">Left</Button>
          </Tooltip>

          <Tooltip content="Tooltip on right" placement="right">
            <Button variant="outline">Right</Button>
          </Tooltip>
        </div>
      </section>

      {/* Delay Options */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Delay Options
        </h3>
        <div className="flex items-center gap-6 p-8 bg-white dark:bg-gray-800 rounded-lg">
          <Tooltip content="No delay" delay={0}>
            <Button variant="outline">Instant (0ms)</Button>
          </Tooltip>

          <Tooltip content="Short delay" delay={200}>
            <Button variant="outline">Short (200ms)</Button>
          </Tooltip>

          <Tooltip content="Medium delay" delay={500}>
            <Button variant="outline">Medium (500ms)</Button>
          </Tooltip>

          <Tooltip content="Long delay" delay={1000}>
            <Button variant="outline">Long (1000ms)</Button>
          </Tooltip>
        </div>
      </section>

      {/* Content Types */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Content Types
        </h3>
        <div className="flex items-center gap-6 p-8 bg-white dark:bg-gray-800 rounded-lg">
          <Tooltip content="Simple text tooltip">
            <Button variant="outline">Simple Text</Button>
          </Tooltip>

          <Tooltip
            content={
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>With Icon</span>
              </div>
            }
          >
            <Button variant="outline">Rich Content</Button>
          </Tooltip>

          <Tooltip content="This is a longer tooltip with more detailed information about the feature">
            <Button variant="outline">Long Text</Button>
          </Tooltip>
        </div>
      </section>

      {/* Smart Positioning */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Smart Positioning (Auto-adjust)
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Tooltips automatically adjust their position when they would appear off-screen
        </p>
        <div className="grid grid-cols-2 gap-4 p-8 bg-white dark:bg-gray-800 rounded-lg">
          {/* Top-left corner */}
          <div className="flex justify-start">
            <Tooltip content="Adjusts to stay in viewport" placement="top">
              <Button variant="outline" size="sm">
                Top-Left Corner
              </Button>
            </Tooltip>
          </div>

          {/* Top-right corner */}
          <div className="flex justify-end">
            <Tooltip content="Adjusts to stay in viewport" placement="top">
              <Button variant="outline" size="sm">
                Top-Right Corner
              </Button>
            </Tooltip>
          </div>

          {/* Bottom-left corner */}
          <div className="flex justify-start items-end min-h-[100px]">
            <Tooltip content="Adjusts to stay in viewport" placement="bottom">
              <Button variant="outline" size="sm">
                Bottom-Left Corner
              </Button>
            </Tooltip>
          </div>

          {/* Bottom-right corner */}
          <div className="flex justify-end items-end min-h-[100px]">
            <Tooltip content="Adjusts to stay in viewport" placement="bottom">
              <Button variant="outline" size="sm">
                Bottom-Right Corner
              </Button>
            </Tooltip>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Common Use Cases
        </h3>
        <div className="space-y-6 p-8 bg-white dark:bg-gray-800 rounded-lg">
          {/* Icon buttons */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
              Icon Buttons:
            </span>
            <div className="flex gap-2">
              <Tooltip content="Edit">
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </Tooltip>

              <Tooltip content="Delete">
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </Tooltip>

              <Tooltip content="Share">
                <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
              </Tooltip>
            </div>
          </div>

          {/* Help text */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
              Help Text:
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Password Requirements
              </span>
              <Tooltip content="Must be at least 8 characters with uppercase, lowercase, and numbers">
                <svg className="w-4 h-4 text-gray-400 cursor-help" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </Tooltip>
            </div>
          </div>

          {/* Truncated text */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
              Truncated Text:
            </span>
            <Tooltip content="This is the full text that was truncated for display purposes">
              <div className="max-w-xs truncate text-sm text-gray-600 dark:text-gray-400 cursor-default">
                This is the full text that was truncated for display purposes
              </div>
            </Tooltip>
          </div>

          {/* Status indicators */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-32">
              Status:
            </span>
            <div className="flex gap-3">
              <Tooltip content="Online - Last seen just now">
                <div className="w-3 h-3 bg-green-500 rounded-full cursor-default" />
              </Tooltip>
              <Tooltip content="Away - Last seen 5 minutes ago">
                <div className="w-3 h-3 bg-yellow-500 rounded-full cursor-default" />
              </Tooltip>
              <Tooltip content="Offline - Last seen 2 hours ago">
                <div className="w-3 h-3 bg-gray-400 rounded-full cursor-default" />
              </Tooltip>
            </div>
          </div>
        </div>
      </section>

      {/* Keyboard Navigation */}
      <section>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
          Keyboard Navigation
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Tooltips appear on focus for keyboard users
        </p>
        <div className="flex items-center gap-4 p-8 bg-white dark:bg-gray-800 rounded-lg">
          <Tooltip content="Press Tab to focus">
            <Button variant="outline">First Button</Button>
          </Tooltip>
          <Tooltip content="Tab again to see this">
            <Button variant="outline">Second Button</Button>
          </Tooltip>
          <Tooltip content="And again for this one">
            <Button variant="outline">Third Button</Button>
          </Tooltip>
        </div>
      </section>
    </div>
  );
}
