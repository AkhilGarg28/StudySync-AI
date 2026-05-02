# SubjectProgress Component

Enhanced subject progress display component with visual progress bars, color coding, percentage labels, and hover effects.

## Features

- **Visual Progress Bars**: Uses the enhanced Progress component for smooth, animated progress visualization
- **Color Coding**: Automatically applies color variants based on progress percentage
  - 🔴 Red (Error): 0-40% - Needs attention
  - 🟡 Yellow (Warning): 41-70% - Good progress
  - 🟢 Green (Success): 71-100% - Excellent progress
- **Percentage Labels**: Displays progress percentage next to each subject name
- **Hover Effects**: Interactive scale animation on hover for better user engagement
- **Staggered Animations**: Entrance animations with stagger effect for visual appeal
- **Dark Mode Support**: Fully compatible with light and dark themes
- **Accessibility**: Includes ARIA labels for screen readers

## Usage

```jsx
import SubjectProgress from './components/dashboard/SubjectProgress';

const MyDashboard = () => {
  const subjects = [
    { name: 'Mathematics', value: 85 },
    { name: 'Physics', value: 60 },
    { name: 'Chemistry', value: 30 },
  ];

  return (
    <div>
      <h2>Your Progress</h2>
      <SubjectProgress items={subjects} />
    </div>
  );
};
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Array<{name: string, value: number}>` | `[]` | Array of subject items with name and progress value (0-100) |
| `className` | `string` | `undefined` | Additional CSS classes to apply to the container |

## Item Structure

Each item in the `items` array should have the following structure:

```typescript
{
  name: string;    // Subject name (e.g., "Mathematics")
  value: number;   // Progress percentage (0-100)
}
```

## Color Coding Logic

The component automatically determines the color variant based on the progress value:

```javascript
const getProgressVariant = (value) => {
  if (value <= 40) return 'error';    // Red
  if (value <= 70) return 'warning';  // Yellow
  return 'success';                   // Green
};
```

## Examples

### Basic Usage

```jsx
<SubjectProgress 
  items={[
    { name: 'Mathematics', value: 85 },
    { name: 'Physics', value: 60 },
  ]} 
/>
```

### With Custom Styling

```jsx
<SubjectProgress 
  items={subjects}
  className="my-custom-class"
/>
```

### Empty State

```jsx
<SubjectProgress items={[]} />
// Renders an empty container
```

## Accessibility

The component includes several accessibility features:

- **ARIA Labels**: Each progress bar has a descriptive label (e.g., "Mathematics progress")
- **Semantic HTML**: Uses appropriate HTML elements for structure
- **Keyboard Navigation**: Fully navigable with keyboard
- **Screen Reader Support**: Progress values and labels are announced correctly
- **Color Contrast**: Meets WCAG AA standards in both light and dark modes

## Animation Details

### Entrance Animation
- Each subject item animates in with a fade and slide-up effect
- Staggered delay of 0.1s between items for a cascading effect

### Hover Animation
- Progress bars scale up slightly (1.01x) on hover
- Smooth spring animation for natural feel
- Subject name color transitions on hover

## Dependencies

- `framer-motion`: For animations and hover effects
- `../ui/Progress`: Enhanced Progress component
- `../../utils/cn`: Class name utility for conditional styling

## Related Components

- [Progress](../ui/Progress.jsx) - The underlying progress bar component
- [StatsGrid](./StatsGrid.jsx) - Dashboard statistics display
- [StudyChart](./StudyChart.jsx) - Study time visualization

## Testing

The component includes comprehensive unit tests. Run tests with:

```bash
npm test -- SubjectProgress.test.jsx
```

## Design Specifications

This component implements requirements from the Complete UI Redesign spec:

- **Requirement 3.3**: Dashboard Visual Enhancement - Subject progress with visual progress bars, percentages, and color coding
- **Requirement 12.2**: Animation and Micro-interactions - Hover effects on interactive elements
- **Requirement 20.1**: Visual Consistency and Polish - Consistent spacing throughout the application
