import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MessageBubble from './MessageBubble';

// Mock the hooks
vi.mock('../../hooks/useTheme', () => ({
  useTheme: () => ({ theme: 'light' }),
}));

vi.mock('../../hooks/useReducedMotion', () => ({
  useReducedMotion: () => false,
}));

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }) => <div {...props}>{children}</div>,
  },
}));

describe('MessageBubble', () => {
  beforeEach(() => {
    // Mock clipboard API
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: vi.fn(() => Promise.resolve()),
      },
      writable: true,
      configurable: true,
    });
  });

  it('renders user message with correct styling', () => {
    const message = {
      id: '1',
      role: 'user',
      content: 'Hello, AI!',
      timestamp: new Date(),
    };

    const { container } = render(<MessageBubble message={message} />);

    expect(screen.getByText('Hello, AI!')).toBeInTheDocument();
    
    // Check for user message styling
    const messageBubble = container.querySelector('.bg-brand-500');
    expect(messageBubble).toBeInTheDocument();
  });

  it('renders AI message with correct styling', () => {
    const message = {
      id: '2',
      role: 'assistant',
      content: 'Hello, human!',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    expect(screen.getByText('Hello, human!')).toBeInTheDocument();
  });

  it('renders markdown in AI messages', () => {
    const message = {
      id: '3',
      role: 'assistant',
      content: '**Bold text** and *italic text*',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    const boldElement = screen.getByText('Bold text');
    expect(boldElement.tagName).toBe('STRONG');

    const italicElement = screen.getByText('italic text');
    expect(italicElement.tagName).toBe('EM');
  });

  it('renders code blocks with syntax highlighting', () => {
    const message = {
      id: '4',
      role: 'assistant',
      content: '```javascript\nconst x = 42;\n```',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    expect(screen.getByText('javascript')).toBeInTheDocument();
    expect(screen.getByText('Copy')).toBeInTheDocument();
  });

  it('copies code to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn(() => Promise.resolve());
    
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: writeTextMock,
      },
      writable: true,
      configurable: true,
    });

    const message = {
      id: '5',
      role: 'assistant',
      content: '```javascript\nconst x = 42;\n```',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    const copyButton = screen.getByRole('button', { name: /copy code/i });
    await user.click(copyButton);

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith('const x = 42;');
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('displays timestamp with relative formatting', () => {
    const message = {
      id: '6',
      role: 'user',
      content: 'Test message',
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    };

    render(<MessageBubble message={message} />);

    expect(screen.getByText('5m ago')).toBeInTheDocument();
  });

  it('displays "Just now" when no timestamp provided', () => {
    const message = {
      id: '7',
      role: 'user',
      content: 'Test message',
    };

    render(<MessageBubble message={message} />);

    expect(screen.getByText('Just now')).toBeInTheDocument();
  });

  it('renders user avatar for user messages', () => {
    const message = {
      id: '8',
      role: 'user',
      content: 'Test',
      timestamp: new Date(),
    };

    const { container } = render(<MessageBubble message={message} />);

    // Check for user avatar (gradient background)
    const avatar = container.querySelector('.from-gray-400');
    expect(avatar).toBeInTheDocument();
  });

  it('renders AI avatar for AI messages', () => {
    const message = {
      id: '9',
      role: 'assistant',
      content: 'Test',
      timestamp: new Date(),
    };

    const { container } = render(<MessageBubble message={message} />);

    // Check for AI avatar (brand gradient)
    const avatar = container.querySelector('.from-brand-500');
    expect(avatar).toBeInTheDocument();
  });

  it('renders inline code correctly', () => {
    const message = {
      id: '10',
      role: 'assistant',
      content: 'Use `console.log()` for debugging',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    const inlineCode = screen.getByText('console.log()');
    expect(inlineCode.tagName).toBe('CODE');
  });

  it('renders links with correct attributes', () => {
    const message = {
      id: '11',
      role: 'assistant',
      content: '[Click here](https://example.com)',
      timestamp: new Date(),
    };

    render(<MessageBubble message={message} />);

    const link = screen.getByText('Click here');
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
