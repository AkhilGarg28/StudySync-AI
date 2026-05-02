# Button Component

A comprehensive, accessible button component with multiple variants, sizes, loading states, and icon support.

## Features

- ✅ 5 visual variants (primary, secondary, outline, ghost, danger)
- ✅ 3 size options (sm, md, lg)
- ✅ Loading state with spinner
- ✅ Icon support (left and right)
- ✅ Full width option
- ✅ Disabled state
- ✅ Full accessibility support (ARIA attributes, keyboard navigation)
- ✅ Hover, active, and focus states
- ✅ Smooth transitions and animations

## Usage

### Basic Usage

```jsx
import Button from './components/ui/Button';

function MyComponent() {
  return (
    <Button onClick={() => console.log('Clicked!')}>
      Click Me
    </Button>
  );
}
```

### Variants

```jsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
```

### Sizes

```jsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

### Loading State

```jsx
<Button loading={true}>Loading...</Button>
<Button loading={isSubmitting} onClick={handleSubmit}>
  Submit
</Button>
```

### With Icons

```jsx
import { PlusIcon, ArrowRightIcon } from 'your-icon-library';

<Button leftIcon={<PlusIcon />}>Add Item</Button>
<Button rightIcon={<ArrowRightIcon />}>Next</Button>
<Button leftIcon={<SaveIcon />} rightIcon={<CheckIcon />}>
  Save and Continue
</Button>
```

### Disabled State

```jsx
<Button disabled>Disabled Button</Button>
<Button disabled onClick={handleClick}>
  Won't Fire Click
</Button>
```

### Full Width

```jsx
<Button fullWidth>Full Width Button</Button>
```

### Combined Features

```jsx
<Button
  variant="primary"
  size="lg"
  loading={isLoading}
  leftIcon={<SaveIcon />}
  fullWidth
  onClick={handleSave}
>
  Save Changes
</Button>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `loading` | `boolean` | `false` | Show loading spinner and disable interaction |
| `disabled` | `boolean` | `false` | Disable button interaction |
| `leftIcon` | `ReactNode` | `undefined` | Icon to display on the left |
| `rightIcon` | `ReactNode` | `undefined` | Icon to display on the right |
| `fullWidth` | `boolean` | `false` | Make button full width |
| `children` | `ReactNode` | - | Button content (required) |
| `onClick` | `function` | `undefined` | Click handler |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | HTML button type |
| `className` | `string` | `''` | Additional CSS classes |

## Accessibility

The Button component is fully accessible and includes:

### ARIA Attributes

- `aria-disabled`: Set to `true` when button is disabled or loading
- `aria-busy`: Set to `true` when button is in loading state
- `aria-hidden="true"`: Applied to decorative icons

### Keyboard Navigation

- Fully keyboard accessible with Tab navigation
- Focus visible indicators with ring outline
- Enter and Space keys trigger button action
- Disabled buttons are not focusable

### Screen Reader Support

- Loading state is announced to screen readers via `aria-busy`
- Disabled state is announced via `aria-disabled`
- Icons are hidden from screen readers with `aria-hidden`

## Styling

The Button component uses Tailwind CSS classes and can be customized:

### Custom Styling

```jsx
<Button className="shadow-lg hover:shadow-xl">
  Custom Styled Button
</Button>
```

### Variant Styles

- **Primary**: Brand color background with white text
- **Secondary**: Gray background with white text
- **Outline**: Transparent with brand border
- **Ghost**: Transparent with hover background
- **Danger**: Red background with white text

### State Styles

- **Hover**: Darker background, subtle scale effect
- **Active**: Even darker background, pressed effect
- **Focus**: Ring outline for keyboard navigation
- **Disabled**: 50% opacity, not-allowed cursor
- **Loading**: Shows spinner, prevents interaction

## Best Practices

### Do's ✅

- Use `primary` variant for main actions
- Use `danger` variant for destructive actions
- Use `loading` state for async operations
- Provide meaningful button text
- Use icons to enhance clarity
- Use `fullWidth` for mobile layouts

### Don'ts ❌

- Don't use multiple primary buttons in the same context
- Don't use danger variant for non-destructive actions
- Don't forget to handle loading states for async actions
- Don't use vague text like "Click Here"
- Don't override disabled styles that reduce accessibility

## Examples

See `Button.example.jsx` for comprehensive usage examples.

## Requirements Validation

This component satisfies the following requirements:

- **Requirement 2.1**: Button components with variants (primary, secondary, outline, ghost, danger) and sizes (sm, md, lg)
- **Requirement 12.2**: Accessibility features with ARIA attributes
- **Requirement 12.6**: Keyboard navigation support
- **Requirement 16.1**: Focus visible indicators
- **Requirement 16.2**: Proper disabled states
- **Requirement 16.3**: Screen reader support
- **Requirement 20.5**: Smooth transitions and animations
- **Requirement 20.6**: Interactive hover and active states
