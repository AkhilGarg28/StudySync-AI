# useReducedMotion Hook

A custom React hook that detects the user's motion preferences for accessibility compliance.

## Purpose

This hook detects the `prefers-reduced-motion` media query and returns a boolean indicating whether the user has requested reduced motion in their system settings. This is essential for WCAG AA accessibility compliance (Requirements 12.9, 16.9).

## Usage

```javascript
import { useReducedMotion } from './hooks/useReducedMotion';

function MyComponent() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ x: prefersReducedMotion ? 0 : 100 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
    >
      Content
    </motion.div>
  );
}
```

## Return Value

- **Type**: `boolean`
- **Value**: `true` if the user prefers reduced motion, `false` otherwise

## How It Works

1. Creates a media query listener for `(prefers-reduced-motion: reduce)`
2. Returns the current state of the media query
3. Automatically updates when the user changes their system preferences
4. Cleans up the event listener when the component unmounts

## Accessibility Considerations

### When to Use

Use this hook whenever you implement animations or transitions:

- Page transitions
- Component entrance/exit animations
- Hover effects
- Scroll-triggered animations
- Loading spinners with motion
- Parallax effects
- Auto-playing carousels

### Best Practices

1. **Disable or Reduce Animations**: When `prefersReducedMotion` is `true`, either:
   - Set animation duration to 0
   - Remove transform animations (scale, rotate, translate)
   - Keep only opacity transitions (fade effects are generally acceptable)

2. **Don't Remove All Motion**: Some motion is acceptable:
   - Simple fade transitions (opacity changes)
   - Instant state changes
   - Focus indicators

3. **Test Your Implementation**:
   - Enable "Reduce motion" in your OS settings
   - Verify animations are appropriately reduced
   - Ensure functionality remains intact

### Operating System Settings

Users can enable reduced motion in:

- **macOS**: System Preferences → Accessibility → Display → Reduce motion
- **Windows**: Settings → Ease of Access → Display → Show animations
- **iOS**: Settings → Accessibility → Motion → Reduce Motion
- **Android**: Settings → Accessibility → Remove animations

## Examples

See `useReducedMotion.example.js` for comprehensive usage examples including:

- Conditional animations with Framer Motion
- Animation variants based on motion preference
- Hover effects with reduced motion support
- Custom animation logic
- Completely disabling animations

## Integration with Framer Motion

This hook works seamlessly with Framer Motion:

```javascript
const prefersReducedMotion = useReducedMotion();

const variants = {
  hidden: { 
    opacity: 0, 
    y: prefersReducedMotion ? 0 : 20 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0 : 0.3
    }
  }
};
```

## Browser Support

This hook uses the `matchMedia` API, which is supported in all modern browsers:

- Chrome 9+
- Firefox 6+
- Safari 5.1+
- Edge 12+

## Related Requirements

- **Requirement 12.9**: Animation system shall respect user's reduced motion preferences
- **Requirement 16.9**: Accessibility layer shall support reduced motion preferences

## Testing

Unit tests are available in `useReducedMotion.test.js` and cover:

- Media query detection
- Event listener management
- State changes
- Hook behavior simulation

Run tests with:
```bash
npm test -- useReducedMotion.test.js
```
