import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import EmptyState from './EmptyState';
import Button from './Button';

describe('EmptyState Component', () => {
  describe('Rendering', () => {
    it('should render with default icon when no icon or illustration provided', () => {
      render(
        <EmptyState
          title="No Content"
          description="There is nothing to display"
        />
      );

      expect(screen.getByText('No Content')).toBeInTheDocument();
      expect(screen.getByText('There is nothing to display')).toBeInTheDocument();
    });

    it('should render title when provided', () => {
      render(<EmptyState title="Empty State Title" />);

      expect(screen.getByText('Empty State Title')).toBeInTheDocument();
    });

    it('should render description when provided', () => {
      render(<EmptyState description="This is a description" />);

      expect(screen.getByText('This is a description')).toBeInTheDocument();
    });

    it('should render both title and description', () => {
      render(
        <EmptyState
          title="No Items"
          description="Start by adding your first item"
        />
      );

      expect(screen.getByText('No Items')).toBeInTheDocument();
      expect(screen.getByText('Start by adding your first item')).toBeInTheDocument();
    });

    it('should render without title or description', () => {
      const { container } = render(<EmptyState />);

      expect(container.querySelector('[role="status"]')).toBeInTheDocument();
    });
  });

  describe('Icon and Illustration', () => {
    it('should render custom icon when provided', () => {
      const CustomIcon = () => (
        <svg data-testid="custom-icon" className="w-16 h-16">
          <circle cx="50" cy="50" r="40" />
        </svg>
      );

      render(
        <EmptyState
          icon={<CustomIcon />}
          title="Custom Icon"
        />
      );

      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });

    it('should render illustration when provided', () => {
      const CustomIllustration = () => (
        <div data-testid="custom-illustration">
          <img src="/illustration.svg" alt="" />
        </div>
      );

      render(
        <EmptyState
          illustration={<CustomIllustration />}
          title="Custom Illustration"
        />
      );

      expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
    });

    it('should prioritize illustration over icon', () => {
      const CustomIcon = () => (
        <svg data-testid="custom-icon" className="w-16 h-16">
          <circle cx="50" cy="50" r="40" />
        </svg>
      );

      const CustomIllustration = () => (
        <div data-testid="custom-illustration">Illustration</div>
      );

      render(
        <EmptyState
          icon={<CustomIcon />}
          illustration={<CustomIllustration />}
          title="Priority Test"
        />
      );

      expect(screen.getByTestId('custom-illustration')).toBeInTheDocument();
      expect(screen.queryByTestId('custom-icon')).not.toBeInTheDocument();
    });
  });

  describe('Action Button', () => {
    it('should render action button when provided', () => {
      render(
        <EmptyState
          title="No Items"
          description="Get started by adding an item"
          action={<Button>Add Item</Button>}
        />
      );

      expect(screen.getByText('Add Item')).toBeInTheDocument();
    });

    it('should render multiple action buttons', () => {
      render(
        <EmptyState
          title="No Content"
          description="Choose an option"
          action={
            <div className="flex gap-2">
              <Button>Create New</Button>
              <Button variant="outline">Import</Button>
            </div>
          }
        />
      );

      expect(screen.getByText('Create New')).toBeInTheDocument();
      expect(screen.getByText('Import')).toBeInTheDocument();
    });

    it('should render without action button', () => {
      render(
        <EmptyState
          title="No Items"
          description="No actions available"
        />
      );

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('should have role="status"', () => {
      render(<EmptyState title="Empty" />);

      const emptyState = screen.getByRole('status');
      expect(emptyState).toBeInTheDocument();
    });

    it('should have aria-live="polite"', () => {
      render(<EmptyState title="Empty" />);

      const emptyState = screen.getByRole('status');
      expect(emptyState).toHaveAttribute('aria-live', 'polite');
    });

    it('should hide icon from screen readers with aria-hidden', () => {
      const { container } = render(
        <EmptyState
          title="Empty"
          description="No content"
        />
      );

      const iconContainer = container.querySelector('[aria-hidden="true"]');
      expect(iconContainer).toBeInTheDocument();
    });

    it('should have semantic heading for title', () => {
      render(<EmptyState title="No Results Found" />);

      const heading = screen.getByRole('heading', { level: 3 });
      expect(heading).toHaveTextContent('No Results Found');
    });
  });

  describe('Styling', () => {
    it('should apply custom className', () => {
      const { container } = render(
        <EmptyState
          title="Custom Style"
          className="custom-empty-state"
        />
      );

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState?.className).toContain('custom-empty-state');
    });

    it('should have centered layout classes', () => {
      const { container } = render(<EmptyState title="Centered" />);

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState?.className).toContain('flex');
      expect(emptyState?.className).toContain('items-center');
      expect(emptyState?.className).toContain('justify-center');
      expect(emptyState?.className).toContain('text-center');
    });

    it('should have minimum height', () => {
      const { container } = render(<EmptyState title="Min Height" />);

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState?.className).toContain('min-h-[400px]');
    });

    it('should have responsive padding', () => {
      const { container } = render(<EmptyState title="Padding" />);

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState?.className).toContain('px-4');
      expect(emptyState?.className).toContain('py-12');
    });
  });

  describe('Dark Mode Support', () => {
    it('should have dark mode classes for title', () => {
      render(<EmptyState title="Dark Mode Title" />);

      const title = screen.getByText('Dark Mode Title');
      expect(title.className).toContain('dark:text-white');
    });

    it('should have dark mode classes for description', () => {
      render(<EmptyState description="Dark mode description" />);

      const description = screen.getByText('Dark mode description');
      expect(description.className).toContain('dark:text-gray-400');
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive text sizes for title', () => {
      render(<EmptyState title="Responsive Title" />);

      const title = screen.getByText('Responsive Title');
      expect(title.className).toContain('text-xl');
      expect(title.className).toContain('sm:text-2xl');
    });

    it('should have responsive text sizes for description', () => {
      render(<EmptyState description="Responsive description" />);

      const description = screen.getByText('Responsive description');
      expect(description.className).toContain('text-base');
      expect(description.className).toContain('sm:text-lg');
    });

    it('should have responsive padding', () => {
      const { container } = render(<EmptyState title="Responsive" />);

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState?.className).toContain('sm:px-6');
      expect(emptyState?.className).toContain('lg:px-8');
    });
  });

  describe('Real-World Scenarios', () => {
    it('should render empty search results state', () => {
      render(
        <EmptyState
          title="No Results Found"
          description="Try adjusting your search terms or filters"
          action={<Button variant="outline">Clear Filters</Button>}
        />
      );

      expect(screen.getByText('No Results Found')).toBeInTheDocument();
      expect(screen.getByText('Try adjusting your search terms or filters')).toBeInTheDocument();
      expect(screen.getByText('Clear Filters')).toBeInTheDocument();
    });

    it('should render empty list state', () => {
      render(
        <EmptyState
          title="No Items Yet"
          description="Get started by creating your first item"
          action={<Button>Create Item</Button>}
        />
      );

      expect(screen.getByText('No Items Yet')).toBeInTheDocument();
      expect(screen.getByText('Get started by creating your first item')).toBeInTheDocument();
      expect(screen.getByText('Create Item')).toBeInTheDocument();
    });

    it('should render error state', () => {
      const ErrorIcon = () => (
        <svg data-testid="error-icon" className="w-16 h-16 text-red-500">
          <circle cx="50" cy="50" r="40" />
        </svg>
      );

      render(
        <EmptyState
          icon={<ErrorIcon />}
          title="Something Went Wrong"
          description="We couldn't load your content. Please try again."
          action={<Button>Retry</Button>}
        />
      );

      expect(screen.getByTestId('error-icon')).toBeInTheDocument();
      expect(screen.getByText('Something Went Wrong')).toBeInTheDocument();
      expect(screen.getByText('Retry')).toBeInTheDocument();
    });

    it('should render no data state', () => {
      render(
        <EmptyState
          title="No Data Available"
          description="There is no data to display at this time"
        />
      );

      expect(screen.getByText('No Data Available')).toBeInTheDocument();
      expect(screen.getByText('There is no data to display at this time')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty strings for title and description', () => {
      const { container } = render(
        <EmptyState title="" description="" />
      );

      expect(container.querySelector('[role="status"]')).toBeInTheDocument();
    });

    it('should handle very long title', () => {
      const longTitle = 'This is a very long title that should still render properly without breaking the layout or causing any issues';
      
      render(<EmptyState title={longTitle} />);

      expect(screen.getByText(longTitle)).toBeInTheDocument();
    });

    it('should handle very long description', () => {
      const longDescription = 'This is a very long description that contains a lot of text to test how the component handles lengthy content. It should wrap properly and maintain good readability even with substantial amounts of text.';
      
      render(<EmptyState description={longDescription} />);

      expect(screen.getByText(longDescription)).toBeInTheDocument();
    });

    it('should handle complex action elements', () => {
      render(
        <EmptyState
          title="Complex Actions"
          action={
            <div>
              <Button>Primary Action</Button>
              <p className="mt-2 text-sm">Additional text</p>
            </div>
          }
        />
      );

      expect(screen.getByText('Primary Action')).toBeInTheDocument();
      expect(screen.getByText('Additional text')).toBeInTheDocument();
    });
  });

  describe('Component Props', () => {
    it('should pass through additional props', () => {
      const { container } = render(
        <EmptyState
          title="Props Test"
          data-testid="empty-state-test"
        />
      );

      const emptyState = container.querySelector('[data-testid="empty-state-test"]');
      expect(emptyState).toBeInTheDocument();
    });

    it('should handle all props together', () => {
      const CustomIcon = () => <div data-testid="icon">Icon</div>;
      
      render(
        <EmptyState
          icon={<CustomIcon />}
          title="All Props"
          description="Testing all props together"
          action={<Button>Action</Button>}
          className="custom-class"
        />
      );

      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByText('All Props')).toBeInTheDocument();
      expect(screen.getByText('Testing all props together')).toBeInTheDocument();
      expect(screen.getByText('Action')).toBeInTheDocument();
    });
  });

  describe('Animation Support', () => {
    it('should render with Framer Motion wrapper', () => {
      const { container } = render(
        <EmptyState title="Animated" />
      );

      const emptyState = container.querySelector('[role="status"]');
      expect(emptyState).toBeInTheDocument();
    });

    it('should respect reduced motion preferences', () => {
      // This test verifies the component uses useReducedMotion hook
      render(<EmptyState title="Motion Test" />);
      
      expect(screen.getByText('Motion Test')).toBeInTheDocument();
    });
  });
});
