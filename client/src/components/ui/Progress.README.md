# Progress Component

A comprehensive progress indicator component with both linear and circular variants. Supports multiple sizes, color variants, animations, and full accessibility features.

## Features

- ✅ Linear and circular progress variants
- ✅ Multiple size options (sm, md, lg)
- ✅ Color variants (default, success, warning, error)
- ✅ Optional percentage labels
- ✅ Smooth animations with Framer Motion
- ✅ Respects reduced motion preferences
- ✅ Full accessibility support (ARIA attributes, role="progressbar")
- ✅ Custom max values
- ✅ Customizable stroke width for circular variant
- ✅ Dark mode support

## Installation

The Progress component is part of the UI component library and requires the following dependencies:

```bash
npm install framer-motion
```

## Basic Usage

### Linear Progress

```jsx
import Progress from './components/ui/Progress';

function App() {
  return (
    <div>
      {/* Basic linear progress */}
      <Progress value={50} />
      
      {/* With label */}
      <Progress value={75} showLabel />
      
      {/* With custom label */}
      <Progress value={60} showLabel label="File upload progress" />
    </div>
  );
}
```

### Circular Progress

```jsx
import Progress from './components/ui/Progress';

function App() {
  return (
    <div>
      {/* Basic circular progress */}
      <Progress type="circular" value={50} />
      
      {/* With label */}
      <Progress type="circular" value={75} showLabel />
      
      {/* Large size with label */}
      <Progress type="circular" value={60} size="lg" showLabel />
    </div>
  );
}
```

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'linear' \| 'circular'` | `'linear'` | Progress indicator type |
| `value` | `number` | `0` | Current progress value (0-100 or 0-max) |
| `max` | `number` | `100` | Maximum value for progress calculation |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size variant |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Color variant |
| `showLabel` | `boolean` | `false` | Show percentage label |
| `animated` | `boolean` | `true` | Enable animations |
| `strokeWidth` | `number` | `8` | Stroke width for circular variant (in pixels) |
| `label` | `string` | - | Accessible label for screen readers |
| `className` | `string` | - | Additional CSS classes |

### Size Variants

#### Linear Progress
- `sm`: 4px height
- `md`: 8px height (default)
- `lg`: 12px height

#### Circular Progress
- `sm`: 48px diameter
- `md`: 64px diameter (default)
- `lg`: 96px diameter

### Color Variants

- `default`: Brand purple color
- `success`: Green color for completed/successful states
- `warning`: Yellow color for warning states
- `error`: Red color for error states

## Examples

### Size Variants

```jsx
{/* Linear sizes */}
<Progress value={60} size="sm" showLabel />
<Progress value={60} size="md" showLabel />
<Progress value={60} size="lg" showLabel />

{/* Circular sizes */}
<Progress type="circular" value={60} size="sm" showLabel />
<Progress type="circular" value={60} size="md" showLabel />
<Progress type="circular" value={60} size="lg" showLabel />
```

### Color Variants

```jsx
{/* Linear colors */}
<Progress value={70} variant="default" showLabel />
<Progress value={85} variant="success" showLabel />
<Progress value={45} variant="warning" showLabel />
<Progress value={25} variant="error" showLabel />

{/* Circular colors */}
<Progress type="circular" value={70} variant="default" showLabel />
<Progress type="circular" value={85} variant="success" showLabel />
<Progress type="circular" value={45} variant="warning" showLabel />
<Progress type="circular" value={25} variant="error" showLabel />
```

### Custom Max Value

```jsx
{/* 50 out of 200 = 25% */}
<Progress value={50} max={200} showLabel />

