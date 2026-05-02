# Dropdown Component

A fully accessible dropdown menu component with keyboard navigation, smart positioning, and multiple variants.

## Features

- ✅ **Full Keyboard Navigation**: Arrow keys, Home/End, Enter/Space, Escape, Tab
- ✅ **Accessibility**: ARIA attributes, focus management, screen reader support
- ✅ **Smart Positioning**: Auto-adjusts to stay within viewport
- ✅ **Multiple Variants**: Default, primary, secondary styles
- ✅ **Flexible Placement**: Bottom-left, bottom-right, top-left, top-right
- ✅ **Icon Support**: Add icons to menu items
- ✅ **Dividers**: Group related items with visual separators
- ✅ **Disabled Items**: Mark items as non-selectable
- ✅ **Animations**: Smooth entrance/exit with Framer Motion
- ✅ **Reduced Motion**: Respects user's motion preferences
- ✅ **Dark Mode**: Full support for light and dark themes
- ✅ **Click Outside**: Closes when clicking outside the dropdown
- ✅ **Custom Triggers**: Use any element as a trigger

## Installation

The Dropdown component is part of the UI component library and requires the following dependencies:

```bash
npm install framer-motion
```

## Basic Usage

```jsx
import Dropdown from './components/ui/Dropdown';
import Button from './components/ui/Button';

function MyComponent() {
  const handleSelect = (value, item) => {
    console.log('Selected:', value, item);
  };

  return (
    <Dropdown
      trigger={<Button>Open Menu</Button>}
      items={[
        { label: 'Option 1', value: '1' },
        { label: 'Option 2', value: '2' },
        { label: 'Option 3', value: '3' },
      ]}
      onSelect={handleSelect}
    />
  );
}
```

## Props

### Dropdown Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | **Required** | Element that triggers the dropdown (usually a button) |
| `items` | `Array<Item>` | `[]` | Array of menu items (see Item structure below) |
| `onSelect` | `(value, item) => void` | - | Callback when an item is selected |
| `variant` | `'default' \| 'primary' \| 'secondary'` | `'default'` | Visual style variant |
| `placement` | `'bottom-left' \| 'bottom-right' \| 'top-left' \| 'top-right'` | `'bottom-left'` | Menu placement relative to trigger |
| `closeOnSelect` | `boolean` | `true` | Whether to close menu after selecting an item |
| `className` | `string` | - | Additional CSS classes for the menu |
| `triggerClassName` | `string` | - | Additional CSS classes for the trigger wrapper |

### Item Structure

Each item in the `items` array can have the following properties:

```typescript
{
  label: string;           // Display text (required for regular items)
  value: any;              // Value passed to onSelect (required for regular items)
  icon?: ReactNode;        // Optional icon to display before label
  disabled?: boolean;      // Whether the item is disabled
  divider?: boolean;       // If true, renders a divider instead of an item
}
```

## Examples

### With Icons

```jsx
import { Settings, User, LogOut } from 'lucide-react';

<Dropdown
  trigger={<Button>User Menu</Button>}
  items={[
    { label: 'Profile', value: 'profile', icon: <User size={16} /> },
    { label: 'Settings', value: 'settings', icon: <Settings size={16} /> },
    { divider: true },
    { label: 'Logout', value: 'logout', icon: <LogOut size={16} /> },
  ]}
  onSelect={(value) => console.log('Selected:', value)}
/>
```

### With Dividers

```jsx
<Dropdown
  trigger={<Button>File Menu</Button>}
  items={[
    { label: 'New File', value: 'new' },
    { label: 'Open File', value: 'open' },
    { divider: true },
    { label: 'Save', value: 'save' },
    { label: 'Save As', value: 'save-as' },
    { divider: true },
    { label: 'Exit', value: 'exit' },
  ]}
  onSelect={(value) => console.log('Selected:', value)}
/>
```

### With Disabled Items

```jsx
<Dropdown
  trigger={<Button>Actions</Button>}
  items={[
    { label: 'Edit', value: 'edit' },
    { label: 'Delete', value: 'delete', disabled: true },
    { label: 'Archive', value: 'archive', disabled: true },
  ]}
  onSelect={(value) => console.log('Selected:', value)}
/>
```

