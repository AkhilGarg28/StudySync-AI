import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import Avatar from './Avatar';

describe('Avatar Component', () => {
  describe('Size Variants', () => {
    it('renders xs size correctly', () => {
      const { container } = render(<Avatar size="xs" alt="Test User" />);
      const avatar = container.querySelector('.w-6.h-6');
      expect(avatar).toBeInTheDocument();
    });

    it('renders sm size correctly', () => {
      const { container } = render(<Avatar size="sm" alt="Test User" />);
      const avatar = container.querySelector('.w-8.h-8');
      expect(avatar).toBeInTheDocument();
    });

    it('renders md size correctly (default)', () => {
      const { container } = render(<Avatar alt="Test User" />);
      const avatar = container.querySelector('.w-10.h-10');
      expect(avatar).toBeInTheDocument();
    });

    it('renders lg size correctly', () => {
      const { container } = render(<Avatar size="lg" alt="Test User" />);
      const avatar = container.querySelector('.w-12.h-12');
      expect(avatar).toBeInTheDocument();
    });

    it('renders xl size correctly', () => {
      const { container } = render(<Avatar size="xl" alt="Test User" />);
      const avatar = container.querySelector('.w-16.h-16');
      expect(avatar).toBeInTheDocument();
    });

    it('renders 2xl size correctly', () => {
      const { container } = render(<Avatar size="2xl" alt="Test User" />);
      const avatar = container.querySelector('.w-24.h-24');
      expect(avatar).toBeInTheDocument();
    });
  });

  describe('Image Loading', () => {
    it('displays image when src is provided', () => {
      render(<Avatar src="https://example.com/avatar.jpg" alt="Test User" />);
      const img = screen.getByRole('img');
      expect(img).toHaveAttribute('src', 'https://example.com/avatar.jpg');
      expect(img).toHaveAttribute('alt', 'Test User');
    });

    it('shows initials while image is loading', () => {
      render(<Avatar src="https://example.com/avatar.jpg" alt="John Doe" />);
      expect(screen.getByText('JD')).toBeInTheDocument();
    });

    it('falls back to initials when image fails to load', async () => {
      render(<Avatar src="invalid-url" alt="Jane Smith" />);
      const img = screen.getByRole('img');
      
      // Simulate image load error
      img.dispatchEvent(new Event('error'));
      
      await waitFor(() => {
        expect(screen.getByText('JS')).toBeInTheDocument();
      });
    });

    it('hides initials after image loads successfully', async () => {
      const { container } = render(<Avatar src="https://example.com/avatar.jpg" alt="John Doe" />);
      const img = screen.getByRole('img');
      
      // Simulate successful image load
      img.dispatchEvent(new Event('load'));
      
      await waitFor(() => {
        // Check that the image has opacity-100 class (visible)
        expect(img).toHaveClass('opacity-100');
      });
    });
  });

  describe('Fallback Initials', () => {
    it('generates initials from two-word name', () => {
      render(<Avatar alt="John Doe" />);
      expect(screen.getByText('JD')).toBeInTheDocument();
    });

    it('generates initials from single-word name', () => {
      render(<Avatar alt="Alice" />);
      expect(screen.getByText('AL')).toBeInTheDocument();
    });

    it('uses custom fallback when provided', () => {
      render(<Avatar alt="John Doe" fallback="X" />);
      expect(screen.getByText('X')).toBeInTheDocument();
    });

    it('uses default "User" when no alt provided', () => {
      render(<Avatar />);
      expect(screen.getByText('US')).toBeInTheDocument();
    });

    it('handles names with extra spaces', () => {
      render(<Avatar alt="  John   Doe  " />);
      expect(screen.getByText('JD')).toBeInTheDocument();
    });
  });

  describe('Status Indicators', () => {
    it('displays online status indicator', () => {
      render(<Avatar alt="Test User" status="online" />);
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Status: online');
      expect(status).toHaveClass('bg-green-500');
    });

    it('displays offline status indicator', () => {
      render(<Avatar alt="Test User" status="offline" />);
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Status: offline');
      expect(status).toHaveClass('bg-gray-400');
    });

    it('displays away status indicator', () => {
      render(<Avatar alt="Test User" status="away" />);
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Status: away');
      expect(status).toHaveClass('bg-yellow-500');
    });

    it('displays busy status indicator', () => {
      render(<Avatar alt="Test User" status="busy" />);
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Status: busy');
      expect(status).toHaveClass('bg-red-500');
    });

    it('does not display status indicator when status is not provided', () => {
      render(<Avatar alt="Test User" />);
      const status = screen.queryByRole('status');
      expect(status).not.toBeInTheDocument();
    });
  });

  describe('Shape Variants', () => {
    it('renders circle shape by default', () => {
      const { container } = render(<Avatar alt="Test User" />);
      const avatar = container.querySelector('.rounded-full');
      expect(avatar).toBeInTheDocument();
    });

    it('renders circle shape when explicitly set', () => {
      const { container } = render(<Avatar alt="Test User" shape="circle" />);
      const avatar = container.querySelector('.rounded-full');
      expect(avatar).toBeInTheDocument();
    });

    it('renders square shape', () => {
      const { container } = render(<Avatar alt="Test User" shape="square" />);
      const avatar = container.querySelector('.rounded-lg');
      expect(avatar).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('provides alt text for images', () => {
      render(<Avatar src="https://example.com/avatar.jpg" alt="John Doe" />);
      const img = screen.getByRole('img');
      expect(img).toHaveAttribute('alt', 'John Doe');
    });

    it('provides status label for screen readers', () => {
      render(<Avatar alt="Test User" status="online" />);
      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-label', 'Status: online');
    });

    it('forwards ref correctly', () => {
      const ref = vi.fn();
      render(<Avatar ref={ref} alt="Test User" />);
      expect(ref).toHaveBeenCalled();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className', () => {
      const { container } = render(<Avatar alt="Test User" className="custom-class" />);
      const avatarContainer = container.firstChild;
      expect(avatarContainer).toHaveClass('custom-class');
    });

    it('merges custom className with default classes', () => {
      const { container } = render(<Avatar alt="Test User" className="custom-class" />);
      const avatarContainer = container.firstChild;
      expect(avatarContainer).toHaveClass('custom-class');
      expect(avatarContainer).toHaveClass('relative');
      expect(avatarContainer).toHaveClass('inline-flex');
    });
  });
});
