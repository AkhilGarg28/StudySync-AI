import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ReminderList from './ReminderList';

describe('ReminderList', () => {
  it('renders empty state when no items provided', () => {
    render(<ReminderList items={[]} />);
    expect(screen.getByText('No reminders')).toBeInTheDocument();
  });

  it('renders reminder with subject', () => {
    const items = [
      {
        id: '1',
        subject: 'Complete assignment',
        type: 'assignment',
        priority: 'high',
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Complete assignment')).toBeInTheDocument();
  });

  it('renders priority badge', () => {
    const items = [
      {
        id: '1',
        subject: 'Study for exam',
        type: 'exam',
        priority: 'high',
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('High')).toBeInTheDocument();
  });

  it('shows overdue status for past due dates', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    const items = [
      {
        id: '1',
        subject: 'Overdue task',
        type: 'assignment',
        priority: 'high',
        dueDate: yesterday.toISOString(),
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Overdue')).toBeInTheDocument();
  });

  it('shows due today status', () => {
    const today = new Date();
    
    const items = [
      {
        id: '1',
        subject: 'Today task',
        type: 'assignment',
        priority: 'medium',
        dueDate: today.toISOString(),
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Due Today')).toBeInTheDocument();
  });

  it('shows due soon status for items due within 2 days', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const items = [
      {
        id: '1',
        subject: 'Upcoming task',
        type: 'reading',
        priority: 'low',
        dueDate: tomorrow.toISOString(),
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Due Soon')).toBeInTheDocument();
  });

  it('renders multiple reminders', () => {
    const items = [
      {
        id: '1',
        subject: 'Task 1',
        type: 'assignment',
        priority: 'high',
      },
      {
        id: '2',
        subject: 'Task 2',
        type: 'exam',
        priority: 'medium',
      },
      {
        id: '3',
        subject: 'Task 3',
        type: 'note',
        priority: 'low',
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
    expect(screen.getByText('Task 3')).toBeInTheDocument();
  });

  it('falls back to message when subject is not provided', () => {
    const items = [
      {
        id: '1',
        message: 'Reminder message',
        type: 'general',
        priority: 'low',
      },
    ];
    render(<ReminderList items={items} />);
    expect(screen.getByText('Reminder message')).toBeInTheDocument();
  });
});