### Different Variants

```jsx
// Default variant (white background)
<Dropdown
  variant="default"
  trigger={<Button>Default</Button>}
  items={[...]}
/>

// Primary variant (brand-colored background)
<Dropdown
  variant="primary"
  trigger={<Button>Primary</Button>}
  items={[...]}
/>

// Secondary variant (gray background)
<Dropdown
  variant="secondary"
  trigger={<Button>Secondary</Button>}
  items={[...]}
/>
```

### Different Placements

```jsx
// Bottom left (default)
<Dropdown placement="bottom-left" trigger={<Button>Bottom Left</Button>} items={[...]} />

// Bottom right
<Dropdown placement="bottom-right" trigger={<Button>Bottom Right</Button>} items={[...]} />

// Top left
<Dropdown placement="top-left" trigger={<Button>Top Left</Button>} items={[...]} />

// Top right
<Dropdown placement="top-right" trigger={<Button>Top Right</Button>} items={[...]} />
```

### Stay Open After Selection

Useful for multi-select scenarios or when you want to perform multiple actions:

```jsx
<Dropdown
  trigger={<Button>Multi-Select</Button>}
  items={[
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
  ]}
  closeOnSelect={false}
  onSelect={(value) => console.log('Selected:', value)}
/>
```

### Custom Trigger

You can use any element as a trigger, not just buttons:

```jsx
<Dropdown
  trigger={
    <div className="flex items-center gap-2 px-4 py-2 bg-white border rounded-lg cursor-pointer">
      <UserIcon />
      <span>John Doe</span>
      <ChevronDownIcon />
    </div>
  }
  items={[...]}
  onSelect={(value) => console.log('Selected:', value)}
/>
```

## Keyboard Navigation

The Dropdown component provides full keyboard accessibility:

| Key | Action |
|-----|--------|
| `Enter`, `Space`, `↓` | Open dropdown when focused on trigger |
| `↑` | Navigate to previous item (wraps to last) |
| `↓` | Navigate to next item (wraps to first) |
| `Home` | Jump to first item |
| `End` | Jump to last item |
| `Enter`, `Space` | Select focused item |
| `Escape` | Close dropdown and return focus to trigger |
| `Tab` | Close dropdown and move to next focusable element |

## Accessibility

The Dropdown component follows WAI-ARIA best practices:

### ARIA Attributes

- **Trigger**:
  - `role="button"` - Identifies the trigger as a button
  - `aria-haspopup="true"` - Indicates the element has a popup menu
  - `aria-expanded` - Indicates whether the menu is open or closed
  - `aria-controls` - References the menu element
  - `tabIndex={0}` - Makes the trigger keyboard focusable

- **Menu**:
  - `role="menu"` - Identifies the element as a menu
  - `aria-orientation="vertical"` - Indicates vertical menu orientation

- **Menu Items**:
  - `role="menuitem"` - Identifies each item as a menu item
  - `tabIndex={-1}` - Removes from tab order (keyboard navigation handled by component)
  - `disabled` attribute for disabled items

- **Dividers**:
  - `role="separator"` - Identifies dividers as separators

### Focus Management

- Focus is trapped within the dropdown when open
- Focus returns to trigger when dropdown closes
- Focused item is visually highlighted
- Keyboard navigation moves focus between items

### Screen Reader Support

- All interactive elements have appropriate ARIA labels
- Menu state (open/closed) is announced
- Disabled items are announced as unavailable
- Dividers are announced as separators

## Smart Positioning

The Dropdown automatically adjusts its position to stay within the viewport:

1. **Initial Placement**: Positions menu according to `placement` prop
2. **Horizontal Adjustment**: If menu extends beyond viewport edges, shifts horizontally
3. **Vertical Adjustment**: If menu extends beyond viewport edges, shifts vertically
4. **Dynamic Updates**: Recalculates position on window resize and scroll

This ensures the menu is always fully visible and accessible.

## Animations

