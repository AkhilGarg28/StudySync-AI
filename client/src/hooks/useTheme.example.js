/**
 * useTheme Hook - Usage Examples
 * 
 * This file demonstrates how to use the useTheme hook for theme management
 * in the StudySync AI application.
 */

import React from 'react';
import { ThemeProvider, useTheme } from './useTheme';

// Example 1: Basic Theme Toggle Button
export const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
};

// Example 2: Theme-Aware Component
export const ThemedCard = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div
      className={`
        p-6 rounded-lg shadow-md transition-colors
        ${theme === 'light' 
          ? 'bg-white text-gray-900' 
          : 'bg-gray-800 text-white'
        }
      `}
    >
      {children}
    </div>
  );
};

// Example 3: Theme Toggle with Icon
export const ThemeToggleIcon = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ) : (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )}
    </button>
  );
};

// Example 4: App Setup with ThemeProvider
export const AppWithTheme = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
        <header className="p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">StudySync AI</h1>
          <ThemeToggleIcon />
        </header>
        
        <main className="container mx-auto p-4">
          <ThemedCard>
            <h2 className="text-xl font-semibold mb-2">Welcome!</h2>
            <p>This card adapts to the current theme.</p>
          </ThemedCard>
        </main>
      </div>
    </ThemeProvider>
  );
};

// Example 5: Settings Page with Theme Selector
export const ThemeSettings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Appearance</h3>
      
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div>
          <p className="font-medium">Theme</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Current theme: {theme === 'light' ? 'Light' : 'Dark'}
          </p>
        </div>
        
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
        >
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </div>
  );
};

// Example 6: Conditional Rendering Based on Theme
export const ThemeAwareImage = ({ lightSrc, darkSrc, alt }) => {
  const { theme } = useTheme();

  return (
    <img
      src={theme === 'light' ? lightSrc : darkSrc}
      alt={alt}
      className="w-full h-auto transition-opacity duration-300"
    />
  );
};

// Example 7: Using Theme in Custom Hook
export const useThemeAwareColor = () => {
  const { theme } = useTheme();

  return {
    primary: theme === 'light' ? '#8b5cf6' : '#a78bfa',
    background: theme === 'light' ? '#ffffff' : '#1f2937',
    text: theme === 'light' ? '#111827' : '#f9fafb',
  };
};

// Example 8: Theme Toggle with Smooth Transition
export const SmoothThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const handleToggle = () => {
    // Add transition class before toggling
    document.documentElement.classList.add('theme-transitioning');
    
    toggleTheme();
    
    // Remove transition class after animation
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 300);
  };

  return (
    <button
      onClick={handleToggle}
      className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
      style={{
        backgroundColor: theme === 'light' ? '#e5e7eb' : '#4b5563',
      }}
      aria-label="Toggle theme"
    >
      <span
        className={`inline-block w-4 h-4 transform transition-transform bg-white rounded-full ${
          theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

/**
 * Integration Instructions:
 * 
 * 1. Wrap your app with ThemeProvider in main.jsx:
 *    ```jsx
 *    import { ThemeProvider } from './hooks/useTheme';
 *    
 *    ReactDOM.createRoot(document.getElementById('root')).render(
 *      <React.StrictMode>
 *        <ThemeProvider>
 *          <App />
 *        </ThemeProvider>
 *      </React.StrictMode>
 *    );
 *    ```
 * 
 * 2. Use the hook in any component:
 *    ```jsx
 *    import { useTheme } from './hooks/useTheme';
 *    
 *    function MyComponent() {
 *      const { theme, toggleTheme } = useTheme();
 *      // Use theme and toggleTheme as needed
 *    }
 *    ```
 * 
 * 3. Add CSS transitions in globals.css:
 *    ```css
 *    .theme-transitioning,
 *    .theme-transitioning *,
 *    .theme-transitioning *::before,
 *    .theme-transitioning *::after {
 *      transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease !important;
 *    }
 *    ```
 * 
 * 4. Ensure Tailwind is configured with darkMode: 'class' in tailwind.config.js
 */
