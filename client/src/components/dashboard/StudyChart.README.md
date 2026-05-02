# StudyChart Component

Enhanced chart component for displaying study activity with smooth animations, custom tooltips, and dark mode support.

## Features

- **Design System Colors**: Uses brand purple colors from the design system
- **Smooth Animations**: 1000ms animated data transitions with easing
- **Custom Tooltips**: Shows detailed information including comparison to target
- **Interactive Legend**: Click legend items to show/hide datasets
- **Dark Mode Support**: Automatically adjusts colors based on theme
- **Trend Indicator**: Shows weekly progress percentage
- **Summary Statistics**: Displays total hours, average, and target

## Usage

```jsx
import StudyChart from './components/dashboard/StudyChart';

function Dashboard() {
  return (
    <div>
      <StudyChart />
    </div>
  );
}
```

## Props

Currently, the component uses sample data. In a production environment, you would extend it to accept props:

```jsx
<StudyChart
  data={studyData}
  target={targetHours}
  period="week"
/>
```

## Interactions

1. **Hover**: Hover over data points to see detailed tooltips with:
   - Day of the week
   - Study hours
   - Comparison to target (above/below)

2. **Legend Click**: Click on legend items to toggle dataset visibility:
   - Click "Study Hours" to hide/show actual study data
   - Click "Target" to hide/show target line

3. **Dark Mode**: The chart automatically adjusts colors when theme changes:
   - Lighter purple in dark mode for better visibility
   - Adjusted grid lines and text colors
   - Tooltip background adapts to theme

## Chart Configuration

### Data Structure

```javascript
{
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Study Hours',
      data: [2.5, 3.2, 2.8, 4.1, 3.5, 5.2, 4.8],
      // Styling...
    },
    {
      label: 'Target',
      data: [3, 3, 3, 3, 3, 3, 3],
      // Styling...
    }
  ]
}
```

### Chart Options

- **Animation**: 1000ms duration with easeInOutQuart easing
- **Interaction Mode**: Index mode (shows all datasets at cursor position)
- **Tension**: 0.4 for smooth curved lines
- **Fill**: Gradient fill under the study hours line
- **Grid**: Horizontal grid lines only, hidden on x-axis

## Color Scheme

### Light Mode
- Study Hours: `#8b5cf6` (brand-500)
- Target: `#9ca3af` (gray-400)
- Grid: `#f3f4f6` (gray-100)
- Text: `#374151` (gray-700)

### Dark Mode
- Study Hours: `#a78bfa` (brand-400)
- Target: `#6b7280` (gray-500)
- Grid: `#374151` (gray-700)
- Text: `#d1d5db` (gray-300)

## Accessibility

- Semantic HTML structure
- Keyboard accessible legend
- High contrast colors in both themes
- Screen reader friendly labels

## Requirements Validated

- **3.2**: Study charts with smooth animations, tooltips, and interactive legends
- **12.7**: Animated chart data with smooth transitions
- **14.6**: Chart colors adjusted for dark mode visibility

## Dependencies

- `react-chartjs-2`: React wrapper for Chart.js
- `chart.js`: Charting library
- `framer-motion`: Animation library
- `lucide-react`: Icon library
- Custom hooks: `useTheme`
- Custom components: `Card`

## Example

See `StudyChart.example.jsx` for a complete example with usage instructions.
