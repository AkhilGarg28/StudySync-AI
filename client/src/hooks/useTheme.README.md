# useTheme Hook

A React hook for managing theme (light/dark mode) in the StudySync AI application with localStorage persistence and smooth transitions.

## Features

- ✅ Light and dark theme support
- ✅ localStorage persistence
- ✅ Automatic DOM class updates
- ✅ Smooth theme transitions
- ✅ Simple toggle function
- ✅ Context-based state management
- ✅ TypeScript-friendly API

## Installation

The hook is already installed in the project. No additional dependencies required.

## Usage

### 1. Wrap Your App with ThemeProvider

In `main.jsx`, wrap your app with the `ThemeProvider`:

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './hooks/useTheme';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

### 2. Use the Hook in Components

```jsx
import { useTheme } from './hooks/useTheme';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}
```

## API Reference

### ThemeProvider

A context provider component that manages theme state.

**Props:**
- `children`: React nodes to wrap

**Example:**
```jsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

### useTheme()

A hook that returns the current theme state and toggle function.

**Returns:**
```typescript
{
  theme: 'light' | 'dark',
  toggleTheme: () => void
}
```

**Properties:**
- `theme`: Current theme value ('light' or 'dark')
- `toggleTheme`: Function to toggle between light and dark themes

**Example:**
```jsx
const { theme, toggleTheme } = useTheme();
```

## Implementation Details

### localStorage Persistence

The hook automatically:
1. Reads the initial theme from `localStorage.getItem('theme')`
2. Defaults to `'light'` if no stored preference exists
3. Saves theme changes to `localStorage.setItem('theme', newTheme)`

### DOM Class Updates

When the theme changes, the hook:
1. Removes both `'light'` and `'dark'` classes from `document.documentElement`
2. Adds the current theme class to `document.documentElement`
3. This enables Tailwind's `dark:` variant to work correctly

### Smooth Transitions

The `globals.css` file includes transition styles on the `body` element:

```css
body {
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

This provides smooth color transitions when toggling themes.

## Requirements Satisfied

This implementation satisfies the following requirements from the spec:

- **14.1**: Provides light and dark color schemes ✅
- **14.2**: Persists theme preference in localStorage ✅
- **14.3**: Provides theme toggle with smooth transition ✅
- **14.8**: Animates color transitions when theme changes ✅

## Examples

### Basic Theme Toggle Button

```jsx
import { useTheme } from './hooks/useTheme';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-brand-500 text-white"
    >
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
};
```

### Theme-Aware Component

```jsx
import { useTheme } from './hooks/useTheme';

export const Card = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div className={`
      p-6 rounded-lg
      ${theme === 'light' 
        ? 'bg-white text-gray-900' 
        : 'bg-gray-800 text-white'
      }
    `}>
      {children}
    </div>
  );
};
```

### Using Tailwind Dark Mode Classes

```jsx
import { useTheme } from './hooks/useTheme';

export const Header = () => {
  const { toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <h1>StudySync AI</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};
```

### Settings Page Integration

```jsx
import { useTheme } from './hooks/useTheme';

export const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-4">
      <h2>Appearance Settings</h2>
      
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium">Theme</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Current: {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
          </p>
        </div>
        
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-brand-500 text-white rounded-lg"
        >
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </div>
  );
};
```

## Testing

The hook includes comprehensive unit tests. Run tests with:

```bash
npm test useTheme.test.js
```

Test coverage includes:
- ✅ Default theme initialization
- ✅ localStorage persistence
- ✅ Theme toggling
- ✅ DOM class updates
- ✅ Multiple toggle cycles
- ✅ Error handling (using hook outside provider)

## Tailwind Configuration

Ensure your `tailwind.config.js` has dark mode enabled:

```javascript
export default {
  darkMode: 'class', // Enable class-based dark mode
  // ... rest of config
};
```

## CSS Variables

The `globals.css` file defines CSS custom properties for both themes:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... more light theme variables */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... more dark theme variables */
}
```

## Browser Support

- ✅ All modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ localStorage API required
- ✅ CSS custom properties required
- ✅ ES6+ JavaScript required

## Performance

- Minimal re-renders (only when theme changes)
- Efficient localStorage operations
- No external dependencies
- Small bundle size (~1KB)

## Troubleshooting

### Theme not persisting after refresh

**Issue**: Theme resets to light mode after page refresh.

**Solution**: Check that localStorage is enabled in the browser and not blocked by privacy settings.

### Dark mode classes not applying

**Issue**: Tailwind dark mode classes (e.g., `dark:bg-gray-900`) not working.

**Solution**: Ensure `darkMode: 'class'` is set in `tailwind.config.js`.

### Transitions not smooth

**Issue**: Theme changes are abrupt without transitions.

**Solution**: Ensure `globals.css` includes transition styles on elements that change color.

### Hook throws error

**Issue**: "useTheme must be used within ThemeProvider" error.

**Solution**: Wrap your app with `<ThemeProvider>` in `main.jsx`.

## Related Files

- `client/src/hooks/useTheme.js` - Hook implementation
- `client/src/hooks/useTheme.test.js` - Unit tests
- `client/src/hooks/useTheme.example.js` - Usage examples
- `client/src/styles/globals.css` - Theme CSS variables and transitions
- `client/tailwind.config.js` - Tailwind dark mode configuration

## Contributing

When modifying this hook:
1. Update tests in `useTheme.test.js`
2. Run `npm test` to verify all tests pass
3. Update this README if API changes
4. Update examples if usage patterns change

## License

Part of the StudySync AI project.
