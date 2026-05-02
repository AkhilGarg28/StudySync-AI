import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import Progress from './Progress';

// Mock useReducedMotion hook
vi.mock('../../hooks/useReducedMotion', () => ({
  useReducedMotion: vi.fn(() => false),
}));

describe('Progress Component', () => {
  describe('Linear Progress', () => {
    describe('Rendering', () => {
      it('should render linear progress by default', () => {
        render(<Progress value={50} label="Test progress" />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toBeInTheDocument();
      });

      it('should render with correct aria attributes', () => {
        render(<Progress value={75} label="Loading" />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-valuenow', '75');
        expect(progressbar).toHaveAttribute('aria-valuemin', '0');
        expect(progressbar).toHaveAttribute('aria-valuemax', '100');
        expect(progressbar).toHaveAttribute('aria-label', 'Loading');
      });

      it('should use default label when not provided', () => {
        render(<Progress value={50} />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-label', 'Progress: 50%');
      });

      it('should display percentage label when showLabel is true', () => {
        render(<Progress value={65} showLabel />);
        
        expect(screen.getByText('65%')).toBeInTheDocument();
      });

      it('should not display percentage label when showLabel is false', () => {
        render(<Progress value={65} showLabel={false} />);
        
        expect(screen.queryByText('65%')).not.toBeInTheDocument();
      });
    });

    describe('Value Normalization', () => {
      it('should clamp value to 0-100 range', () => {
        const { rerender } = render(<Progress value={150} label="Test" />);
        
        let progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-valuenow', '100');

        rerender(<Progress value={-50} label="Test" />);
        
        progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-valuenow', '0');
      });

      it('should handle custom max value', () => {
        render(<Progress value={50} max={200} label="Test" />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-valuenow', '25');
      });

      it('should round percentage to nearest integer', () => {
        render(<Progress value={33.7} showLabel />);
        
        expect(screen.getByText('34%')).toBeInTheDocument();
      });
    });

    describe('Size Variants', () => {
      it('should apply sm size class', () => {
        const { container } = render(<Progress value={50} size="sm" />);
        
        const progressContainer = container.querySelector('[role="progressbar"]');
        expect(progressContainer.className).toContain('h-1');
      });

      it('should apply md size class (default)', () => {
        const { container } = render(<Progress value={50} />);
        
        const progressContainer = container.querySelector('[role="progressbar"]');
        expect(progressContainer.className).toContain('h-2');
      });

      it('should apply lg size class', () => {
        const { container } = render(<Progress value={50} size="lg" />);
        
        const progressContainer = container.querySelector('[role="progressbar"]');
        expect(progressContainer.className).toContain('h-3');
      });
    });

    describe('Color Variants', () => {
      it('should apply default variant color', () => {
        const { container } = render(<Progress value={50} variant="default" />);
        
        const progressBar = container.querySelector('.bg-brand-600');
        expect(progressBar).toBeInTheDocument();
      });

      it('should apply success variant color', () => {
        const { container } = render(<Progress value={50} variant="success" />);
        
        const progressBar = container.querySelector('.bg-green-600');
        expect(progressBar).toBeInTheDocument();
      });

      it('should apply warning variant color', () => {
        const { container } = render(<Progress value={50} variant="warning" />);
        
        const progressBar = container.querySelector('.bg-yellow-600');
        expect(progressBar).toBeInTheDocument();
      });

      it('should apply error variant color', () => {
        const { container } = render(<Progress value={50} variant="error" />);
        
        const progressBar = container.querySelector('.bg-red-600');
        expect(progressBar).toBeInTheDocument();
      });
    });

    describe('Custom className', () => {
      it('should apply custom className', () => {
        const { container } = render(<Progress value={50} className="custom-class" />);
        
        const wrapper = container.firstChild;
        expect(wrapper.className).toContain('custom-class');
      });
    });
  });

  describe('Circular Progress', () => {
    describe('Rendering', () => {
      it('should render circular progress', () => {
        render(<Progress type="circular" value={50} label="Test progress" />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toBeInTheDocument();
        expect(progressbar.tagName).toBe('svg');
      });

      it('should render with correct aria attributes', () => {
        render(<Progress type="circular" value={75} label="Loading" />);
        
        const progressbar = screen.getByRole('progressbar');
        expect(progressbar).toHaveAttribute('aria-valuenow', '75');
        expect(progressbar).toHaveAttribute('aria-valuemin', '0');
        expect(progressbar).toHaveAttribute('aria-valuemax', '100');
        expect(progressbar).toHaveAttribute('aria-label', 'Loading');
      });

      it('should display percentage label when showLabel is true', () => {
        render(<Progress type="circular" value={65} showLabel />);
        
        expect(screen.getByText('65%')).toBeInTheDocument();
      });

      it('should not display percentage label when showLabel is false', () => {
        render(<Progress type="circular" value={65} showLabel={false} />);
        
        expect(screen.queryByText('65%')).not.toBeInTheDocument();
      });
    });

    describe('Size Variants', () => {
      it('should render sm size with correct dimensions', () => {
        render(<Progress type="circular" value={50} size="sm" />);
        
        const svg = screen.getByRole('progressbar');
        expect(svg).toHaveAttribute('width', '48');
        expect(svg).toHaveAttribute('height', '48');
      });

      it('should render md size with correct dimensions (default)', () => {
        render(<Progress type="circular" value={50} />);
        
        const svg = screen.getByRole('progressbar');
        expect(svg).toHaveAttribute('width', '64');
        expect(svg).toHaveAttribute('height', '64');
      });

      it('should render lg size with correct dimensions', () => {
        render(<Progress type="circular" value={50} size="lg" />);
        
        const svg = screen.getByRole('progressbar');
        expect(svg).toHaveAttribute('width', '96');
        expect(svg).toHaveAttribute('height', '96');
      });
    });

    describe('SVG Structure', () => {
      it('should render two circles (background and progress)', () => {
        const { container } = render(<Progress type="circular" value={50} />);
        
        const circles = container.querySelectorAll('circle');
        expect(circles).toHaveLength(2);
      });

      it('should apply correct stroke width', () => {
        const { container } = render(
          <Progress type="circular" value={50} strokeWidth={10} />
        );
        
        const circles = container.querySelectorAll('circle');
        circles.forEach(circle => {
          expect(circle).toHaveAttribute('stroke-width', '10');
        });
      });

      it('should use default stroke width of 8', () => {
        const { container } = render(<Progress type="circular" value={50} />);
        
        const circles = container.querySelectorAll('circle');
        circles.forEach(circle => {
          expect(circle).toHaveAttribute('stroke-width', '8');
        });
      });
    });

    describe('Color Variants', () => {
      it('should apply default variant color', () => {
        const { container } = render(
          <Progress type="circular" value={50} variant="default" />
        );
        
        const progressCircle = container.querySelectorAll('circle')[1];
        expect(progressCircle).toHaveAttribute('stroke', '#8b5cf6');
      });

      it('should apply success variant color', () => {
        const { container } = render(
          <Progress type="circular" value={50} variant="success" />
        );
        
        const progressCircle = container.querySelectorAll('circle')[1];
        expect(progressCircle).toHaveAttribute('stroke', '#16a34a');
      });

      it('should apply warning variant color', () => {
        const { container } = render(
          <Progress type="circular" value={50} variant="warning" />
        );
        
        const progressCircle = container.querySelectorAll('circle')[1];
        expect(progressCircle).toHaveAttribute('stroke', '#d97706');
      });

      it('should apply error variant color', () => {
        const { container } = render(
          <Progress type="circular" value={50} variant="error" />
        );
        
        const progressCircle = container.querySelectorAll('circle')[1];
        expect(progressCircle).toHaveAttribute('stroke', '#dc2626');
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA role', () => {
      render(<Progress value={50} />);
      
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    });

    it('should hide percentage label from screen readers', () => {
      const { container } = render(<Progress value={50} showLabel />);
      
      const label = container.querySelector('[aria-hidden="true"]');
      expect(label).toBeInTheDocument();
      expect(label.textContent).toBe('50%');
    });

    it('should provide accessible label', () => {
      render(<Progress value={50} label="File upload progress" />);
      
      const progressbar = screen.getByRole('progressbar');
      expect(progressbar).toHaveAttribute('aria-label', 'File upload progress');
    });
  });

  describe('Animation', () => {
    it('should enable animations by default', () => {
      const { container } = render(<Progress value={50} />);
      
      // Check if motion component is rendered (has initial prop)
      const progressBar = container.querySelector('[role="progressbar"] > div');
      expect(progressBar).toBeInTheDocument();
    });

    it('should disable animations when animated is false', () => {
      const { container } = render(<Progress value={50} animated={false} />);
      
      const progressBar = container.querySelector('[role="progressbar"] > div');
      expect(progressBar.className).toContain('transition-all');
    });
  });

  describe('Edge Cases', () => {
    it('should handle 0% progress', () => {
      render(<Progress value={0} showLabel />);
      
      const progressbar = screen.getByRole('progressbar');
      expect(progressbar).toHaveAttribute('aria-valuenow', '0');
      expect(screen.getByText('0%')).toBeInTheDocument();
    });

    it('should handle 100% progress', () => {
      render(<Progress value={100} showLabel />);
      
      const progressbar = screen.getByRole('progressbar');
      expect(progressbar).toHaveAttribute('aria-valuenow', '100');
      expect(screen.getByText('100%')).toBeInTheDocument();
    });

    it('should handle decimal values', () => {
      render(<Progress value={33.333} showLabel />);
      
      expect(screen.getByText('33%')).toBeInTheDocument();
    });
  });
});
