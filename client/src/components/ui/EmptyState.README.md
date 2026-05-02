# EmptyState Component

A comprehensive, accessible empty state component for displaying helpful messages when there's no content to show. Features centered layout, custom icons/illustrations, action buttons, smooth animations, and full accessibility support.

## Features

- ✅ Centered layout with flexible content
- ✅ Custom icon support
- ✅ Custom illustration support
- ✅ Title and description text
- ✅ Optional action button(s)
- ✅ Smooth entrance animations with Framer Motion
- ✅ Staggered animation for child elements
- ✅ Full accessibility support (ARIA attributes, semantic HTML)
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Respects reduced motion preferences
- ✅ Minimum height for consistent layout

## Usage

### Basic Usage

```jsx
import EmptyState from './components/ui/EmptyState';

function MyComponent() {
  return (
    <EmptyState
      title="No Content Available"
      description="There is nothing to display at this time."
    />
  );
}
```

### With Action Button

```jsx
import EmptyState from './components/ui/EmptyState';
import Button from './components/ui/Button';

function MyComponent() {
  return (
    <EmptyState
      title="No Items Yet"
      description="Get started by creating your first item."
      action={
        <Button variant="primary">
          Create Item
        </Button>
      }
    />
  );
}
```

### With Custom Icon

```jsx
const SearchIcon = () => (
  <svg className="w-16 h-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

<EmptyState
  icon={<SearchIcon />}
  title="No Results Found"
  description="Try adjusting your search terms or filters."
  action={
    <Button variant="outline">
      Clear Filters
    </Button>
  }
/>
```

### With Custom Illustration

```jsx
const CustomIllustration = () => (
  <div className="w-32 h-32">
    <img src="/empty-illustration.svg" alt="" />
  </div>
);

<EmptyState
  illustration={<CustomIllustration />}
  title="Welcome to Your Dashboard"
  description="Your personalized dashboard will appear here once you start using the app."
  action={
    <Button variant="primary">
      Get Started
    </Button>
  }
/>
```

### With Multiple Actions

```jsx
<EmptyState
  title="No Projects"
  description="Create a new project or import an existing one."
  action={
    <div className="flex flex-col sm:flex-row gap-3">
      <Button variant="primary">
        Create Project
      </Button>
      <Button variant="outline">
        Import Project
      </Button>
    </div>
  }
/>
```

### Title Only

```jsx
<EmptyState
  icon={<InboxIcon />}
  title="No Messages"
/>
```

### Description Only

```jsx
<EmptyState
  icon={<FolderIcon />}
  description="Your folder is empty. Add some files to get started."
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `ReactNode` | Default icon | Icon to display (16x16 recommended) |
| `illustration` | `ReactNode` | `undefined` | Custom illustration (overrides icon) |
| `title` | `string` | `undefined` | Main heading text |
| `description` | `string` | `undefined` | Descriptive text explaining the empty state |
| `action` | `ReactNode` | `undefined` | Optional call-to-action button or element |
| `className` | `string` | `''` | Additional CSS classes |

## Default Icon

If no `icon` or `illustration` is provided, the component displays a default inbox/archive icon in gray.

## Accessibility

The EmptyState component is fully accessible and includes:

### ARIA Attributes

- `role="status"`: Identifies the element as a status region
- `aria-live="polite"`: Announces changes to screen readers without interrupting
- `aria-hidden="true"`: Hides decorative icons/illustrations from screen readers

### Semantic HTML

- Uses `<h3>` for the title with proper heading hierarchy
- Uses `<p>` for the description text
- Proper semantic structure for screen readers

### Keyboard Navigation

- Action buttons are fully keyboard accessible
- Focus visible indicators on interactive elements
- Tab navigation works as expected

### Screen Reader Support

- Status region is announced to screen readers
- Icons are hidden from screen readers to avoid confusion
- Title and description are properly read
- Action buttons have appropriate labels

### Motion Preferences

- Respects `prefers-reduced-motion` system setting
- Simplified animations when reduced motion is preferred
- Full animations with fade and slide when motion is allowed

## Styling

The EmptyState component uses Tailwind CSS classes and supports dark mode:

### Layout

- Centered flexbox layout (horizontal and vertical)
- Text center alignment
- Minimum height of 400px for consistent appearance
- Responsive padding (more compact on mobile)

### Typography

- Title: `text-xl sm:text-2xl` (responsive sizing)
- Description: `text-base sm:text-lg` (responsive sizing)
- Title: `font-semibold`
- Maximum width of `md` (28rem) for description

### Colors

- Title: `text-gray-900 dark:text-white`
- Description: `text-gray-600 dark:text-gray-400`
- Default icon: `text-gray-400 dark:text-gray-600`

### Spacing

- Icon/Illustration: `mb-6` (24px bottom margin)
- Title: `mb-2` (8px bottom margin)
- Description: `mb-6` (24px bottom margin)
- Padding: `px-4 py-12 sm:px-6 lg:px-8` (responsive)

### Custom Styling

```jsx
<EmptyState
  title="Custom Styled"
  description="Additional classes applied."
  className="bg-gradient-to-br from-brand-50 to-purple-50 dark:from-gray-800 dark:to-gray-900"
