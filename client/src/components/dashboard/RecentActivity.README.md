# RecentActivity Component

Enhanced activity timeline component with icons, animations, and hover effects.

## Features

- **Timeline Visualization**: Vertical timeline with connecting lines between activities
- **Activity Icons**: Dynamic icons based on activity type (BookOpen, FileText, Upload, CheckCircle)
- **Color Coding**: Difficulty-based color coding (easy: green, medium: yellow, hard: red)
- **Relative Time**: Human-readable time formatting (e.g., "2h ago", "1d ago")
- **Hover Effects**: Smooth animations on hover with scale and border transitions
- **Dark Mode**: Full dark mode support with appropriate color adjustments
- **Empty State**: Friendly empty state when no activities are present
- **Stagger Animations**: Items animate in with a stagger effect using Framer Motion

## Usage

```jsx
import RecentActivity from './components/dashboard/RecentActivity';

const logs = [
  {
    _id: '1',
    topic: 'Calculus Study Session',
    subject: 'Mathematics',
    difficulty: 'hard',
    creditValue: 10,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    _id: '2',
    topic: 'Physics Notes Upload',
    subject: 'Physics',
    difficulty: 'medium',
    creditValue: 5,
    createdAt: '2024-01-15T09:00:00Z',
  },
];

<RecentActivity logs={logs} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `logs` | `Array` | `[]` | Array of activity log objects |
| `className` | `string` | `''` | Additional CSS classes |

## Log Object Structure

```typescript
{
  _id: string;           // Unique identifier (required)
  topic: string;         // Activity title (required)
  subject?: string;      // Subject name (optional)
  difficulty?: string;   // Difficulty level: 'easy', 'medium', 'hard' (optional)
  creditValue?: number;  // Credit points earned (optional)
  createdAt?: string;    // ISO timestamp (optional)
  type?: string;         // Activity type for icon selection (optional)
  status?: string;       // Activity status (optional)
}
```

## Icon Selection Logic

The component automatically selects icons based on activity properties:

- **BookOpen**: Math or Science subjects
- **Upload**: Upload-related activities (topic contains "upload" or type is "upload")
- **CheckCircle**: Completed activities (type or status is "completed")
- **FileText**: Default icon for all other activities

## Color Coding

Activity icons are color-coded based on difficulty:

- **Easy**: Green (`text-green-500 bg-green-50`)
- **Medium**: Yellow (`text-yellow-500 bg-yellow-50`)
- **Hard**: Red (`text-red-500 bg-red-50`)
- **Default**: Brand purple (`text-brand-500 bg-brand-50`)

## Animations

- **Container**: Fades in with stagger effect for children
- **Items**: Slide up and fade in with stagger delay
- **Hover**: Icon scales up (110%), card shadow increases, border color changes
- **Timeline**: Smooth gradient fade-out on the last item

## Accessibility

- Semantic HTML structure
- Proper color contrast ratios
- Keyboard navigation support through hover states
- Screen reader friendly content structure

## Dark Mode

The component fully supports dark mode with:
- Adjusted background colors (`dark:bg-gray-800`)
- Adjusted text colors (`dark:text-white`, `dark:text-gray-400`)
- Adjusted border colors (`dark:border-gray-700`)
- Adjusted icon background opacity (`dark:bg-red-900/20`)

## Requirements Validation

- **Requirement 3.4**: Timeline visualization with icons ✓
- **Requirement 20.4**: Consistent icon sizes and styles ✓

## Related Components

- `StatsGrid`: Dashboard statistics grid
- `Card`: Base card component
- `Badge`: Badge component for tags

## Dependencies

- `framer-motion`: Animation library
- `lucide-react`: Icon library
- `../../utils/formatDate`: Time formatting utilities
- `../../utils/cn`: Class name utility
- `../../utils/animations`: Animation variants
