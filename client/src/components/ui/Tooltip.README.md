# Tooltip Component

A fully accessible tooltip component with smart positioning, animations, and keyboard support.

**Validates Requirements:** 2.7, 16.2

## Features

- ✅ **Smart Positioning**: Automatically adjusts placement when tooltip would appear off-screen
- ✅ **Multiple Placements**: Support for top, bottom, left, and right positioning
- ✅ **Configurable Delay**: Control when tooltips appear after hover/focus
- ✅ **Smooth Animations**: Entrance and exit animations with Framer Motion
- ✅ **Full Accessibility**: ARIA attributes, keyboard support, and screen reader friendly
- ✅ **Arrow Pointer**: Visual arrow pointing to the trigger element
- ✅ **Dark Mode Support**: Adapts to light and dark themes
- ✅ **Flexible Content**: Supports both string and ReactNode content

## Usage

### Basic Example

```jsx
import Tooltip from './components/ui/Tooltip';
import Button from './components/ui/Button';

function MyComponent() {
  return (
    <Tooltip content="This is a helpful tooltip">
      <Button>Hover me</Button>
    </Tooltip>
  );
}
```

### Placement Options

```jsx
// Top (default)
<Tooltip content="Tooltip on top" placement="top">
  <Button>Top</Button>
</Tooltip>

// Bottom
<Tooltip content="Tooltip on bottom" placement="bottom">
  <Button>Bottom</Button>
</Tooltip>

// Left
<Tooltip content="Tooltip on left" placement="left">
  <Button>Left</Button>
</Tooltip>

// Right
<Tooltip content="Tooltip on right" placement="right">
  <Button>Right</Button>
</Tooltip>
```

### Delay Configuration

```jsx
// No delay (instant)
<Tooltip content="Instant tooltip" delay={0}>
  <Button>Instant</Button>
</Tooltip>

// Short delay (200ms - default)
<Tooltip content="Short delay" delay={200}>
  <Button>Short</Button>
</Tooltip>

// Long delay (1000ms)
<Tooltip content="Long delay" delay={1000}>
  <Button>Long</Button>
</Tooltip>
```

### Rich Content

```jsx
<Tooltip
  content={
    <div className="flex items-center gap-2">
      <InfoIcon className="w-4 h-4" />
      <span>Detailed information</span>
    </div>
  }
>
  <Button>Rich Content</Button>
</Tooltip>
```

### Icon Buttons

```jsx
<Tooltip content="Edit">
  <button className="p-2 rounded-lg hover:bg-gray-100">
    <EditIcon className="w-5 h-5" />
  </button>
</Tooltip>
```

### Help Text

```jsx
<div className="flex items-center gap-2">
  <label>Password</label>
  <Tooltip content="Must be at least 8 characters">
    <InfoIcon className="w-4 h-4 text-gray-400" />
  </Tooltip>
</div>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `content` | `string \| ReactNode` | - | **Required.** Tooltip content to display |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Preferred tooltip placement |
| `delay` | `number` | `200` | Delay in milliseconds before showing tooltip |
| `children` | `ReactNode` | - | **Required.** Element that triggers the tooltip |
| `className` | `string` | - | Additional CSS classes for tooltip |

## Smart Positioning

The tooltip automatically adjusts its position to stay within the viewport:

- **Top placement**: Switches to bottom if no space above
- **Bottom placement**: Switches to top if no space below
- **Left placement**: Switches to right if no space on left
- **Right placement**: Switches to left if no space on right
- **Horizontal overflow**: Adjusts left/right position to stay in viewport
- **Vertical overflow**: Adjusts top/bottom position to stay in viewport

## Accessibility

### ARIA Attributes

- `role="tooltip"`: Identifies the element as a tooltip
- `aria-describedby`: Connects trigger element to tooltip content
- `aria-hidden="true"`: Hides decorative arrow from screen readers

### Keyboard Support

- **Focus**: Tooltip appears when trigger element receives focus
- **Blur**: Tooltip disappears when trigger element loses focus
- **Tab**: Navigate between elements with tooltips

### Screen Reader Support

- Tooltip content is announced when trigger is focused
- Proper semantic connection via `aria-describedby`
- Non-interactive tooltip (pointer-events-none)

## Animation

Tooltips use Framer Motion for smooth animations:

- **Entrance**: Fade in with subtle scale and directional slide
- **Exit**: Fade out with scale
- **Spring physics**: Natural, fluid motion
- **Placement-aware**: Animation direction matches placement

## Styling

### Default Styles

- Dark background (`bg-gray-900 dark:bg-gray-700`)
- White text (`text-white`)
- Rounded corners (`rounded-lg`)
- Shadow (`shadow-lg`)
- Small font size (`text-sm`)
- Medium font weight (`font-medium`)
- Padding (`px-3 py-2`)

### Custom Styling

```jsx
<Tooltip
  content="Custom styled tooltip"
  className="bg-blue-600 text-white font-bold"
>
  <Button>Custom Style</Button>
</Tooltip>
```

## Best Practices

### Do's ✅

- Use tooltips for supplementary information
- Keep tooltip content concise (1-2 lines)
- Use tooltips for icon buttons without labels
- Provide tooltips for truncated text
- Use appropriate delay for context (shorter for icons, longer for text)
- Ensure trigger elements are keyboard accessible

### Don'ts ❌

- Don't use tooltips for critical information
- Don't put interactive elements in tooltips
- Don't use tooltips on disabled elements (they can't receive focus)
- Don't use very long text (consider a popover instead)
- Don't rely solely on tooltips for important context

## Common Use Cases

### Icon Buttons

```jsx
<Tooltip content="Delete">
  <button className="p-2 rounded-lg hover:bg-gray-100">
    <TrashIcon className="w-5 h-5" />
  </button>
</Tooltip>
```

### Status Indicators

```jsx
<Tooltip content="Online - Last seen just now">
  <div className="w-3 h-3 bg-green-500 rounded-full" />
</Tooltip>
```

### Truncated Text

```jsx
<Tooltip content={fullText}>
  <div className="max-w-xs truncate">{fullText}</div>
</Tooltip>
```

### Help Icons

```jsx
<Tooltip content="This field is required for account verification">
  <HelpIcon className="w-4 h-4 text-gray-400" />
</Tooltip>
```

## Browser Support

- Modern browsers with CSS Grid and Flexbox support
- Requires JavaScript for positioning calculations
- Gracefully degrades without JavaScript (no tooltip shown)

## Performance

- Efficient position calculation only when visible
- Cleanup of event listeners on unmount
- Debounced resize/scroll handlers
- Minimal re-renders with proper memoization

## Related Components

- **Button**: Common trigger element for tooltips
- **Modal**: For more complex overlay content
- **Popover**: For interactive overlay content
- **Badge**: For inline status indicators

## Examples

See `Tooltip.example.jsx` for comprehensive examples including:
- All placement options
- Delay configurations
- Rich content examples
- Smart positioning demonstrations
- Common use cases
- Keyboard navigation examples
