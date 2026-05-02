# Alert Component

A comprehensive, accessible alert component for displaying important messages to users with multiple variants, dismissible functionality, and action buttons.

## Features

- ✅ 4 semantic variants (info, success, warning, error)
- ✅ Default icons for each variant
- ✅ Custom icon support
- ✅ Title and description support
- ✅ Dismissible with close button
- ✅ Optional action button
- ✅ Entrance and exit animations
- ✅ Full accessibility support (ARIA attributes, keyboard navigation)
- ✅ Dark mode support
- ✅ Respects reduced motion preferences
- ✅ Smooth transitions and animations

## Usage

### Basic Usage

```jsx
import Alert from './components/ui/Alert';

function MyComponent() {
  return (
    <Alert
      variant="info"
      title="Information"
      description="This is an informational message."
    />
  );
}
```

### Variants

```jsx
<Alert
  variant="info"
  title="Information"
  description="Helpful information for the user."
/>

<Alert
  variant="success"
  title="Success"
  description="Operation completed successfully!"
/>

<Alert
  variant="warning"
  title="Warning"
  description="Please review this warning."
/>

<Alert
  variant="error"
  title="Error"
  description="An error occurred."
/>
```

### Title Only

```jsx
<Alert variant="success" title="Operation successful" />
```

### Description Only

```jsx
<Alert
  variant="info"
  description="This alert only has a description."
/>
```

### Dismissible Alert

```jsx
<Alert
  variant="warning"
  title="Temporary Notice"
  description="This can be dismissed."
  dismissible
  onDismiss={() => console.log('Alert dismissed')}
/>
```

### With Action Button

```jsx
import Button from './components/ui/Button';

<Alert
  variant="info"
  title="Update Available"
  description="A new version is available."
  action={
    <Button size="sm" variant="primary">
      Update Now
    </Button>
  }
/>
```

### With Multiple Actions

```jsx
<Alert
  variant="info"
  title="Confirm Action"
  description="Are you sure you want to proceed?"
  dismissible
  onDismiss={() => console.log('Cancelled')}
  action={
    <div className="flex gap-2">
      <Button size="sm" variant="primary">
        Confirm
      </Button>
      <Button size="sm" variant="ghost">
        Cancel
      </Button>
    </div>
  }
/>
```

### Custom Icon

```jsx
const CustomIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

<Alert
  variant="info"
  title="Custom Icon"
  description="This uses a custom icon."
  icon={<CustomIcon />}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | Visual style variant |
| `title` | `string` | `undefined` | Alert title |
| `description` | `string` | `undefined` | Alert description text |
| `dismissible` | `boolean` | `false` | Show dismiss button |
| `onDismiss` | `function` | `undefined` | Callback when alert is dismissed |
| `icon` | `ReactNode` | `undefined` | Custom icon (overrides default) |
| `action` | `ReactNode` | `undefined` | Optional action button or element |
| `className` | `string` | `''` | Additional CSS classes |

## Accessibility

The Alert component is fully accessible and includes:

### ARIA Attributes

- `role="alert"`: Identifies the element as an alert region
- `aria-live="polite"`: Announces changes to screen readers without interrupting
- `aria-atomic="true"`: Ensures entire alert content is read together
- `aria-label="Dismiss alert"`: Labels the dismiss button for screen readers
- `aria-hidden="true"`: Hides decorative icons from screen readers

### Keyboard Navigation

- Dismiss button is fully keyboard accessible with Tab navigation
- Focus visible indicators with ring outline
- Enter and Space keys trigger dismiss action

### Screen Reader Support

- Alert content is announced to screen readers via `aria-live`
- Dismiss button is properly labeled
- Icons are hidden from screen readers to avoid confusion

### Motion Preferences

- Respects `prefers-reduced-motion` system setting
- Simplified animations when reduced motion is preferred
- Full animations with scale and fade when motion is allowed

## Styling

The Alert component uses Tailwind CSS classes and supports dark mode:

### Variant Styles

- **Info**: Blue color scheme with info icon (circle with 'i')
- **Success**: Green color scheme with checkmark icon
- **Warning**: Yellow/orange color scheme with warning triangle icon
- **Error**: Red color scheme with error circle icon

### Dark Mode

All variants include dark mode styling:
- Adjusted background colors for dark theme
- Adjusted border colors for visibility
- Adjusted text colors for proper contrast
- Adjusted button hover states

### Custom Styling

```jsx
<Alert
  variant="info"
  title="Custom Styled"
  description="Additional classes applied."
  className="shadow-lg border-2"
