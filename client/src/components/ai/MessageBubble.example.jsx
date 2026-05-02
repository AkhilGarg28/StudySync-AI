import React from 'react';
import MessageBubble from './MessageBubble';

/**
 * MessageBubble Component Examples
 * 
 * Demonstrates various use cases of the MessageBubble component
 */

// Example messages
const exampleMessages = [
  {
    id: '1',
    role: 'user',
    content: 'Hello! Can you help me understand React hooks?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
  },
  {
    id: '2',
    role: 'assistant',
    content: `Of course! **React hooks** are functions that let you use state and other React features in functional components.

Here are the most common hooks:

1. **useState** - Manages component state
2. **useEffect** - Handles side effects
3. **useContext** - Accesses context values

Let me show you a simple example:

\`\`\`javascript
import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
\`\`\`

This component uses \`useState\` to track the count and \`useEffect\` to update the page title.`,
    timestamp: new Date(Date.now() - 9 * 60 * 1000), // 9 minutes ago
  },
  {
    id: '3',
    role: 'user',
    content: 'That makes sense! What about useEffect cleanup?',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  },
  {
    id: '4',
    role: 'assistant',
    content: `Great question! **Cleanup functions** in \`useEffect\` are important for preventing memory leaks.

Here's how they work:

\`\`\`javascript
useEffect(() => {
  // Setup: Subscribe to something
  const subscription = api.subscribe(data => {
    console.log(data);
  });
  
  // Cleanup: Unsubscribe when component unmounts
  return () => {
    subscription.unsubscribe();
  };
}, []);
\`\`\`

The cleanup function runs:
- Before the effect runs again (if dependencies change)
- When the component unmounts

> **Tip**: Always clean up subscriptions, timers, and event listeners!

For more details, check the [React documentation](https://react.dev/reference/react/useEffect).`,
    timestamp: new Date(Date.now() - 4 * 60 * 1000), // 4 minutes ago
  },
  {
    id: '5',
    role: 'user',
    content: 'Perfect! Thanks for the clear explanation.',
    timestamp: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
  },
];

// Example 1: Basic message list
export function BasicExample() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-6">Basic Message List</h2>
      {exampleMessages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}

// Example 2: User message only
export function UserMessageExample() {
  const userMessage = {
    id: 'user-1',
    role: 'user',
    content: 'This is a user message with some text.',
    timestamp: new Date(),
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">User Message</h2>
      <MessageBubble message={userMessage} />
    </div>
  );
}

// Example 3: AI message with markdown
export function AIMessageExample() {
  const aiMessage = {
    id: 'ai-1',
    role: 'assistant',
    content: `Here's a message with **bold**, *italic*, and \`inline code\`.

### Features:
- Markdown support
- Syntax highlighting
- Code copying

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
\`\`\``,
    timestamp: new Date(),
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">AI Message with Markdown</h2>
      <MessageBubble message={aiMessage} />
    </div>
  );
}

// Example 4: Multiple code blocks
export function MultipleCodeBlocksExample() {
  const message = {
    id: 'multi-code',
    role: 'assistant',
    content: `Here are examples in different languages:

**JavaScript:**
\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

**Python:**
\`\`\`python
greeting = "Hello, World!"
print(greeting)
\`\`\`

**HTML:**
\`\`\`html
<!DOCTYPE html>
<html>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>
\`\`\``,
    timestamp: new Date(),
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Multiple Code Blocks</h2>
      <MessageBubble message={message} />
    </div>
  );
}

// Example 5: Message without timestamp
export function NoTimestampExample() {
  const message = {
    id: 'no-time',
    role: 'user',
    content: 'This message has no timestamp.',
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Message Without Timestamp</h2>
      <MessageBubble message={message} />
      <p className="text-sm text-gray-500 mt-4">
        Note: Displays "Just now" when no timestamp is provided
      </p>
    </div>
  );
}

// Example 6: Long conversation
export function LongConversationExample() {
  const conversation = [
    {
      id: 'c1',
      role: 'user',
      content: 'What is the difference between let and const?',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: 'c2',
      role: 'assistant',
      content: `Both \`let\` and \`const\` are block-scoped, but:

- **let**: Can be reassigned
- **const**: Cannot be reassigned (but objects/arrays can be mutated)

\`\`\`javascript
let x = 1;
x = 2; // ✅ Works

const y = 1;
y = 2; // ❌ Error

const arr = [1, 2];
arr.push(3); // ✅ Works (mutation)
arr = [4, 5]; // ❌ Error (reassignment)
\`\`\``,
      timestamp: new Date(Date.now() - 29 * 60 * 1000),
    },
    {
      id: 'c3',
      role: 'user',
      content: 'So I should use const by default?',
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
    },
    {
      id: 'c4',
      role: 'assistant',
      content: `Yes! **Best practice**: Use \`const\` by default, only use \`let\` when you need to reassign.

This makes your code more predictable and easier to understand.`,
      timestamp: new Date(Date.now() - 24 * 60 * 1000),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h2 className="text-2xl font-bold mb-6">Long Conversation</h2>
      {conversation.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}

// Default export with all examples
export default function MessageBubbleExamples() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="space-y-16">
        <BasicExample />
        <div className="border-t border-gray-200 dark:border-gray-700" />
        <UserMessageExample />
        <div className="border-t border-gray-200 dark:border-gray-700" />
        <AIMessageExample />
        <div className="border-t border-gray-200 dark:border-gray-700" />
        <MultipleCodeBlocksExample />
        <div className="border-t border-gray-200 dark:border-gray-700" />
        <NoTimestampExample />
        <div className="border-t border-gray-200 dark:border-gray-700" />
        <LongConversationExample />
      </div>
    </div>
  );
}
