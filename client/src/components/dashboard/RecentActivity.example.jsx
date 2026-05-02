import React from 'react';
import RecentActivity from './RecentActivity';

/**
 * Example usage of the RecentActivity component
 * Demonstrates various activity types, difficulties, and states
 */

// Example 1: Basic usage with mixed activities
export const BasicExample = () => {
  const logs = [
    {
      _id: '1',
      topic: 'Advanced Calculus Study Session',
      subject: 'Mathematics',
      difficulty: 'hard',
      creditValue: 15,
      createdAt: new Date().toISOString(),
    },
    {
      _id: '2',
      topic: 'Physics Notes Upload',
      subject: 'Physics',
      difficulty: 'medium',
      creditValue: 8,
      createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    },
    {
      _id: '3',
      topic: 'Chemistry Quiz Completed',
      subject: 'Chemistry',
      difficulty: 'easy',
      creditValue: 5,
      createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Basic Example</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <RecentActivity logs={logs} />
      </div>
    </div>
  );
};

// Example 2: Empty state
export const EmptyStateExample = () => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Empty State</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <RecentActivity logs={[]} />
      </div>
    </div>
  );
};

// Example 3: Different difficulty levels
export const DifficultyLevelsExample = () => {
  const logs = [
    {
      _id: '1',
      topic: 'Quantum Physics Research',
      subject: 'Physics',
      difficulty: 'hard',
      creditValue: 20,
      createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 min ago
    },
    {
      _id: '2',
      topic: 'Organic Chemistry Lab',
      subject: 'Chemistry',
      difficulty: 'medium',
      creditValue: 12,
      createdAt: new Date(Date.now() - 5400000).toISOString(), // 1.5 hours ago
    },
    {
      _id: '3',
      topic: 'Basic Algebra Review',
      subject: 'Mathematics',
      difficulty: 'easy',
      creditValue: 5,
      createdAt: new Date(Date.now() - 10800000).toISOString(), // 3 hours ago
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Difficulty Levels</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <RecentActivity logs={logs} />
      </div>
    </div>
  );
};

// Example 4: Upload activities
export const UploadActivitiesExample = () => {
  const logs = [
    {
      _id: '1',
      topic: 'Biology Notes Upload',
      subject: 'Biology',
      type: 'upload',
      creditValue: 10,
      createdAt: new Date(Date.now() - 600000).toISOString(), // 10 min ago
    },
    {
      _id: '2',
      topic: 'History Essay Upload',
      subject: 'History',
      type: 'upload',
      creditValue: 15,
      createdAt: new Date(Date.now() - 1800000).toISOString(), // 30 min ago
    },
    {
      _id: '3',
      topic: 'Literature Analysis Upload',
      subject: 'Literature',
      type: 'upload',
      creditValue: 12,
      createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Uploads</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <RecentActivity logs={logs} />
      </div>
    </div>
  );
};

// Example 5: Minimal data (testing optional fields)
export const MinimalDataExample = () => {
  const logs = [
    {
      _id: '1',
      topic: 'Study Session',
      // No subject, difficulty, creditValue, or createdAt
    },
    {
      _id: '2',
      topic: 'Quick Review',
      subject: 'General',
      // No difficulty, creditValue, or createdAt
    },
    {
      _id: '3',
      topic: 'Practice Problems',
      creditValue: 5,
      // No subject, difficulty, or createdAt
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Minimal Data</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
        <RecentActivity logs={logs} />
      </div>
    </div>
  );
};

// Example 6: Long list with many activities
export const LongListExample = () => {
  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History'];
  const difficulties = ['easy', 'medium', 'hard'];
  const topics = [
    'Study Session',
    'Notes Upload',
    'Quiz Completed',
    'Lab Report',
    'Research Paper',
    'Practice Problems',
    'Review Session',
  ];

  const logs = Array.from({ length: 10 }, (_, i) => ({
    _id: `${i + 1}`,
    topic: `${topics[i % topics.length]} ${i + 1}`,
    subject: subjects[i % subjects.length],
    difficulty: difficulties[i % difficulties.length],
    creditValue: Math.floor(Math.random() * 15) + 5,
    createdAt: new Date(Date.now() - i * 3600000).toISOString(), // Each hour apart
  }));

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Recent Activity - Long List</h2>
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 max-h-[600px] overflow-y-auto">
        <RecentActivity logs={logs} />
      </div>
    </div>
  );
};

// Default export with all examples
export default function RecentActivityExamples() {
  return (
    <div className="space-y-8 p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-8">RecentActivity Component Examples</h1>
      <BasicExample />
      <EmptyStateExample />
      <DifficultyLevelsExample />
      <UploadActivitiesExample />
      <MinimalDataExample />
      <LongListExample />
    </div>
  );
}
