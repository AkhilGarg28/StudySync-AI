# Badge Component

A versatile Badge component for displaying labels, status indicators, and tags with multiple variants and sizes.

## Features

- **6 Color Variants**: default, success, warning, error, info, brand
- **3 Sizes**: sm, md, lg
- **Dot Indicator**: Optional status dot for visual emphasis
- **Removable**: Optional close button with callback
- **Dark Mode**: Full dark mode support
- **Accessibility**: Proper ARIA attributes and keyboard support

## Usage

### Basic Badge

```jsx
import Badge from './components/ui/Badge';

function MyComponent() {
  return <Badge>Default Badge</Badge>;
}
```

### Variants

```jsx
<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>
<Badge variant="brand">Brand</Badge>
```

### Sizes

```jsx
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>
```

### With Dot Indicator

```jsx
<Badge dot variant="success">Online</Badge>
<Badge dot variant="warning">Away</Badge>
<Badge dot variant="error">Busy</Badge>
```

### Removable Badge

```jsx
<Badge 
  removable 
  onRemove={() => console.log('Badge removed')}
  variant="brand"
>
  Removable Tag
</Badge>
```

### Combined Features

```jsx
<Badge 
  dot 
  removable 
  variant="success" 
  size="lg"
  onRemove={handleRemove}
>
  Active Session
</Badge>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info' \| 'brand'` | `'default'` | Badge color variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Badge size |
| `dot` | `boolean` | `false` | Show dot indicator |
| `removable` | `boolean` | `false` | Show remove button |
| `onRemove` | `(event: MouseEvent) => void` | `undefined` | Callback when remove button is clicked |
| `children` | `ReactNode` | - | Badge content |
| `className` | `string` | `''` | Additional CSS classes |

## Variants

### Default
Gray background, suitable for neutral labels and tags.

### Success
Green background, indicates successful operations or positive status.

### Warning
Yellow background, indicates warnings or items requiring attention.

### Error
Red background, indicates errors or critical issues.

### Info
Blue background, indicates informational content.

### Brand
Purple background, matches the brand color for emphasis.

## Sizes

### Small (sm)
- Text: `text-xs`
- Padding: `px-2 py-0.5`
- Gap: `gap-1`
- Dot: `w-1.5 h-1.5`
- Remove button: `w-3 h-3`

### Medium (md) - Default
- Text: `text-sm`
- Padding: `px-2.5 py-0.5`
- Gap: `gap-1.5`
- Dot: `w-2 h-2`
- Remove button: `w-3.5 h-3.5`

### Large (lg)
- Text: `text-base`
- Padding: `px-3 py-1`
- Gap: `gap-2`
- Dot: `w-2.5 h-2.5`
- Remove button: `w-4 h-4`

## Use Cases

### Status Indicators
```jsx
<Badge dot variant="success">Online</Badge>
<Badge dot variant="warning">Away</Badge>
<Badge dot variant="error">Offline</Badge>
```

### Category Tags
```jsx
<Badge variant="info" size="sm">Mathematics</Badge>
<Badge variant="success" size="sm">Science</Badge>
<Badge variant="brand" size="sm">Literature</Badge>
```

### Notification Counts
```jsx
<div className="relative">
  <button>Messages</button>
  <Badge variant="error" size="sm" className="absolute -top-2 -right-2">
    3
  </Badge>
</div>
```

### Removable Tags
```jsx
{tags.map((tag, index) => (
  <Badge
    key={index}
    variant="brand"
    removable
    onRemove={() => removeTag(index)}
  >
    {tag}
  </Badge>
))}
```

## Accessibility

- **ARIA Attributes**: Dot indicators have `aria-hidden="true"` as they are decorative
- **Remove Button**: Has `aria-label="Remove"` for screen readers
- **Keyboard Support**: Remove button is keyboard accessible
- **Focus Management**: Remove button has visible focus indicators
- **Event Handling**: Remove button stops event propagation to prevent unwanted parent interactions

## Dark Mode

The Badge component automatically adapts to dark mode using Tailwind's dark mode classes:

```jsx
// Light mode: bg-brand-50 text-brand-700
// Dark mode: bg-brand-900/20 text-brand-400
<Badge variant="brand">Brand Badge</Badge>
```

All variants have optimized colors for both light and dark themes.

## Styling

### Custom Classes
Add custom classes to extend or override default styles:

```jsx
<Badge className="shadow-lg hover:scale-105 transition-transform">
  Custom Styled
</Badge>
```

### Positioning
Use utility classes for positioning (e.g., notification badges):

```jsx
<Badge className="absolute -top-2 -right-2" variant="error" size="sm">
  5
</Badge>
```

## Best Practices

1. **Choose Appropriate Variants**: Use semantic variants (success, warning, error) for status indicators
2. **Size Consistency**: Use consistent sizes within the same context
3. **Dot Indicators**: Use dots for status badges to provide visual emphasis
4. **Removable Tags**: Provide clear feedback when tags are removed
5. **Accessibility**: Always provide meaningful content, not just icons
6. **Performance**: Use `onRemove` callback efficiently, avoid creating new functions on each render

## Examples

See `Badge.example.jsx` for comprehensive examples of all features and use cases.

## Related Components

- **Button**: For actionable elements
- **Avatar**: For user profile indicators
- **Alert**: For larger status messages
- **Tooltip**: For additional context on hover

## Requirements

**Validates: Requirements 2.5, 20.4**

- Requirement 2.5: Component Library SHALL provide Badge components with color variants and sizes
- Requirement 20.4: UI System SHALL maintain consistent icon sizes and styles
