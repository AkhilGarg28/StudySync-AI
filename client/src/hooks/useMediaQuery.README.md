# useMediaQuery Hook

A custom React hook for detecting media query matches, enabling responsive behavior in components. Works seamlessly with Tailwind CSS breakpoints and supports any valid CSS media query.

## Features

- ✅ Detects media query matches in real-time
- ✅ Works with Tailwind CSS breakpoints
- ✅ Supports any valid CSS media query
- ✅ Automatic cleanup on unmount
- ✅ TypeScript-friendly
- ✅ Lightweight and performant
- ✅ Helper hook for common breakpoints

## Installation

The hook is already included in the project. Simply import it:

```javascript
import { useMediaQuery, useBreakpoint } from './hooks/useMediaQuery';
```

## Basic Usage

### Simple Media Query

```javascript
import { useMediaQuery } from './hooks/useMediaQuery';

function MyComponent() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  
  return (
    <div>
      {isMobile ? <MobileView /> : <DesktopView />}
    </div>
  );
}
```

### Using Tailwind Breakpoints

```javascript
function ResponsiveComponent() {
  const isMd = useMediaQuery('(min-width: 768px)');
  const isLg = useMediaQuery('(min-width: 1024px)');
  
  return (
    <div className={`grid ${isMd ? 'grid-cols-2' : 'grid-cols-1'} ${isLg ? 'grid-cols-3' : ''}`}>
      {/* Content */}
    </div>
  );
}
```

### Using the Breakpoint Helper

```javascript
import { useBreakpoint } from './hooks/useMediaQuery';

function AdaptiveLayout() {
  const { isMobile, isTablet, isDesktop, isMd, isLg } = useBreakpoint();
  
  return (
    <div>
      {isMobile && <MobileMenu />}
      {isTablet && <TabletMenu />}
      {isDesktop && <DesktopMenu />}
    </div>
  );
}
```

## API Reference

### `useMediaQuery(query)`

Detects if a media query matches the current viewport.

**Parameters:**
- `query` (string): A valid CSS media query string

**Returns:**
- `boolean`: `true` if the media query matches, `false` otherwise

**Example:**
```javascript
const matches = useMediaQuery('(min-width: 768px)');
```

### `useBreakpoint()`

Returns an object with boolean flags for all Tailwind breakpoints.

**Returns:**
```javascript
{
  isXs: boolean,    // >= 475px
  isSm: boolean,    // >= 640px
  isMd: boolean,    // >= 768px
  isLg: boolean,    // >= 1024px
  isXl: boolean,    // >= 1280px
  is2Xl: boolean,   // >= 1536px
  isMobile: boolean,   // < 768px
  isTablet: boolean,   // >= 768px and < 1024px
  isDesktop: boolean,  // >= 1024px
}
```

**Example:**
```javascript
const { isMobile, isDesktop } = useBreakpoint();
```

## Tailwind Breakpoints

The hook works with the following Tailwind breakpoints defined in `tailwind.config.js`:

| Breakpoint | Min Width | Media Query |
|------------|-----------|-------------|
| xs | 475px | `(min-width: 475px)` |
| sm | 640px | `(min-width: 640px)` |
| md | 768px | `(min-width: 768px)` |
| lg | 1024px | `(min-width: 1024px)` |
| xl | 1280px | `(min-width: 1280px)` |
| 2xl | 1536px | `(min-width: 1536px)` |

## Common Use Cases

### 1. Conditional Rendering

```javascript
function Sidebar() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  if (!isDesktop) return null;
  
  return <aside>{/* Sidebar content */}</aside>;
}
```

### 2. Responsive Styles

```javascript
function Card() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  
  return (
    <div className={isMobile ? 'p-4' : 'p-8'}>
      {/* Card content */}
    </div>
  );
}
```

### 3. Orientation Detection

```javascript
function Gallery() {
  const isPortrait = useMediaQuery('(orientation: portrait)');
  
  return (
    <div className={isPortrait ? 'grid-cols-2' : 'grid-cols-4'}>
      {/* Images */}
    </div>
  );
}
```

### 4. Dark Mode Detection

```javascript
function ThemeDetector() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  
  return (
    <div className={prefersDark ? 'dark' : 'light'}>
      {/* Content */}
    </div>
  );
}
```

### 5. Touch Device Detection

```javascript
function InteractiveButton() {
  const hasHover = useMediaQuery('(hover: hover)');
  
  return (
    <button className={hasHover ? 'hover:scale-105' : 'active:scale-95'}>
      Click me
    </button>
  );
}
```

### 6. High DPI Screens

```javascript
function ResponsiveImage() {
  const isRetina = useMediaQuery('(min-resolution: 2dppx)');
  
  return (
    <img 
      src={isRetina ? '/image@2x.png' : '/image.png'} 
      alt="Responsive"
    />
  );
}
```

## Advanced Examples

### Multiple Breakpoints

```javascript
function ComplexLayout() {
  const { isMobile, isTablet, isDesktop } = useBreakpoint();
  
  const columns = isMobile ? 1 : isTablet ? 2 : 4;
  
  return (
    <div className={`grid grid-cols-${columns} gap-4`}>
      {/* Content */}
    </div>
  );
}
```

### Range Queries

```javascript
function TabletOnly() {
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  
  if (!isTablet) return null;
  
  return <div>Tablet-specific content</div>;
}
```

### Combining Queries

```javascript
function SmartComponent() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isPortrait = useMediaQuery('(orientation: portrait)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  
  return (
    <div 
      className={`
        ${isMobile ? 'p-4' : 'p-8'}
        ${isPortrait ? 'flex-col' : 'flex-row'}
      `}
      style={{
        transition: prefersReducedMotion ? 'none' : 'all 0.3s ease'
      }}
    >
      {/* Content */}
    </div>
  );
}
```

## Performance Considerations

- The hook uses `window.matchMedia()` which is efficient and native
- Event listeners are automatically cleaned up on unmount
- Multiple instances of the same query will each create their own listener
- Consider memoizing components that use this hook if they re-render frequently

## Browser Support

This hook uses `window.matchMedia()` which is supported in all modern browsers:
- Chrome 9+
- Firefox 6+
- Safari 5.1+
- Edge 12+
- Opera 12.1+

## Testing

The hook includes comprehensive tests. Run them with:

```bash
npm test -- useMediaQuery.test.js
```

## Related Hooks

- `useReducedMotion` - Detects reduced motion preference
- `useTheme` - Manages light/dark theme

## Requirements Validation

**Validates: Requirements 11.1, 11.2**

This hook satisfies the following acceptance criteria:
- ✅ 11.1: Adapts layouts for mobile (320px-767px), tablet (768px-1023px), and desktop (1024px+) screens
- ✅ 11.2: Provides mobile navigation with responsive behavior detection

## License

Part of the StudySync AI project.
