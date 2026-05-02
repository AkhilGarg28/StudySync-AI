import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SubjectProgress from './SubjectProgress';

describe('SubjectProgress', () => {
  const mockItems = [
    { name: 'Mathematics', value: 85 },
    { name: 'Physics', value: 60 },
    { name: 'Chemistry', value: 30 },
  ];

  it('renders all subject items', () => {
    render(<SubjectProgress items={mockItems} />);
    
    expect(screen.getByText('Mathematics')).toBeInTheDocument();
    expect(screen.getByText('Physics')).toBeInTheDocument();
    expect(screen.getByText('Chemistry')).toBeInTheDocument();
  });

  it('displays percentage labels for each subject', () => {
    render(<SubjectProgress items={mockItems} />);
    
    expect(screen.getByText('85%')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
  });

  it('renders progress bars with correct ARIA labels', () => {
    render(<SubjectProgress items={mockItems} />);
    
    expect(screen.getByLabelText('Mathematics progress')).toBeInTheDocument();
    expect(screen.getByLabelText('Physics progress')).toBeInTheDocument();
    expect(screen.getByLabelText('Chemistry progress')).toBeInTheDocument();
  });

  it('handles empty items array', () => {
    const { container } = render(<SubjectProgress items={[]} />);
    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it('applies custom className', () => {
    const { container } = render(
      <SubjectProgress items={mockItems} className="custom-class" />
    );
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
