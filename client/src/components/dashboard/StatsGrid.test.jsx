import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Coins, Flame } from 'lucide-react';
import StatsGrid from './StatsGrid';

describe('StatsGrid Component', () => {
  it('renders stat items with labels and values', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      },
      {
        label: 'Streak',
        value: '5 🔥',
        icon: Flame,
        color: '#ef4444',
        gradient: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
      },
    ];

    render(<StatsGrid items={items} />);

    expect(screen.getByText('Credits')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByText('Streak')).toBeInTheDocument();
    expect(screen.getByText('5 🔥')).toBeInTheDocument();
  });

  it('renders trend indicators when provided', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
        trend: {
          value: 12,
          direction: 'up',
        },
      },
    ];

    render(<StatsGrid items={items} />);

    expect(screen.getByText('12%')).toBeInTheDocument();
  });

  it('renders without trend indicators when not provided', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
      },
    ];

    render(<StatsGrid items={items} />);

    expect(screen.queryByText('%')).not.toBeInTheDocument();
  });

  it('renders empty grid when no items provided', () => {
    const { container } = render(<StatsGrid items={[]} />);
    
    const grid = container.querySelector('.grid');
    expect(grid).toBeInTheDocument();
    expect(grid.children.length).toBe(0);
  });

  it('applies custom className when provided', () => {
    const { container } = render(<StatsGrid items={[]} className="custom-class" />);
    
    const grid = container.querySelector('.custom-class');
    expect(grid).toBeInTheDocument();
  });

  it('renders icons when provided', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
      },
    ];

    const { container } = render(<StatsGrid items={items} />);
    
    // Check that an SVG icon is rendered
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('handles neutral trend direction', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
        trend: {
          value: 0,
          direction: 'neutral',
        },
      },
    ];

    render(<StatsGrid items={items} />);

    // Neutral trends should not display trend indicator
    expect(screen.queryByText('0%')).not.toBeInTheDocument();
  });

  it('renders down trend indicator correctly', () => {
    const items = [
      {
        label: 'Credits',
        value: 100,
        icon: Coins,
        trend: {
          value: 5,
          direction: 'down',
        },
      },
    ];

    render(<StatsGrid items={items} />);

    expect(screen.getByText('5%')).toBeInTheDocument();
  });
});
