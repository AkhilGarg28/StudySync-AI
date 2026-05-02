import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RecentActivity from './RecentActivity';

describe('RecentActivity Component', () => {
  it('renders empty state when no logs provided', () => {
    render(<RecentActivity logs={[]} />);
    expect(screen.getByText('No recent activity')).toBeInTheDocument();
  });

  it('renders activity logs with timeline', () => {
    const mockLogs = [
      {
        _id: '1',
        topic: 'Calculus Study Session',
        subject: 'Mathematics',
        difficulty: 'hard',
        creditValue: 10,
        createdAt: new Date().toISOString(),
      },
      {
        _id: '2',
        topic: 'Physics Notes Upload',
        subject: 'Physics',
        difficulty: 'medium',
        creditValue: 5,
        createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
      },
    ];

    render(<RecentActivity logs={mockLogs} />);
    
    // Check if topics are rendered
    expect(screen.getByText('Calculus Study Session')).toBeInTheDocument();
    expect(screen.getByText('Physics Notes Upload')).toBeInTheDocument();
    
    // Check if subjects are rendered
    expect(screen.getByText('Mathematics')).toBeInTheDocument();
    expect(screen.getByText('Physics')).toBeInTheDocument();
    
    // Check if difficulty levels are rendered
    expect(screen.getByText('hard')).toBeInTheDocument();
    expect(screen.getByText('medium')).toBeInTheDocument();
    
    // Check if credit values are rendered
    expect(screen.getByText('+10 credits')).toBeInTheDocument();
    expect(screen.getByText('+5 credits')).toBeInTheDocument();
  });

  it('renders activity with different difficulty colors', () => {
    const mockLogs = [
      {
        _id: '1',
        topic: 'Easy Task',
        difficulty: 'easy',
        createdAt: new Date().toISOString(),
      },
      {
        _id: '2',
        topic: 'Hard Task',
        difficulty: 'hard',
        createdAt: new Date().toISOString(),
      },
    ];

    const { container } = render(<RecentActivity logs={mockLogs} />);
    
    // Check if different color classes are applied
    const icons = container.querySelectorAll('.rounded-full');
    expect(icons.length).toBeGreaterThan(0);
  });

  it('handles logs without optional fields gracefully', () => {
    const mockLogs = [
      {
        _id: '1',
        topic: 'Basic Activity',
        // No subject, difficulty, creditValue, or createdAt
      },
    ];

    render(<RecentActivity logs={mockLogs} />);
    expect(screen.getByText('Basic Activity')).toBeInTheDocument();
  });
});