/>
```

## Animation

### Entrance Animation

The EmptyState animates in with:
- Fade in (opacity 0 → 1)
- Upward slide (y: 20 → 0)
- Duration: 0.5s with easeOut timing
- Staggered children with 0.1s delay

### Child Elements

Each child element (icon, title, description, action) animates individually:
- Fade in (opacity 0 → 1)
- Upward slide (y: 10 → 0)
- Duration: 0.3s with easeOut timing

### Reduced Motion

When `prefers-reduced-motion` is enabled:
- Only opacity animation is used
- No slide or movement animations
- Respects user accessibility preferences

## Best Practices

### Do's ✅

- Use clear, concise titles that explain the empty state
- Provide helpful descriptions with context
- Include action buttons when users can take action
- Use appropriate icons that match the context
- Keep descriptions under 2-3 sentences
- Use semantic, descriptive text
- Provide next steps when possible

### Don'ts ❌

- Don't use overly technical language
- Don't make empty states feel like errors (unless they are)
- Don't use too much text
- Don't forget to provide actions when applicable
- Don't use icons that don't match the context
- Don't override accessibility features
- Don't ignore dark mode styling

## Real-World Examples

### Empty Search Results

```jsx
<EmptyState
  icon={<SearchIcon />}
  title="No Results Found"
  description="We couldn't find any matches for your search. Try different keywords or check your spelling."
  action={
    <div className="flex gap-3">
      <Button variant="outline">Clear Search</Button>
      <Button variant="ghost">Browse All</Button>
    </div>
  }
/>
```

### Empty List

```jsx
<EmptyState
  icon={<FolderIcon />}
  title="No Files"
  description="Upload your first file to get started."
  action={
    <Button variant="primary">Upload File</Button>
  }