{/* 7 out of 10 = 70% */}
<Progress value={7} max={10} showLabel />
```

### Stroke Width (Circular Only)

```jsx
<Progress type="circular" value={60} strokeWidth={4} showLabel />
<Progress type="circular" value={60} strokeWidth={8} showLabel />
<Progress type="circular" value={60} strokeWidth={12} showLabel />
```

### Without Animation

```jsx
{/* Useful for reduced motion preferences or static displays */}
<Progress value={70} animated={false} showLabel />
<Progress type="circular" value={70} animated={false} showLabel />
```

### Real-world Use Cases

#### File Upload Progress

```jsx
function FileUpload() {
  const [progress, setProgress] = useState(0);
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">document.pdf</span>
        <span className="text-sm text-gray-500">3.2 MB / 5.0 MB</span>
      </div>
      <Progress value={progress} variant="default" />
    </div>
  );
}
```

#### Quiz Progress

```jsx
function QuizProgress({ currentQuestion, totalQuestions }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Quiz Progress</span>
        <span className="text-sm text-gray-500">
          {currentQuestion} / {totalQuestions} questions
        </span>
      </div>
      <Progress 
        value={currentQuestion} 
        max={totalQuestions} 
        variant="success" 
      />
    </div>
  );
}
```

#### Study Goal Dashboard

```jsx
function StudyGoal({ minutesStudied, goalMinutes }) {
  const percentage = (minutesStudied / goalMinutes) * 100;
  
  return (
    <div className="flex items-center gap-4">
      <Progress 
        type="circular" 
        value={percentage} 
        variant="success" 
        showLabel 
        size="lg" 
      />
      <div>
        <p className="font-medium">Daily Study Goal</p>
        <p className="text-sm text-gray-600">
          {minutesStudied} minutes of {goalMinutes} minutes
        </p>
      </div>
    </div>
  );
}
```

#### Course Completion

```jsx
function CourseProgress({ completedLessons, totalLessons }) {
  const percentage = (completedLessons / totalLessons) * 100;
  
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Course Completion</span>
        <span className="text-sm text-gray-500">
          {completedLessons} / {totalLessons} lessons
        </span>
      </div>
      <Progress value={percentage} variant="default" showLabel />
    </div>
  );
}
```

## Accessibility

The Progress component follows WCAG accessibility guidelines:

### ARIA Attributes

- `role="progressbar"`: Identifies the element as a progress indicator
- `aria-valuenow`: Current progress value (0-100)
- `aria-valuemin`: Minimum value (always 0)
- `aria-valuemax`: Maximum value (always 100)
- `aria-label`: Descriptive label for screen readers

### Screen Reader Support

```jsx
{/* Provides context for screen readers */}
<Progress 
  value={50} 
  label="File upload progress" 
/>

{/* Screen reader announces: "File upload progress, 50 percent" */}
```

### Reduced Motion

The component automatically respects the user's `prefers-reduced-motion` setting:

```jsx
{/* Animations are automatically disabled if user prefers reduced motion */}
<Progress value={50} />

{/* Or manually disable animations */}
<Progress value={50} animated={false} />
```

### Visual Labels

When `showLabel` is true, the percentage label is hidden from screen readers using `aria-hidden="true"` to avoid redundant announcements, since the value is already conveyed through ARIA attributes.

## Styling

### Custom Styling

You can add custom classes to further style the component:

```jsx
<Progress 
  value={50} 
  className="my-4 w-full max-w-md" 
/>
```

### Dark Mode

The component automatically adapts to dark mode:

```jsx
{/* Automatically adjusts colors in dark mode */}
<Progress value={50} />
<Progress type="circular" value={50} />
```

## Animation Details

### Linear Progress

- Uses Framer Motion for smooth width transitions
- Spring physics: `stiffness: 100, damping: 20`
- Animates from 0% to target value on mount
- Smoothly transitions when value changes

### Circular Progress

- Uses SVG stroke-dashoffset for circular animation
- Spring physics: `stiffness: 100, damping: 20`
- Rotated -90 degrees to start from top
- Rounded line caps for smooth appearance

### Performance

- Animations are GPU-accelerated
- Respects `prefers-reduced-motion` for accessibility
- Minimal re-renders with React.memo optimization

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## Best Practices

### Do's

✅ Use appropriate color variants to convey meaning:
- `success` for completed tasks
- `warning` for tasks needing attention
- `error` for failed operations
- `default` for neutral progress

✅ Provide descriptive labels for screen readers:
```jsx
<Progress value={50} label="File upload progress" />
```

✅ Show percentage labels for clarity:
```jsx
<Progress value={75} showLabel />
```

✅ Use circular progress for compact displays:
```jsx
<Progress type="circular" value={60} showLabel size="sm" />
```

### Don'ts

❌ Don't use progress bars for indeterminate loading states (use Spinner instead)

❌ Don't update progress too frequently (can cause performance issues):
```jsx
// Bad: Updates every millisecond
setInterval(() => setProgress(prev => prev + 0.1), 1);

// Good: Updates every 100ms or on meaningful increments
setInterval(() => setProgress(prev => prev + 1), 100);
```

❌ Don't use progress without context:
```jsx
// Bad: No context
<Progress value={50} />

// Good: With context
<div>
  <p>Uploading file...</p>
  <Progress value={50} label="File upload" />
</div>
```

## Troubleshooting

### Progress not animating

1. Check if `animated` prop is set to `false`
2. Check if user has `prefers-reduced-motion` enabled
3. Ensure Framer Motion is installed

### Circular progress not rendering correctly

1. Verify `strokeWidth` is appropriate for the size
2. Check if parent container has sufficient space
3. Ensure SVG is not being clipped by overflow

### Value not updating

1. Ensure `value` prop is being updated in state
2. Check if value is within 0-max range
3. Verify component is re-rendering when value changes

## Related Components

- **Spinner**: For indeterminate loading states
- **Skeleton**: For content loading placeholders
- **Badge**: For status indicators

## Version History

- **v1.0.0**: Initial release with linear and circular variants
  - Multiple size options
  - Color variants
  - Accessibility features
  - Animation support
  - Dark mode support
