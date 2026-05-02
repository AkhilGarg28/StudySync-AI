# Skeleton Component

A flexible skeleton loading component for displaying placeholder content while data is loading. Supports multiple variants with shimmer animation and full accessibility features.

## Features

- ✅ 3 shape variants (text, circular, rectangular)
- ✅ Shimmer animation effect with pulse
- ✅ Configurable width and height (px, %, rem, etc.)
- ✅ Count prop for rendering multiple skeletons
- ✅ Dark mode support
- ✅ Respects reduced motion preferences
- ✅ Full accessibility support (ARIA attributes, screen reader announcements)
- ✅ Customizable styling with className

## Usage

### Basic Usage

```jsx
import Skeleton from './components/ui/Skeleton';

function MyComponent() {
  return <Skeleton />;
}
```

### Variants

```jsx
{/* Text lines (default) */}
<Skeleton variant="text" />

{/* Circular (avatars, icons) */}
<Skeleton variant="circular" width={48} />

{/* Rectangular (images, cards) */}
<Skeleton variant="rectangular" width="100%" height={200} />
```

### Size Configuration

```jsx
{/* Fixed width in pixels */}
<Skeleton width={200} />

{/* Percentage width */}
<Skeleton width="100%" />

{/* Custom height */}
<Skeleton width="100%" height={100} />

{/* CSS units (rem, em, vh, etc.) */}
<Skeleton width="20rem" height="10vh" />

{/* Calc values */}
<Skeleton width="calc(100% - 40px)" />
```

### Multiple Skeletons

```jsx
{/* Render 5 text lines */}
<Skeleton variant="text" count={5} />

{/* Render 3 rectangular blocks */}
<Skeleton variant="rectangular" width="100%" height={80} count={3} />
```

### Real-World Examples

#### User Profile Card

```jsx
<Card className="p-6">
  <div className="flex items-start gap-4">
    <Skeleton variant="circular" width={64} />
    <div className="flex-1 space-y-2">
      <Skeleton variant="text" width="40%" />
      <Skeleton variant="text" width="60%" />
      <Skeleton variant="text" width="80%" />
    </div>
  </div>
</Card>
```

#### Article List

```jsx
<div className="space-y-4">
  {[1, 2, 3].map((item) => (
    <Card key={item} className="p-4">
      <div className="flex gap-4">
        <Skeleton variant="rectangular" width={120} height={80} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" width="80%" />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="60%" />
        </div>
      </div>
    </Card>
  ))}
</div>
```

#### Dashboard Stats Grid

```jsx
<div className="grid grid-cols-3 gap-4">
  {[1, 2, 3].map((item) => (
    <Card key={item} className="p-6">
      <div className="space-y-3">
        <Skeleton variant="text" width="50%" />
        <Skeleton variant="text" width="70%" height={32} />
        <Skeleton variant="text" width="40%" />
      </div>
    </Card>
  ))}
</div>
```

#### Image Gallery

```jsx
<div className="grid grid-cols-4 gap-4">
  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
    <Skeleton key={item} variant="rectangular" width="100%" height={150} />
  ))}
</div>
```

#### Comment Section

```jsx
<div className="space-y-4">
  {[1, 2, 3].map((item) => (
    <div key={item} className="flex gap-3">
      <Skeleton variant="circular" width={40} />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="30%" />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="90%" />
      </div>
    </div>
  ))}
</div>
```

### Conditional Rendering

```jsx
function MyComponent() {
  const { data, loading } = useData();

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="rectangular" width="100%" height={200} />
        <Skeleton variant="text" count={3} />
      </div>
    );
  }

  return <div>{/* Actual content */}</div>;
}
```

### Custom Styling

```jsx
{/* Custom colors */}
<Skeleton 
  variant="rectangular" 
  width="100%" 
  height={100} 
  className="bg-blue-200 dark:bg-blue-900"
/>

{/* Custom border radius */}
<Skeleton 
  variant="rectangular" 
  width="100%" 
  height={100} 
  className="rounded-3xl"
/>

{/* With shadow */}
<Skeleton 
  variant="rectangular" 
  width="100%" 
  height={100} 
  className="shadow-lg"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'text' \| 'circular' \| 'rectangular'` | `'text'` | Shape variant of the skeleton |
| `width` | `string \| number` | `undefined` | Width (number in px or CSS string) |
| `height` | `string \| number` | `undefined` | Height (number in px or CSS string) |
| `count` | `number` | `1` | Number of skeleton elements to render |
| `className` | `string` | `''` | Additional CSS classes |

## Variants

### Text Variant

- **Use for**: Text lines, paragraphs, headings
- **Default height**: 16px (h-4)
- **Border radius**: Small rounded corners
- **Best practices**: Vary widths to simulate text (100%, 80%, 60%)

### Circular Variant

- **Use for**: Avatars, profile pictures, circular icons
- **Border radius**: Fully rounded (rounded-full)
- **Auto-sizing**: If only width is provided, height is set equal to width
- **Best practices**: Use standard avatar sizes (40px, 48px, 64px)

### Rectangular Variant

- **Use for**: Images, cards, thumbnails, content blocks
- **Border radius**: Medium rounded corners (rounded-md)
- **Best practices**: Match aspect ratios of actual content

