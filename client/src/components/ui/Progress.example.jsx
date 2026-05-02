import React, { useState, useEffect } from 'react';
import Progress from './Progress';

/**
 * Progress Component Examples
 * Demonstrates all variants, sizes, and features of the Progress component
 */
const ProgressExamples = () => {
  const [animatedValue, setAnimatedValue] = useState(0);

  // Simulate progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedValue((prev) => {
        if (prev >= 100) return 0;
        return prev + 10;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 space-y-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
          Progress Component
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Comprehensive progress indicators with linear and circular variants
        </p>
      </div>

      {/* Linear Progress - Basic */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Linear Progress - Basic
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">25% Progress</p>
            <Progress value={25} />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">50% Progress</p>
            <Progress value={50} />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">75% Progress</p>
            <Progress value={75} />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">100% Progress</p>
            <Progress value={100} />
          </div>
        </div>
      </section>

      {/* Linear Progress - With Labels */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Linear Progress - With Labels
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">File Upload</p>
            <Progress value={35} showLabel label="File upload progress" />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Processing</p>
            <Progress value={67} showLabel label="Processing progress" />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Complete</p>
            <Progress value={100} showLabel label="Task complete" />
          </div>
        </div>
      </section>

      {/* Linear Progress - Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Linear Progress - Sizes
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Small</p>
            <Progress value={60} size="sm" showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Medium (Default)</p>
            <Progress value={60} size="md" showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Large</p>
            <Progress value={60} size="lg" showLabel />
          </div>
        </div>
      </section>

      {/* Linear Progress - Color Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Linear Progress - Color Variants
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Default</p>
            <Progress value={70} variant="default" showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Success</p>
            <Progress value={85} variant="success" showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Warning</p>
            <Progress value={45} variant="warning" showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Error</p>
            <Progress value={25} variant="error" showLabel />
          </div>
        </div>
      </section>

      {/* Circular Progress - Basic */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Circular Progress - Basic
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <Progress type="circular" value={25} />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">25%</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={50} />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">50%</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={75} />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">75%</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={100} />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">100%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Progress - With Labels */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Circular Progress - With Labels
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <Progress type="circular" value={35} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Upload</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={67} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Processing</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={100} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Complete</p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Progress - Sizes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Circular Progress - Sizes
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-wrap items-center gap-8">
            <div className="text-center">
              <Progress type="circular" value={60} size="sm" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Small</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={60} size="md" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Medium</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={60} size="lg" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Large</p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Progress - Color Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Circular Progress - Color Variants
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <Progress type="circular" value={70} variant="default" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Default</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={85} variant="success" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Success</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={45} variant="warning" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Warning</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={25} variant="error" showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Error</p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Progress - Stroke Width */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Circular Progress - Stroke Width
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <Progress type="circular" value={60} strokeWidth={4} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Thin (4px)</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={60} strokeWidth={8} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Default (8px)</p>
            </div>
            <div className="text-center">
              <Progress type="circular" value={60} strokeWidth={12} showLabel />
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Thick (12px)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Progress */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Animated Progress
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              Linear - Auto-incrementing
            </p>
            <Progress value={animatedValue} showLabel />
          </div>
          <div className="flex justify-center">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Circular - Auto-incrementing
              </p>
              <Progress type="circular" value={animatedValue} showLabel size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Custom Max Value */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Custom Max Value
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              50 out of 200 (25%)
            </p>
            <Progress value={50} max={200} showLabel />
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              7 out of 10 (70%)
            </p>
            <Progress value={7} max={10} showLabel />
          </div>
        </div>
      </section>

      {/* Real-world Use Cases */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Real-world Use Cases
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-6">
          {/* File Upload */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                document.pdf
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                3.2 MB / 5.0 MB
              </span>
            </div>
            <Progress value={64} variant="default" />
          </div>

          {/* Quiz Progress */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Quiz Progress
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                8 / 10 questions
              </span>
            </div>
            <Progress value={8} max={10} variant="success" />
          </div>

          {/* Study Goal */}
          <div className="flex items-center gap-4">
            <Progress type="circular" value={75} variant="success" showLabel size="lg" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Daily Study Goal</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                45 minutes of 60 minutes
              </p>
            </div>
          </div>

          {/* Course Completion */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Course Completion
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                12 / 20 lessons
              </span>
            </div>
            <Progress value={60} variant="default" showLabel />
          </div>
        </div>
      </section>

      {/* Without Animation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Without Animation (Reduced Motion)
        </h2>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Linear</p>
            <Progress value={70} animated={false} showLabel />
          </div>
          <div className="flex justify-center">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Circular</p>
              <Progress type="circular" value={70} animated={false} showLabel />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgressExamples;
