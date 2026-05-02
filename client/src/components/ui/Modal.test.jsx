import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Modal from './Modal';

describe('Modal Component', () => {
  let onCloseMock;

  beforeEach(() => {
    onCloseMock = vi.fn();
  });

  afterEach(() => {
    // Clean up body overflow style
    document.body.style.overflow = '';
  });

  describe('Rendering', () => {
    it('should not render when isOpen is false', () => {
      render(
        <Modal isOpen={false} onClose={onCloseMock}>
          <div>Modal Content</div>
        </Modal>
      );

      expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
    });

    it('should render when isOpen is true', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock}>
          <div>Modal Content</div>
        </Modal>
      );

      expect(screen.getByText('Modal Content')).toBeInTheDocument();
    });

    it('should render title when provided', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} title="Test Modal">
          <div>Content</div>
        </Modal>
      );

      expect(screen.getByText('Test Modal')).toBeInTheDocument();
    });

    it('should render close button when showCloseButton is true', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} showCloseButton={true}>
          <div>Content</div>
        </Modal>
      );

      expect(screen.getByLabelText('Close modal')).toBeInTheDocument();
    });

    it('should not render close button when showCloseButton is false', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} showCloseButton={false}>
          <div>Content</div>
        </Modal>
      );

      expect(screen.queryByLabelText('Close modal')).not.toBeInTheDocument();
    });
  });

  describe('Size Variants', () => {
    it('should apply sm size class', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} size="sm" title="Small Modal">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('max-w-md');
    });

    it('should apply md size class (default)', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} title="Medium Modal">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('max-w-lg');
    });

    it('should apply lg size class', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} size="lg" title="Large Modal">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('max-w-2xl');
    });

    it('should apply xl size class', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} size="xl" title="XL Modal">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('max-w-4xl');
    });

    it('should apply full size class', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} size="full" title="Full Modal">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('max-w-[95vw]');
    });
  });

  describe('Close Functionality', () => {
    it('should call onClose when close button is clicked', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} showCloseButton={true}>
          <div>Content</div>
        </Modal>
      );

      const closeButton = screen.getByLabelText('Close modal');
      fireEvent.click(closeButton);

      expect(onCloseMock).toHaveBeenCalledTimes(1);
    });

    it('should call onClose when Escape key is pressed', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} closeOnEsc={true}>
          <div>Content</div>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });

      expect(onCloseMock).toHaveBeenCalledTimes(1);
    });

    it('should not call onClose when Escape key is pressed and closeOnEsc is false', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} closeOnEsc={false}>
          <div>Content</div>
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape' });

      expect(onCloseMock).not.toHaveBeenCalled();
    });

    it('should call onClose when backdrop is clicked', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} closeOnOverlayClick={true}>
          <div>Content</div>
        </Modal>
      );

      const backdrop = screen.getByRole('dialog').parentElement.querySelector('[aria-hidden="true"]');
      fireEvent.click(backdrop);

      expect(onCloseMock).toHaveBeenCalledTimes(1);
    });

    it('should not call onClose when backdrop is clicked and closeOnOverlayClick is false', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} closeOnOverlayClick={false}>
          <div>Content</div>
        </Modal>
      );

      const backdrop = screen.getByRole('dialog').parentElement.querySelector('[aria-hidden="true"]');
      fireEvent.click(backdrop);

      expect(onCloseMock).not.toHaveBeenCalled();
    });
  });

  describe('Body Scroll Lock', () => {
    it('should lock body scroll when modal opens', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock}>
          <div>Content</div>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('hidden');
    });

    it('should restore body scroll when modal closes', () => {
      const { rerender } = render(
        <Modal isOpen={true} onClose={onCloseMock}>
          <div>Content</div>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('hidden');

      rerender(
        <Modal isOpen={false} onClose={onCloseMock}>
          <div>Content</div>
        </Modal>
      );

      expect(document.body.style.overflow).toBe('');
    });
  });

  describe('Accessibility', () => {
    it('should have role="dialog"', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock}>
          <div>Content</div>
        </Modal>
      );

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('should have aria-modal="true"', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock}>
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal).toHaveAttribute('aria-modal', 'true');
    });

    it('should have aria-labelledby when title is provided', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} title="Test Title">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      const titleElement = screen.getByText('Test Title');
      
      expect(modal).toHaveAttribute('aria-labelledby');
      expect(titleElement).toHaveAttribute('id', modal.getAttribute('aria-labelledby'));
    });

    it('should trap focus within modal', async () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} title="Focus Test">
          <button>First Button</button>
          <button>Second Button</button>
          <button>Third Button</button>
        </Modal>
      );

      const buttons = screen.getAllByRole('button');
      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];

      // Focus last button
      lastButton.focus();
      expect(document.activeElement).toBe(lastButton);

      // Tab should cycle to first button
      fireEvent.keyDown(document, { key: 'Tab' });
      
      await waitFor(() => {
        expect(document.activeElement).toBe(firstButton);
      });
    });

    it('should handle Shift+Tab for reverse focus trap', async () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} title="Focus Test">
          <button>First Button</button>
          <button>Second Button</button>
          <button>Third Button</button>
        </Modal>
      );

      const buttons = screen.getAllByRole('button');
      const firstButton = buttons[0];
      const lastButton = buttons[buttons.length - 1];

      // Focus first button
      firstButton.focus();
      expect(document.activeElement).toBe(firstButton);

      // Shift+Tab should cycle to last button
      fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
      
      await waitFor(() => {
        expect(document.activeElement).toBe(lastButton);
      });
    });
  });

  describe('Custom className', () => {
    it('should apply custom className to modal content', () => {
      render(
        <Modal isOpen={true} onClose={onCloseMock} className="custom-class" title="Test">
          <div>Content</div>
        </Modal>
      );

      const modal = screen.getByRole('dialog');
      expect(modal.className).toContain('custom-class');
    });
  });
});
