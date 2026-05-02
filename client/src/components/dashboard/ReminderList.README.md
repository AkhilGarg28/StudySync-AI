# ReminderList Component

Enhanced reminder list component with priority indicators, due date highlighting, icons, and smooth animations.

**Validates: Requirements 3.5, 20.1**

## Features

- ✅ Priority badges with color-coded variants (High, Medium, Low)
- ✅ Due date highlighting with visual indicators
  - Overdue: Red left border + "Overdue" label
  - Due Today: Yellow left border + "Due Today" label
  - Due Soon (1-2 days): Yellow left border + "Due Soon" label
  - Upcoming: Standard display with formatted date
- ✅ Type-specific icons (Assignment, Exam, Reading, Note, General)
- ✅ Smooth hover effects with scale and slide animations
- ✅ Staggered entrance animations using Framer Motion
- ✅ Dark mode support with proper contrast
- ✅ Empty state with helpful message
- ✅ Responsive design

## Usage

```jsx
import ReminderList from './components/dashboard/ReminderList';

const reminders = [
  {
    id: '1',
    subject: 'Submit Math Assignment',
    type: 'assignment',
    priority: 'high',
    dueDate: '2024-03-15T10:00:00Z',
  },
  {
    id: '2',
    subject: 'Physics Exam Preparation',
    type: 'exam',
    priority: 'medium',
    dueDate: '2024-03-20T14:00:00Z',
  },
];

<ReminderList items={reminders} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `Array` | `[]` | Array of reminder objects |
| `className` | `string` | `undefined` | Additional CSS classes |

## Reminder Object Structure

```typescript
{
  id: string;              // Unique identifier
  subject: string;         // Reminder title/subject
  message?: string;        // Fallback message if no subject
  type: 'assignment' | 'exam' | 'reading' | 'note' | 'general';
  priority: 'high' | 'medium' | 'low';
  dueDate?: string | Date; // ISO date string or Date object
}
```

## Reminder Types

- `assignment`: File/document icon
- `exam`: Book icon
- `reading`: Book icon
- `note`: Bell icon
- `general`: Bell icon (default)

## Priority Levels

- `high`: Red badge (error variant)
- `medium`: Yellow badge (warning variant)
- `low`: Blue badge (info variant)

## Due Date Status

The component automatically calculates and displays due date status:

- **Overdue**: Past due date - Red left border, AlertCircle icon, red text
- **Due Today**: Due date is today - Yellow left border, Clock icon, yellow text
- **Due Soon**: Due within 1-2 days - Yellow left border, Clock icon, yellow text
- **Upcoming**: Due in 3+ days - Standard display with formatted date

## Animations

- **Container**: Staggered children animation on mount
- **Items**: Fade in and slide up on mount
- **Hover**: Scale up (1.02) and slide right (4px) with spring physics
- **Tap**: Scale down (0.98) for press feedback

## Accessibility

- Semantic HTML structure
- Proper color contrast in both light and dark modes
- Icon labels for screen readers
- Keyboard navigation support through clickable elements

## Dark Mode

The component fully supports dark mode with:
- Adjusted background colors
- Proper text contrast
- Adapted border colors
- Icon color adjustments

## Empty State

When no reminders are provided, the component displays:
- Large bell icon
- "No reminders" message
- Centered layout

## Examples

See `ReminderList.example.jsx` for comprehensive usage examples including:
- Full reminder list with various states
- Filtered lists (e.g., high priority only)
- Empty state
- Reminders without due dates

## Testing

Run tests with:
```bash
npm test -- ReminderList.test.jsx
```

Tests cover:
- Empty state rendering
- Reminder display with subject/message
- Priority badge rendering
- Due date status calculations
- Multiple reminder rendering
- Fallback behavior