## Accessibility

The Skeleton component is fully accessible and includes:

### ARIA Attributes

- `role="status"` - Indicates loading status to assistive technologies
- `aria-label="Loading..."` - Provides descriptive label for screen readers
- `aria-live="polite"` - Announces loading state changes without interrupting
- Screen reader only text with `sr-only` class

### Reduced Motion Support

- Automatically detects `prefers-reduced-motion` media query
- Disables shimmer animation when user prefers reduced motion
- Maintains visual loading indicator without animation

### Dark Mode Support

- Proper contrast in both light and dark themes
- Light gray in light mode (`bg-gray-200`)
- Dark gray in dark mode (`dark:bg-gray-700`)

### Screen Reader Announcements

- Single skeleton: "Loading..."
- Multiple skeletons: "Loading content..."
- Polite announcements don't interrupt user's current activity

## Animation

### Shimmer Effect

The skeleton uses Tailwind's `animate-pulse` utility for a subtle shimmer effect:

- **Duration**: 2 seconds
- **Easing**: Cubic bezier (0.4, 0, 0.6, 1)
- **Effect**: Opacity pulses between 100% and 50%
- **Accessibility**: Automatically disabled for users who prefer reduced motion

### Performance

- CSS-based animation (no JavaScript)
- GPU-accelerated with `opacity` property
- Minimal performance impact
- Respects system preferences

## Best Practices

### Do's ✅

- **Match dimensions**: Make skeletons match the size of actual content
- **Use appropriate variants**: Text for text, circular for avatars, rectangular for images
- **Maintain spacing**: Keep the same spacing as your actual layout
- **Use count prop**: For lists, use `count` instead of manually repeating
- **Combine with containers**: Use with Card or other container components
- **Vary widths**: For text, use different widths (100%, 80%, 60%) to look natural
- **Consider loading time**: Use skeletons for loading times > 200ms

### Don'ts ❌

- **Don't use for instant loads**: Skip skeletons if content loads in < 200ms
- **Don't mismatch dimensions**: Avoid large differences between skeleton and content
- **Don't forget to remove**: Always remove skeletons when content loads
- **Don't overuse**: Too many skeletons can be overwhelming
- **Don't override ARIA**: Keep accessibility attributes intact
- **Don't animate excessively**: Respect reduced motion preferences
- **Don't use wrong variants**: Match the variant to content type

## Common Patterns

### Loading States

```jsx
function DataComponent() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchData().then((result) => {
      setData(result);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <Skeleton variant="text" count={5} />;
  }

  return <div>{data.content}</div>;
}
```

### Progressive Loading

```jsx
function ProgressiveComponent() {
  const [headerLoaded, setHeaderLoaded] = useState(false);
  const [contentLoaded, setContentLoaded] = useState(false);

  return (
    <div>
      {headerLoaded ? (
        <Header />
      ) : (
        <Skeleton variant="rectangular" width="100%" height={60} />
      )}
      
      {contentLoaded ? (
        <Content />
      ) : (
        <Skeleton variant="text" count={10} />
      )}
    </div>
  );
}
```

### List Loading

```jsx
function ListComponent() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <Card key={i} className="p-4">
            <div className="flex gap-4">
              <Skeleton variant="circular" width={48} />
              <div className="flex-1 space-y-2">
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="80%" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return items.map((item) => <ListItem key={item.id} item={item} />);
}
```

## Styling

### Default Styles

- **Background**: Light gray (`bg-gray-200`) / Dark gray in dark mode (`dark:bg-gray-700`)
- **Animation**: Pulse animation (2s duration)
- **Border radius**: Variant-specific (rounded, rounded-full, rounded-md)

### Customization

The component accepts a `className` prop for custom styling:

```jsx
<Skeleton 
  className="bg-blue-100 dark:bg-blue-900 rounded-xl shadow-md"
/>
```

### Tailwind Classes

You can use any Tailwind utility classes:

- Background colors: `bg-*`, `dark:bg-*`
- Border radius: `rounded-*`
- Shadows: `shadow-*`
- Spacing: `m-*`, `p-*`
- Sizing: `w-*`, `h-*`

## Requirements Validation

This component satisfies the following requirements:

- **Requirement 2.11**: Skeleton loaders for async content with variants (text, circular, rectangular)
- **Requirement 15.1**: Skeleton screens for initial page loads
- **Requirement 12.9**: Respects user's reduced motion preferences
- **Requirement 14.4**: Dark mode support with proper contrast
- **Requirement 16.2**: ARIA labels and descriptions for screen readers
- **Requirement 16.6**: Screen reader announcements for dynamic content
- **Requirement 16.9**: Reduced motion support for accessibility
- **Requirement 20.1**: Consistent spacing throughout the application
- **Requirement 20.2**: Consistent border radius to all components
- **Requirement 20.10**: Consistent loading and transition animations

## Examples

See `Skeleton.example.jsx` for comprehensive usage examples including:

- All variants (text, circular, rectangular)
- Size configurations (px, %, rem, calc)
- Multiple skeletons with count prop
- Real-world examples (profiles, lists, galleries, comments)
- Interactive loading demo
- Custom styling examples
- Accessibility features demonstration
- Best practices guide
