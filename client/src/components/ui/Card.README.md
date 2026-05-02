# Card Component

A comprehensive Card component with multiple variants, padding options, hover animations, and sub-components for structured content layout.

## Features

- **4 Visual Variants**: default, bordered, elevated, glass
- **4 Padding Options**: none, sm, md, lg
- **Hover Animation**: Optional lift effect with shadow
- **Clickable Support**: Full keyboard and mouse interaction
- **Sub-components**: Header, Body, Footer for structured layouts
- **Dark Mode**: Full dark mode support
- **Accessibility**: Keyboard navigation and ARIA attributes

## Basic Usage

```jsx
import Card from './components/ui/Card';

function MyComponent() {
  return (
    <Card>
      <p>Basic card content</p>
    </Card>
  );
}
```

## Props

### Card

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'bordered' \| 'elevated' \| 'glass'` | `'default'` | Visual style variant |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Internal padding size |
| `hoverable` | `boolean` | `false` | Enable hover lift animation |
| `clickable` | `boolean` | `false` | Add cursor pointer (auto-enabled with onClick) |
| `onClick` | `function` | - | Click handler (makes card interactive) |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Card content |

### Card.Header

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `actions` | `ReactNode` | - | Action buttons/elements on the right |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Header content |

### Card.Body

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Body content |

### Card.Footer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Footer content |

## Variants

### Default
White background with subtle border and shadow. Best for general content cards.

```jsx
<Card variant="default">
  <p>Default card styling</p>
</Card>
```

### Bordered
Prominent 2px border with no shadow. Best for outlined, flat designs.

```jsx
<Card variant="bordered">
  <p>Bordered card styling</p>
</Card>
```

### Elevated
Large shadow for depth and elevation. Best for important or featured content.

```jsx
<Card variant="elevated">
  <p>Elevated card with shadow</p>
</Card>
```

### Glass
Backdrop blur with semi-transparent background. Best for overlay content.

```jsx
<Card variant="glass">
  <p>Glass morphism effect</p>
</Card>
```

## Padding Options

```jsx
{/* No padding - full control over spacing */}
<Card padding="none">
  <div className="p-4">Custom padding</div>
</Card>

{/* Small padding - 12px */}
<Card padding="sm">Compact content</Card>

{/* Medium padding - 16px (default) */}
<Card padding="md">Standard content</Card>

{/* Large padding - 24px */}
<Card padding="lg">Spacious content</Card>
```

## Hoverable Cards

Add a lift animation on hover for interactive feel:

```jsx
<Card hoverable variant="elevated">
  <p>Hover over me to see the lift effect!</p>
</Card>
```

## Clickable Cards

Cards become clickable when `onClick` is provided or `clickable` is true:

```jsx
<Card 
  hoverable
  onClick={() => console.log('Card clicked')}
>
  <p>Click anywhere on this card</p>
</Card>
```

**Accessibility**: Clickable cards support:
- Mouse clicks
- Enter key
- Space key
- Proper ARIA role and tabIndex

## Sub-components

Use sub-components for structured card layouts:

```jsx
<Card variant="elevated">
  <Card.Header>
    <h3>Card Title</h3>
  </Card.Header>
  <Card.Body>
    <p>Main content goes here</p>
  </Card.Body>
  <Card.Footer>
    <span>Metadata</span>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

### Header with Actions

```jsx
<Card>
  <Card.Header
    actions={
      <>
        <Button variant="ghost" size="sm">Edit</Button>
        <Button variant="ghost" size="sm">Delete</Button>
      </>
    }
  >
    <h3>Project Dashboard</h3>
  </Card.Header>
  <Card.Body>
    <p>Content here</p>
  </Card.Body>
</Card>
```

## Common Patterns

### Feature Card

```jsx
<Card variant="elevated" hoverable>
  <Card.Header>
    <h3 className="text-lg font-semibold">Feature Name</h3>
  </Card.Header>
  <Card.Body>
    <p className="text-sm text-gray-600">
      Description of the feature and its benefits.
    </p>
  </Card.Body>
  <Card.Footer>
    <Button variant="outline">Learn More</Button>
  </Card.Footer>
</Card>
```

### Stats Card

```jsx
<Card variant="bordered">
  <div className="flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-500">Total Users</p>
      <p className="text-2xl font-bold">1,234</p>
    </div>
    <div className="text-green-500">
      <svg>...</svg>
    </div>
  </div>
</Card>
```

### Image Card

```jsx
<Card padding="none" variant="elevated" hoverable>
  <img 
    src="/image.jpg" 
    alt="Description"
    className="w-full h-48 object-cover rounded-t-xl"
  />
  <div className="p-4">
    <h3 className="font-semibold mb-2">Image Title</h3>
    <p className="text-sm text-gray-600">Description text</p>
  </div>
</Card>
```

### Interactive List Card

```jsx
<Card>
  <Card.Header>
    <h3>Recent Activity</h3>
  </Card.Header>
  <Card.Body>
    <div className="space-y-2">
      {items.map(item => (
        <div 
          key={item.id}
          className="p-2 hover:bg-gray-50 rounded cursor-pointer"
        >
          {item.name}
        </div>
      ))}
    </div>
  </Card.Body>
</Card>
```

## Styling Tips

### Custom Backgrounds

```jsx
<Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
  <p>Gradient background card</p>
</Card>
```

### Custom Borders

```jsx
<Card className="border-l-4 border-l-blue-500">
  <p>Card with accent border</p>
</Card>
```

### Responsive Layouts

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card>Card 1</Card>
  <Card>Card 2</Card>
  <Card>Card 3</Card>
</div>
```

## Accessibility

The Card component includes:

- **Keyboard Navigation**: Clickable cards are keyboard accessible
- **ARIA Attributes**: Proper role and tabIndex for interactive cards
- **Focus Management**: Visible focus indicators
- **Dark Mode**: Full support with proper contrast ratios

## Dark Mode

All variants automatically adapt to dark mode:

```jsx
{/* Automatically adjusts colors in dark mode */}
<Card variant="default">
  <p>This card looks great in both light and dark themes</p>
</Card>
```

## Requirements Validation

**Validates: Requirements 2.3, 12.2, 20.2, 20.3**

- ✅ 2.3: Card components with headers, footers, and hover effects
- ✅ 12.2: Hover effects on interactive elements
- ✅ 20.2: Consistent border radius to all components
- ✅ 20.3: Consistent shadow styles for elevation