/>
```

### Error State

```jsx
const ErrorIcon = () => (
  <svg className="w-16 h-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

<EmptyState
  icon={<ErrorIcon />}
  title="Something Went Wrong"
  description="We couldn't load your content. Please check your connection and try again."
  action={
    <Button variant="primary">Retry</Button>
  }
/>
```

### Success/Completion State

```jsx
const CheckIcon = () => (
  <svg className="w-16 h-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

<EmptyState
  icon={<CheckIcon />}
  title="All Done!"
  description="You've completed all your tasks. Great job!"
  action={
    <Button variant="outline">View Completed</Button>
  }
/>
```

### No Data Available

```jsx
<EmptyState
  title="No Data Available"
  description="There is no data to display for the selected time period."
  action={
    <Button variant="ghost">Change Time Period</Button>
  }
/>
```

### Empty Inbox

```jsx
<EmptyState
  icon={<InboxIcon />}
  title="Inbox Empty"
  description="You're all caught up! No new messages."
/>
```

### No Team Members

```jsx
<EmptyState
  icon={<UsersIcon />}
  title="No Team Members"
  description="Invite team members to collaborate on this project."
  action={
    <Button variant="primary">Invite Members</Button>
  }
/>
```

## Component Structure

```
EmptyState
├── Icon/Illustration Container (animated)
│   └── Icon or Illustration
├── Title (animated, optional)
├── Description (animated, optional)
└── Action (animated, optional)
```

## Icon Guidelines

### Size
- Recommended: 16x16 (w-16 h-16)
- Can be adjusted based on context
- Keep consistent across your application

### Color
- Default: `text-gray-400 dark:text-gray-600`
- Success: `text-green-500 dark:text-green-400`
- Error: `text-red-500 dark:text-red-400`
- Warning: `text-yellow-500 dark:text-yellow-400`
- Info: `text-blue-500 dark:text-blue-400`

### Style
- Use outline/stroke style for consistency
- Stroke width: 1.5 recommended
- Ensure icons are accessible (aria-hidden="true")

## Responsive Behavior

### Mobile (< 640px)
- Text size: `text-xl` (title), `text-base` (description)
- Padding: `px-4 py-12`
- Action buttons stack vertically

### Tablet (640px - 1024px)
- Text size: `text-2xl` (title), `text-lg` (description)
- Padding: `px-6 py-12`
- Action buttons can be horizontal or vertical

### Desktop (> 1024px)
- Text size: `text-2xl` (title), `text-lg` (description)
- Padding: `px-8 py-12`
- Action buttons horizontal

## Examples

See `EmptyState.example.jsx` for comprehensive usage examples including:
- Basic usage
- With action buttons
- Custom icons
- Multiple actions
- Custom illustrations
- Real-world scenarios
- Title/description only
- Custom styling
- Accessibility features
- Animation behavior
- Dark mode support
- Responsive design

## Requirements Validation

This component satisfies the following requirements:

- **Requirement 2.12**: Empty state components with illustrations
- **Requirement 12.2**: Hover effects and animations
- **Requirement 12.9**: Respects reduced motion preferences
- **Requirement 14.4**: Dark mode color adjustments
- **Requirement 14.5**: Sufficient contrast ratios in both themes
- **Requirement 16.1**: Keyboard navigation support
- **Requirement 16.2**: ARIA labels and descriptions
- **Requirement 16.3**: Focus indicators
- **Requirement 16.5**: Color contrast ratios meet WCAG AA standards
- **Requirement 16.7**: Alternative text for images and icons
- **Requirement 16.9**: Reduced motion support
- **Requirement 20.1**: Consistent spacing
- **Requirement 20.2**: Consistent border radius
- **Requirement 20.4**: Consistent icon sizes
- **Requirement 20.7**: Consistent typography hierarchy

## Browser Support

The EmptyState component works in all modern browsers that support:
- CSS Flexbox
- CSS Custom Properties
- Framer Motion (React 18+)
- Modern JavaScript (ES6+)
- SVG graphics

## Performance

- Lightweight component with minimal re-renders
- Animations use GPU-accelerated properties (opacity, transform)
- Efficient event listeners with proper cleanup
- Optimized for accessibility without performance cost
- No unnecessary state management

## Testing

The component includes comprehensive unit tests covering:
- Rendering with different prop combinations
- Icon and illustration support
- Action button functionality
- Accessibility features
- Dark mode support
- Responsive design
- Real-world scenarios
- Edge cases
- Animation support

Run tests with:
```bash
npm test EmptyState.test.jsx
```

## Related Components

- **Button**: Used for action buttons
- **Alert**: For displaying important messages
- **Skeleton**: For loading states
- **Modal**: For dialogs and overlays

## Migration Guide

If you're migrating from a custom empty state implementation:

1. Replace custom empty state markup with `<EmptyState>`
2. Move icon/illustration to `icon` or `illustration` prop
3. Move heading text to `title` prop
4. Move description text to `description` prop
5. Move action buttons to `action` prop
6. Remove custom animation code (handled by component)
7. Remove custom accessibility attributes (handled by component)
8. Test with screen readers and keyboard navigation

## Troubleshooting

### Icon not displaying
- Ensure icon is a valid React component
- Check icon has proper className for sizing
- Verify icon SVG has proper viewBox

### Animation not working
- Check Framer Motion is installed
- Verify component is not inside AnimatePresence incorrectly
- Check browser supports CSS transforms

### Dark mode not working
- Ensure dark mode is enabled in your app
- Check Tailwind dark mode configuration
- Verify dark: classes are not being purged

### Layout issues
- Check parent container has proper height
- Verify no conflicting CSS
- Ensure proper spacing around component

## Contributing

When contributing to this component:
- Maintain accessibility features
- Test with screen readers
- Verify dark mode support
- Check responsive behavior
- Update tests for new features
- Update documentation
- Follow existing code style

## License

This component is part of the StudySync AI design system.
