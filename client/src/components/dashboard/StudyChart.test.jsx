import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import StudyChart from './StudyChart';

// Mock the hooks
vi.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: vi.fn() }),
}));

describe('StudyChart', () => {
  it('renders the chart title', () => {
    render(<StudyChart />);
    expect(screen.getByText('Study Activity')).toBeInTheDocument();
  });

  it('renders the chart description', () => {
    render(<StudyChart />);
    expect(screen.getByText('Your study hours over the past week')).toBeInTheDocument();
  });

  it('displays total study hours', () => {
    render(<StudyChart />);
    expect(screen.getByText('26.1 hours')).toBeInTheDocument();
  });

  it('displays average study hours', () => {
    render(<StudyChart />);
    expect(screen.getByText('3.7 hours/day')).toBeInTheDocument();
  });

  it('displays target hours', () => {
    render(<StudyChart />);
    expect(screen.getByText('Target: 21 hours/week')).toBeInTheDocument();
  });

  it('displays trend indicator', () => {
    render(<StudyChart />);
    expect(screen.getByText('+12% this week')).toBeInTheDocument();
  });
});