/>
```

## Animation

### Entrance Animation

Alerts animate in with:
- Fade in (opacity 0 → 1)
- Slight scale (0.95 → 1)
- Slight upward movement (y: -10 → 0)
- Spring physics for natural motion

### Exit Animation

When dismissed, alerts animate out with:
- Fade out (opacity 1 → 0)
- Scale down (1 → 0.95)
- Smooth transition

### Reduced Motion

When `prefers-reduced-motion` is enabled:
- Only opacity animation is used
- No scale or movement animations
- Respects user accessibility preferences

## Best Practices

### Do's ✅

- Use appropriate variant for the message type
- Provide clear, concise titles
- Use descriptions for additional context
- Make alerts dismissible when appropriate
- Use action buttons for next steps
- Respect user's motion preferences

### Don'ts ❌

- Don't use error variant for non-error messages
- Don't make critical alerts dismissible
- Don't use overly long text
- Don't stack too many alerts at once
- Don't override accessibility features
- Don't ignore dark mode styling

## Real-World Examples

### Success Notification

```jsx
<Alert
  variant="success"
  title="Payment Successful"
  description="Your payment of $49.99 has been processed."
  dismissible
  onDismiss={() => console.log('Dismissed')}
  action={
    <Button size="sm" variant="ghost">
      View Receipt
    </Button>
  }
/>
```

### Error Message

```jsx
<Alert
  variant="error"
  title="Form Validation Failed"
  description="Please correct the errors before submitting."
  action={
    <Button size="sm" variant="outline">
      Review Errors
    </Button>
  }
/>
```

### Warning with Action

```jsx
<Alert
  variant="warning"
  title="Session Expiring Soon"
  description="Your session will expire in 5 minutes."
  dismissible
  onDismiss={() => console.log('Dismissed')}
  action={
    <Button size="sm" variant="primary">
      Extend Session
    </Button>
  }
/>
```

### Information Banner

```jsx
<Alert
  variant="info"
  title="New Features Available"
  description="Check out the latest features we've added."
  dismissible
  onDismiss={() => console.log('Dismissed')}
  action={
    <Button size="sm" variant="ghost">
      Take a Tour
    </Button>
  }
/>
```

## Component Structure

```
Alert
├── Icon (default or custom)
├── Content
│   ├── Title (optional)
│   ├── Description (optional)
│   └── Action (optional)
└── Dismiss Button (optional)
```

## Examples

See `Alert.example.jsx` for comprehensive usage examples including:
- All variants
- Title only and description only
- Dismissible alerts
- Alerts with actions
- Custom icons
- Long content handling
- Real-world scenarios
- Accessibility features
- Dark mode support
- Animation behavior

## Requirements Validation

This component satisfies the following requirements:

- **Requirement 2.10**: Alert components with icons and dismissible actions
- **Requirement 12.2**: Hover effects and animations
- **Requirement 12.5**: Entrance and exit animations with Framer Motion
- **Requirement 12.9**: Respects reduced motion preferences
- **Requirement 14.4**: Dark mode color adjustments
- **Requirement 14.5**: Sufficient contrast ratios in both themes
- **Requirement 16.1**: Keyboard navigation support
- **Requirement 16.2**: ARIA labels and descriptions
- **Requirement 16.3**: Focus indicators
- **Requirement 16.5**: Color contrast ratios meet WCAG AA standards
- **Requirement 16.9**: Reduced motion support
- **Requirement 20.1**: Consistent spacing
- **Requirement 20.2**: Consistent border radius
- **Requirement 20.4**: Consistent icon sizes

## Browser Support

The Alert component works in all modern browsers that support:
- CSS Grid and Flexbox
- CSS Custom Properties
- Framer Motion (React 18+)
- Modern JavaScript (ES6+)

## Performance

- Lightweight component with minimal re-renders
- Animations use GPU-accelerated properties
- Efficient event listeners with proper cleanup
- Optimized for accessibility without performance cost
