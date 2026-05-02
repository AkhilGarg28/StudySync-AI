# MessageBubble Component

A chat message component with distinct styling for user and AI messages, markdown rendering, syntax highlighting, and code copying functionality.

## Features

- **Distinct Styling**: Different visual styles for user vs AI messages
- **Markdown Rendering**: Full markdown support for AI responses including:
  - Bold, italic, and inline code
  - Headings (h1, h2, h3)
  - Lists (ordered and unordered)
  - Links with external target
  - Blockquotes
- **Syntax Highlighting**: Code blocks with language-specific syntax highlighting
- **Copy to Clipboard**: One-click code copying with visual feedback
- **Timestamps**: Relative time formatting (e.g., "5m ago", "2h ago")
- **Avatars**: User and AI avatars with gradient backgrounds
- **Animations**: Smooth entrance animations with spring physics
- **Accessibility**: Respects reduced motion preferences
- **Dark Mode**: Full dark mode support

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `message` | `Object` | Yes | Message object containing role, content, timestamp, and id |
| `message.id` | `string` | Yes | Unique message identifier |
| `message.role` | `string` | Yes | Message role: 'user', 'assistant', or 'ai' |
| `message.content` | `string` | Yes | Message content (plain text for user, markdown for AI) |
| `message.timestamp` | `Date` | No | Message timestamp for relative time display |

## Usage

### Basic Usage

```jsx
import MessageBubble from './components/ai/MessageBubble';

function ChatWindow() {
  const message = {
    id: '1',
    role: 'user',
    content: 'Hello, AI!',
    timestamp: new Date(),
  };

  return <MessageBubble message={message} />;
}
```

### AI Message with Markdown

```jsx
const aiMessage = {
  id: '2',
  role: 'assistant',
  content: `Here's how to use **React hooks**:

1. Import the hook
2. Call it in your component
3. Use the returned value

\`\`\`javascript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

For more info, visit [React docs](https://react.dev).`,
  timestamp: new Date(),
};

return <MessageBubble message={aiMessage} />;
```

### Message List

```jsx
function ChatWindow({ messages }) {
  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}
```

## Styling

### User Messages
- Right-aligned layout
- Brand-colored background (`bg-brand-500`)
- White text
- Gray gradient avatar
- Rounded corners with small notch on top-right

### AI Messages
- Left-aligned layout
- White background (light mode) / Dark gray (dark mode)
- Dark text with border
- Brand gradient avatar with Bot icon
- Rounded corners with small notch on top-left

### Code Blocks
- Language label in header
- Copy button with success feedback
- Syntax highlighting based on theme
- Rounded corners with dark header

## Supported Markdown Features

### Text Formatting
- **Bold**: `**text**` or `__text__`
- *Italic*: `*text*` or `_text_`
- `Inline code`: `` `code` ``

### Headings
```markdown
# Heading 1
## Heading 2
### Heading 3
```

### Lists
```markdown
- Unordered item 1
- Unordered item 2

1. Ordered item 1
2. Ordered item 2
```

### Links
```markdown
[Link text](https://example.com)
```

### Code Blocks
````markdown
```javascript
const x = 42;
console.log(x);
```
````

### Blockquotes
```markdown
> This is a quote
```

## Supported Languages for Syntax Highlighting

The component supports syntax highlighting for all languages supported by `react-syntax-highlighter`, including:

- JavaScript/TypeScript
- Python
- Java
- C/C++
- HTML/CSS
- SQL
- Bash/Shell
- And many more...

## Accessibility

- **Keyboard Navigation**: Copy button is keyboard accessible
- **Screen Readers**: Proper ARIA labels on interactive elements
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Focus Indicators**: Visible focus states on interactive elements

## Dependencies

- `react` - Core React library
- `framer-motion` - Animation library
- `react-markdown` - Markdown rendering
- `react-syntax-highlighter` - Code syntax highlighting
- `lucide-react` - Icon library
- Custom hooks: `useTheme`, `useReducedMotion`
- Custom utilities: `cn`, `timeAgo`

## Theme Support

The component automatically adapts to the current theme:

- **Light Mode**: Light backgrounds, dark text, `oneLight` syntax theme
- **Dark Mode**: Dark backgrounds, light text, `oneDark` syntax theme

## Animation Behavior

- **Default**: Smooth entrance animation with spring physics
- **Reduced Motion**: No animations when user prefers reduced motion
- **Copy Feedback**: 2-second success state after copying code

## Examples

### Simple User Message
```jsx
<MessageBubble
  message={{
    id: '1',
    role: 'user',
    content: 'What is React?',
    timestamp: new Date(),
  }}
/>
```

### AI Response with Code
```jsx
<MessageBubble
  message={{
    id: '2',
    role: 'assistant',
    content: `React is a JavaScript library for building user interfaces.

\`\`\`jsx
function App() {
  return <h1>Hello, React!</h1>;
}
\`\`\``,
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  }}
/>
```

### Message Without Timestamp
```jsx
<MessageBubble
  message={{
    id: '3',
    role: 'user',
    content: 'Thanks!',
  }}
/>
// Displays "Just now" as timestamp
```

## Testing

The component includes comprehensive tests covering:

- User and AI message rendering
- Markdown rendering
- Code block syntax highlighting
- Copy to clipboard functionality
- Timestamp formatting
- Avatar rendering
- Inline code rendering
- Link rendering with correct attributes

Run tests with:
```bash
npm test -- MessageBubble.test.jsx
```

## Requirements Validation

This component validates the following requirements:

- **4.1**: Distinct styling for user and AI messages
- **4.3**: Code blocks with syntax highlighting and copy buttons
- **4.7**: Timestamps with relative time formatting
- **4.8**: Markdown rendering in AI responses
- **4.9**: Message entrance animations

## Browser Support

- Modern browsers with ES6+ support
- Clipboard API support for copy functionality
- CSS Grid and Flexbox support
