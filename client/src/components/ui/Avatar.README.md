# Avatar Component

A flexible and accessible Avatar component for displaying user profile images with status indicators and fallback support.

## Features

- **Multiple Sizes**: 6 size variants (xs, sm, md, lg, xl, 2xl)
- **Image Loading**: Automatic image loading with fallback to initials
- **Status Indicators**: Visual status dots (online, offline, away, busy)
- **Shape Variants**: Circle or square shapes
- **Fallback Support**: Automatic initials generation or custom fallback text
- **Accessibility**: Full ARIA support and keyboard navigation
- **Dark Mode**: Automatic dark mode support
- **Error Handling**: Graceful fallback when images fail to load

## Usage

### Basic Usage

```jsx
import Avatar from './components/ui/Avatar';

function MyComponent() {
  return <Avatar alt="John Doe" />;
}
```

### With Image

```jsx
<Avatar 
  src="https://example.com/avatar.jpg" 
  alt="John Doe" 
/>
```

### With Status Indicator

```jsx
<Avatar 
  src="https://example.com/avatar.jpg" 
  alt="John Doe" 
  status="online"
/>
```

### Different Sizes

```jsx
<Avatar size="xs" alt="Tiny" />
<Avatar size="sm" alt="Small" />
<Avatar size="md" alt="Medium" /> {/* Default */}
<Avatar size="lg" alt="Large" />
<Avatar size="xl" alt="Extra Large" />
<Avatar size="2xl" alt="Huge" />
```

### Shape Variants

```jsx
<Avatar shape="circle" alt="Circle" /> {/* Default */}
<Avatar shape="square" alt="Square" />
```

### Custom Fallback

```jsx
<Avatar alt="John Doe" fallback="JD" />
<Avatar alt="Admin User" fallback="A" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | - | Image URL for the avatar |
| `alt` | `string` | `'User'` | Alt text for image (also used for initials) |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | `'md'` | Avatar size |
| `status` | `'online' \| 'offline' \| 'away' \| 'busy'` | - | Status indicator |
| `fallback` | `string` | - | Custom fallback text (overrides initials) |
| `shape` | `'circle' \| 'square'` | `'circle'` | Avatar shape |
| `className` | `string` | - | Additional CSS classes |

## Size Reference

| Size | Dimensions | Use Case |
|------|------------|----------|
| `xs` | 24px | Compact lists, inline mentions |
| `sm` | 32px | Dense lists, chat messages |
| `md` | 40px | Standard lists, navigation |
| `lg` | 48px | Prominent lists, cards |
| `xl` | 64px | Profile headers, featured users |
| `2xl` | 96px | Large profile displays |

## Status Colors

| Status | Color | Use Case |
|--------|-------|----------|
| `online` | Green | User is active |
| `offline` | Gray | User is not available |
| `away` | Yellow | User is idle/away |
| `busy` | Red | User is in do-not-disturb mode |

## Examples

### User List with Status

```jsx
function UserList({ users }) {
  return (
    <div className="space-y-2">
      {users.map(user => (
        <div key={user.id} className="flex items-center gap-3">
          <Avatar 
            src={user.avatar}
            alt={user.name}
            status={user.status}
            size="md"
          />
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-gray-500">{user.status}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

### Avatar Group (Stacked)

```jsx
function AvatarGroup({ users }) {
  return (
    <div className="flex -space-x-2">
      {users.slice(0, 3).map(user => (
        <Avatar 
          key={user.id}
          src={user.avatar}
          alt={user.name}
          size="md"
          className="ring-2 ring-white"
        />
      ))}
      {users.length > 3 && (
        <Avatar 
          fallback={`+${users.length - 3}`}
          size="md"
          className="ring-2 ring-white"
        />
      )}
    </div>
  );
}
```

### Profile Header

```jsx
function ProfileHeader({ user }) {
  return (
    <div className="flex items-center gap-4">
      <Avatar 
        src={user.avatar}
        alt={user.name}
        status={user.status}
        size="2xl"
      />
      <div>
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-gray-600">{user.bio}</p>
      </div>
    </div>
  );
}
```

### Chat Message

```jsx
function ChatMessage({ message }) {
  return (
    <div className="flex gap-2">
      <Avatar 
        src={message.user.avatar}
        alt={message.user.name}
        size="sm"
      />
      <div>
        <p className="font-medium text-sm">{message.user.name}</p>
        <p className="text-gray-700">{message.content}</p>
      </div>
    </div>
  );
}
```

## Accessibility

The Avatar component follows accessibility best practices:

- **Alt Text**: Images include descriptive alt text
- **Status Labels**: Status indicators have `aria-label` for screen readers
- **Role Attributes**: Status indicators use `role="status"` for announcements
- **Keyboard Support**: Fully accessible via keyboard navigation
- **Color Contrast**: Meets WCAG AA standards in both light and dark modes

## Behavior

### Image Loading

1. When `src` is provided, the component attempts to load the image
2. While loading, initials are displayed as a placeholder
3. On successful load, the image fades in smoothly
4. On error, the component falls back to displaying initials

### Initials Generation

- **Two-word names**: First letter of each word (e.g., "John Doe" → "JD")
- **Single-word names**: First two letters (e.g., "Alice" → "AL")
- **Custom fallback**: Use the `fallback` prop to override automatic generation

### Status Indicator

- Positioned at bottom-right corner
- Scales proportionally with avatar size
- Has white border for visibility against any background
- Includes accessible label for screen readers

## Styling

The component uses Tailwind CSS and supports:

- **Dark Mode**: Automatic color adjustments
- **Custom Classes**: Add additional styles via `className` prop
- **Theme Integration**: Uses brand colors from design system
- **Responsive**: Works at all screen sizes

## Testing

The component includes comprehensive tests covering:

- All size variants
- Image loading and error handling
- Fallback initials generation
- Status indicators
- Shape variants
- Accessibility features
- Custom styling

Run tests with:

```bash
npm test Avatar.test.jsx
```

## Related Components

- **Badge**: For displaying user roles or counts
- **Card**: For containing user information
- **Button**: For interactive avatar actions

## Design System

This component implements:

- **Requirements 2.6**: Avatar components with fallback initials and status indicators
- **Requirements 20.4**: Consistent icon sizes and styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy image loading
- Optimized re-renders with React.forwardRef
- Minimal DOM updates
- Efficient event handlers