The component uses Framer Motion for smooth animations:

- **Entrance**: Scale up and fade in
- **Exit**: Scale down and fade out
- **Spring Physics**: Natural, fluid motion
- **Reduced Motion**: Respects `prefers-reduced-motion` preference

When reduced motion is preferred, animations are simplified to opacity-only transitions.

## Styling

### Variants

The component provides three visual variants:

- **Default**: White background with gray border (light mode), dark gray background (dark mode)
- **Primary**: Brand-colored background with brand border
- **Secondary**: Gray background with gray border

### Customization

You can customize the appearance using the `className` prop:

```jsx
<Dropdown
  className="min-w-[200px] shadow-xl"
  trigger={<Button>Custom Styled</Button>}
  items={[...]}
/>
```

### Dark Mode

The component automatically adapts to dark mode using Tailwind's `dark:` variants. All colors, borders, and shadows are optimized for both light and dark themes.

## Best Practices

### Do's

✅ Use clear, concise labels for menu items
✅ Group related items with dividers
✅ Provide icons for better visual recognition
✅ Use disabled state for unavailable actions
✅ Keep menus focused and not too long
✅ Use appropriate placement based on trigger position
✅ Provide meaningful values for the `onSelect` callback

### Don'ts

❌ Don't use dropdowns for navigation (use links instead)
❌ Don't nest dropdowns (use a different pattern)
❌ Don't make the trigger unclear or hard to identify
❌ Don't use too many disabled items (consider hiding them)
❌ Don't forget to handle the `onSelect` callback
❌ Don't use dropdowns for single-option selections

## Common Use Cases

### User Menu

```jsx
<Dropdown
  trigger={<Avatar src={user.avatar} />}
  items={[
    { label: 'Profile', value: 'profile', icon: <UserIcon /> },
    { label: 'Settings', value: 'settings', icon: <SettingsIcon /> },
    { divider: true },
    { label: 'Logout', value: 'logout', icon: <LogoutIcon /> },
  ]}
  onSelect={handleUserAction}
/>
```

### Context Menu

```jsx
<Dropdown
  trigger={<Button variant="ghost">Actions</Button>}
  items={[
    { label: 'Edit', value: 'edit', icon: <EditIcon /> },
    { label: 'Duplicate', value: 'duplicate', icon: <CopyIcon /> },
    { divider: true },
    { label: 'Delete', value: 'delete', icon: <DeleteIcon /> },
  ]}
  onSelect={handleAction}
/>
```

### Filter Menu

```jsx
<Dropdown
  trigger={<Button variant="outline">Filter</Button>}
  items={[
    { label: 'All Items', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
    { label: 'Archived', value: 'archived' },
  ]}
  onSelect={handleFilterChange}
/>
```

## Browser Support

The Dropdown component works in all modern browsers:

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

The component is optimized for performance:

- Uses `useCallback` to memoize event handlers
- Efficiently manages focus with refs
- Minimal re-renders with proper state management
- Lazy calculation of positions only when needed

## Troubleshooting

### Menu appears in wrong position

- Ensure the trigger element has proper positioning
- Check if parent containers have `overflow: hidden`
- Verify viewport has enough space for the menu

### Keyboard navigation not working

- Ensure the trigger is focusable (has `tabIndex`)
- Check if other event listeners are preventing default behavior
- Verify items array has selectable items (not all disabled/dividers)

### Menu doesn't close on click outside

- Check if the dropdown is properly mounted in the DOM
- Verify no other click handlers are stopping propagation
- Ensure the component is not inside a portal that blocks events

## Related Components

- **Button**: Used as the typical trigger element
- **Badge**: Can be used to show counts or status in items
- **Tooltip**: Can be combined for additional context
- **Modal**: For more complex interactions requiring full attention

## Requirements Validation

This component validates the following requirements:

- **Requirement 2.8**: Dropdown components with keyboard navigation
- **Requirement 16.1**: Keyboard navigation for all interactive elements
- **Requirement 16.2**: ARIA labels and descriptions for screen readers

## License

Part of the StudySync AI component library.
