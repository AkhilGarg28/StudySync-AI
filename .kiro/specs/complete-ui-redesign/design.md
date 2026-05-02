# Design Document: Complete UI Redesign

## Overview

This design document outlines the technical architecture and implementation strategy for a comprehensive UI/UX redesign of the StudySync AI platform. The redesign transforms the application into a professional, accessible, and performant study platform through systematic improvements to the design system, component library, animations, accessibility, and code quality.

### Design Goals

1. **Visual Excellence**: Create a modern, cohesive visual language with professional polish
2. **Developer Experience**: Establish reusable patterns and components for efficient development
3. **User Experience**: Deliver smooth, intuitive interactions with clear feedback
4. **Accessibility**: Ensure WCAG AA compliance for inclusive access
5. **Performance**: Optimize for fast load times and smooth interactions
6. **Maintainability**: Implement clean, well-documented code with consistent patterns

### Scope

The redesign encompasses:
- Complete design system foundation with TailwindCSS
- Enhanced component library with 12+ reusable components
- Visual upgrades to all 12 feature pages
- Framer Motion animation system
- Comprehensive accessibility implementation
- Dark mode support
- Responsive design for mobile, tablet, and desktop
- Code quality improvements and performance optimization

## Architecture

### System Architecture

```mermaid
graph TD
    A[Design System Layer] --> B[Component Library]
    B --> C[Feature Components]
    C --> D[Pages]
    A --> E[Theme System]
    E --> D
    F[Animation System] --> C
    F --> D
    G[Accessibility Layer] --> B
    G --> C
    H[State Management] --> C
    H --> D
```

### Layer Responsibilities

**Design System Layer**
- Defines design tokens (colors, typography, spacing, shadows, borders)
- Configured in TailwindCSS for consistent application
- Provides theme switching capability (light/dark)
- Establishes responsive breakpoints

**Component Library**
- Provides 12+ reusable UI primitives
- Implements consistent styling and behavior
- Handles accessibility concerns (ARIA, keyboard navigation)
- Supports variants, sizes, and states

**Animation System**
- Manages all motion and transitions using Framer Motion
- Provides reusable animation variants
- Respects user motion preferences
- Ensures performant animations

**Accessibility Layer**
- Implements ARIA patterns across components
- Manages focus states and keyboard navigation
- Provides screen reader support
- Ensures WCAG AA compliance

**Theme System**
- Manages light/dark mode switching
- Persists user preferences
- Provides smooth theme transitions
- Adjusts colors, shadows, and contrast

### Technology Stack

**Core Framework**
- React 18.2+ with hooks and functional components
- React Router 6.21+ for routing
- Vite 5+ for build tooling

**Styling & Design**
- TailwindCSS 3.4+ for utility-first styling
- Custom design tokens in Tailwind config
- CSS custom properties for theme switching

**Animation**
- Framer Motion 11+ for declarative animations
- Spring physics for natural motion
- Gesture support for interactions

**Icons**
- Lucide React for comprehensive icon library
- SVG-based for scalability
- Consistent 24px default size

**Code Quality**
- ESLint for linting
- Prettier for formatting
- PropTypes for runtime type checking

**Performance**
- React.lazy for code splitting
- React.memo for component memoization
- useMemo/useCallback for optimization
- Virtual scrolling for long lists

## Components and Interfaces

### Design System Configuration

**File**: `client/tailwind.config.js`

```javascript
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary brand colors
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        // Semantic colors
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        info: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Cal Sans', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'sm': '0.25rem',
        'DEFAULT': '0.5rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
        'inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
        'glow': '0 0 20px rgb(139 92 246 / 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'spin-slow': 'spin 3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};
```

### Component Library Architecture

**Directory Structure**:
```
src/
├── components/
│   ├── ui/                    # Primitive components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Badge.jsx
│   │   ├── Avatar.jsx
│   │   ├── Tooltip.jsx
│   │   ├── Dropdown.jsx
│   │   ├── Progress.jsx
│   │   ├── Alert.jsx
│   │   ├── Skeleton.jsx
│   │   └── EmptyState.jsx
│   ├── dashboard/             # Dashboard-specific components
│   ├── ai/                    # AI assistant components
│   ├── hub/                   # Knowledge hub components
│   ├── rooms/                 # Study rooms components
│   ├── quiz/                  # Quiz components
│   ├── leaderboard/           # Leaderboard components
│   └── layout/                # Layout components
├── hooks/                     # Custom React hooks
│   ├── useTheme.js
│   ├── useAnimation.js
│   ├── useMediaQuery.js
│   └── useReducedMotion.js
├── utils/                     # Utility functions
│   ├── animations.js          # Framer Motion variants
│   ├── cn.js                  # Class name utility
│   └── accessibility.js       # A11y helpers
└── styles/
    └── globals.css            # Global styles and CSS variables
```

### Core Component Specifications

#### Button Component

**File**: `src/components/ui/Button.jsx`

**Props Interface**:
```javascript
{
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger',
  size: 'sm' | 'md' | 'lg',
  loading: boolean,
  disabled: boolean,
  leftIcon: ReactNode,
  rightIcon: ReactNode,
  fullWidth: boolean,
  children: ReactNode,
  onClick: function,
  type: 'button' | 'submit' | 'reset',
  className: string,
}
```

**Variants**:
- `primary`: Solid brand color background, white text
- `secondary`: Solid gray background, dark text
- `outline`: Transparent background, brand border, brand text
- `ghost`: Transparent background, brand text, hover background
- `danger`: Solid red background, white text

**Sizes**:
- `sm`: h-8, px-3, text-sm
- `md`: h-10, px-4, text-base (default)
- `lg`: h-12, px-6, text-lg

**States**:
- Default: Base styling
- Hover: Darker background, scale(1.02)
- Active: Even darker, scale(0.98)
- Focus: Ring outline for keyboard navigation
- Disabled: Reduced opacity, cursor-not-allowed
- Loading: Spinner icon, disabled interaction

**Accessibility**:
- Proper ARIA attributes (aria-disabled, aria-busy)
- Keyboard navigation support
- Focus visible indicators
- Screen reader announcements for loading state

#### Input Component

**File**: `src/components/ui/Input.jsx`

**Props Interface**:
```javascript
{
  type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url',
  label: string,
  placeholder: string,
  value: string,
  onChange: function,
  error: string,
  helperText: string,
  leftIcon: ReactNode,
  rightIcon: ReactNode,
  disabled: boolean,
  required: boolean,
  className: string,
}
```

**States**:
- Default: Gray border, white background
- Focus: Brand border, ring outline
- Error: Red border, red text for error message
- Disabled: Gray background, cursor-not-allowed
- Success: Green border (optional)

**Features**:
- Floating label animation
- Icon support (left/right)
- Error message display
- Helper text display
- Character counter (optional)
- Password visibility toggle

**Accessibility**:
- Associated label with htmlFor
- aria-invalid for error state
- aria-describedby for helper text
- Required indicator

#### Card Component

**File**: `src/components/ui/Card.jsx`

**Props Interface**:
```javascript
{
  variant: 'default' | 'bordered' | 'elevated' | 'glass',
  padding: 'none' | 'sm' | 'md' | 'lg',
  hoverable: boolean,
  clickable: boolean,
  children: ReactNode,
  className: string,
}
```

**Sub-components**:
- `Card.Header`: Title and optional actions
- `Card.Body`: Main content area
- `Card.Footer`: Actions or metadata

**Variants**:
- `default`: White background, subtle border
- `bordered`: Prominent border, no shadow
- `elevated`: Shadow for depth
- `glass`: Backdrop blur, semi-transparent

**Hover Effects** (when hoverable):
- Lift animation (translateY(-2px))
- Shadow increase
- Border color change

#### Modal Component

**File**: `src/components/ui/Modal.jsx`

**Props Interface**:
```javascript
{
  isOpen: boolean,
  onClose: function,
  title: string,
  size: 'sm' | 'md' | 'lg' | 'xl' | 'full',
  closeOnOverlayClick: boolean,
  closeOnEsc: boolean,
  showCloseButton: boolean,
  children: ReactNode,
}
```

**Features**:
- Backdrop blur effect
- Focus trapping within modal
- Escape key to close
- Click outside to close
- Scroll lock on body
- Entrance/exit animations
- Accessible close button

**Animations**:
- Backdrop: Fade in/out
- Content: Scale + fade in/out
- Spring physics for natural feel

**Accessibility**:
- role="dialog"
- aria-modal="true"
- aria-labelledby for title
- Focus management (trap and restore)
- Escape key handler

#### Badge Component

**File**: `src/components/ui/Badge.jsx`

**Props Interface**:
```javascript
{
  variant: 'default' | 'success' | 'warning' | 'error' | 'info' | 'brand',
  size: 'sm' | 'md' | 'lg',
  dot: boolean,
  removable: boolean,
  onRemove: function,
  children: ReactNode,
}
```

**Variants** (color-coded):
- `default`: Gray
- `success`: Green
- `warning`: Yellow
- `error`: Red
- `info`: Blue
- `brand`: Purple

**Sizes**:
- `sm`: text-xs, px-2, py-0.5
- `md`: text-sm, px-2.5, py-0.5
- `lg`: text-base, px-3, py-1

#### Avatar Component

**File**: `src/components/ui/Avatar.jsx`

**Props Interface**:
```javascript
{
  src: string,
  alt: string,
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl',
  status: 'online' | 'offline' | 'away' | 'busy',
  fallback: string,
  shape: 'circle' | 'square',
}
```

**Sizes**:
- `xs`: 24px
- `sm`: 32px
- `md`: 40px (default)
- `lg`: 48px
- `xl`: 64px
- `2xl`: 96px

**Features**:
- Image loading with fallback
- Initials generation from name
- Status indicator dot
- Hover effects (optional)

#### Tooltip Component

**File**: `src/components/ui/Tooltip.jsx`

**Props Interface**:
```javascript
{
  content: string | ReactNode,
  placement: 'top' | 'bottom' | 'left' | 'right',
  delay: number,
  children: ReactNode,
}
```

**Features**:
- Smart positioning (auto-adjust if off-screen)
- Entrance/exit animations
- Configurable delay
- Arrow pointer
- Dark background with white text

**Accessibility**:
- role="tooltip"
- aria-describedby connection
- Keyboard trigger support

#### Progress Component

**File**: `src/components/ui/Progress.jsx`

**Variants**:

**Linear Progress**:
```javascript
{
  value: number (0-100),
  max: number,
  size: 'sm' | 'md' | 'lg',
  variant: 'default' | 'success' | 'warning' | 'error',
  showLabel: boolean,
  animated: boolean,
}
```

**Circular Progress**:
```javascript
{
  value: number (0-100),
  size: number (diameter in px),
  strokeWidth: number,
  variant: 'default' | 'success' | 'warning' | 'error',
  showLabel: boolean,
}
```

**Features**:
- Smooth animation on value change
- Color variants for different states
- Optional percentage label
- Indeterminate state for unknown progress

#### Alert Component

**File**: `src/components/ui/Alert.jsx`

**Props Interface**:
```javascript
{
  variant: 'info' | 'success' | 'warning' | 'error',
  title: string,
  description: string,
  dismissible: boolean,
  onDismiss: function,
  icon: ReactNode,
  action: ReactNode,
}
```

**Variants** (color-coded with icons):
- `info`: Blue, info icon
- `success`: Green, check icon
- `warning`: Yellow, warning icon
- `error`: Red, error icon

**Features**:
- Icon display
- Title and description
- Dismissible with close button
- Optional action button
- Entrance animation

#### Skeleton Component

**File**: `src/components/ui/Skeleton.jsx`

**Props Interface**:
```javascript
{
  variant: 'text' | 'circular' | 'rectangular',
  width: string | number,
  height: string | number,
  count: number,
  className: string,
}
```

**Features**:
- Shimmer animation effect
- Multiple shape variants
- Configurable dimensions
- Repeat count for lists

#### EmptyState Component

**File**: `src/components/ui/EmptyState.jsx`

**Props Interface**:
```javascript
{
  icon: ReactNode,
  title: string,
  description: string,
  action: ReactNode,
  illustration: ReactNode,
}
```

**Features**:
- Large icon or illustration
- Descriptive text
- Optional call-to-action button
- Centered layout

### Animation System

**File**: `src/utils/animations.js`

**Framer Motion Variants**:

```javascript
// Page transitions
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

export const pageTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

// Stagger children
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Modal animations
export const modalBackdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const modalContentVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
    },
  },
};

// Hover animations
export const hoverScale = {
  scale: 1.02,
  transition: { type: 'spring', stiffness: 400 },
};

export const hoverLift = {
  y: -4,
  transition: { type: 'spring', stiffness: 400 },
};

// Tap animations
export const tapScale = {
  scale: 0.98,
};

// Scroll animations
export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};
```

**Custom Hook**: `src/hooks/useReducedMotion.js`

```javascript
import { useEffect, useState } from 'react';

export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};
```

### Theme System

**File**: `src/hooks/useTheme.js`

```javascript
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('theme');
    return stored || 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

**Dark Mode CSS Variables**: `src/styles/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 8%;
    --card-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

## Data Models

### Component State Models

**Button State**:
```javascript
{
  isLoading: boolean,
  isDisabled: boolean,
  isFocused: boolean,
  isHovered: boolean,
  isPressed: boolean,
}
```

**Input State**:
```javascript
{
  value: string,
  error: string | null,
  isFocused: boolean,
  isDirty: boolean,
  isTouched: boolean,
  isValid: boolean,
}
```

**Modal State**:
```javascript
{
  isOpen: boolean,
  isAnimating: boolean,
  focusedElement: HTMLElement | null,
}
```

**Theme State**:
```javascript
{
  theme: 'light' | 'dark',
  systemPreference: 'light' | 'dark',
  userPreference: 'light' | 'dark' | 'system',
}
```

### Animation State Models

**Page Transition State**:
```javascript
{
  isTransitioning: boolean,
  direction: 'forward' | 'backward',
  previousPath: string,
  currentPath: string,
}
```

**Scroll Animation State**:
```javascript
{
  hasEntered: boolean,
  progress: number (0-1),
  isInView: boolean,
}
```

## Data Models

### Design Token Structure

**Color Tokens**:
```javascript
{
  brand: {
    50: string,   // Lightest
    100: string,
    200: string,
    300: string,
    400: string,
    500: string,  // Base
    600: string,
    700: string,
    800: string,
    900: string,
    950: string,  // Darkest
  },
  semantic: {
    success: { 50, 500, 600, 700 },
    warning: { 50, 500, 600, 700 },
    error: { 50, 500, 600, 700 },
    info: { 50, 500, 600, 700 },
  },
}
```

**Typography Tokens**:
```javascript
{
  fontFamily: {
    sans: string[],
    display: string[],
  },
  fontSize: {
    xs: [size, { lineHeight }],
    sm: [size, { lineHeight }],
    base: [size, { lineHeight }],
    lg: [size, { lineHeight }],
    xl: [size, { lineHeight }],
    '2xl': [size, { lineHeight }],
    '3xl': [size, { lineHeight }],
    '4xl': [size, { lineHeight }],
    '5xl': [size, { lineHeight }],
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
}
```

**Spacing Tokens**:
```javascript
{
  spacing: {
    0: '0px',
    1: '0.25rem',  // 4px
    2: '0.5rem',   // 8px
    3: '0.75rem',  // 12px
    4: '1rem',     // 16px
    5: '1.25rem',  // 20px
    6: '1.5rem',   // 24px
    8: '2rem',     // 32px
    10: '2.5rem',  // 40px
    12: '3rem',    // 48px
    16: '4rem',    // 64px
  },
}
```

### Feature-Specific Data Models

**Dashboard Stats Card**:
```javascript
{
  id: string,
  title: string,
  value: number | string,
  icon: ReactNode,
  trend: {
    value: number,
    direction: 'up' | 'down' | 'neutral',
  },
  color: string,
}
```

**Study Chart Data**:
```javascript
{
  labels: string[],
  datasets: [{
    label: string,
    data: number[],
    backgroundColor: string,
    borderColor: string,
    tension: number,
  }],
}
```

**AI Message**:
```javascript
{
  id: string,
  role: 'user' | 'assistant',
  content: string,
  timestamp: Date,
  isStreaming: boolean,
  codeBlocks: [{
    language: string,
    code: string,
  }],
}
```

**Note Card**:
```javascript
{
  id: string,
  title: string,
  preview: string,
  tags: string[],
  createdAt: Date,
  updatedAt: Date,
  attachments: [{
    name: string,
    type: string,
    size: number,
    url: string,
  }],
}
```

**Room Data**:
```javascript
{
  id: string,
  name: string,
  description: string,
  participants: [{
    id: string,
    name: string,
    avatar: string,
    status: 'active' | 'idle' | 'away',
  }],
  currentPhase: 'work' | 'break',
  timeRemaining: number,
  settings: {
    workDuration: number,
    breakDuration: number,
    autoStart: boolean,
  },
}
```

**Quiz Question**:
```javascript
{
  id: string,
  question: string,
  options: [{
    id: string,
    text: string,
    isCorrect: boolean,
  }],
  explanation: string,
  difficulty: 'easy' | 'medium' | 'hard',
  topic: string,
}
```

**Leaderboard Entry**:
```javascript
{
  rank: number,
  previousRank: number,
  user: {
    id: string,
    name: string,
    avatar: string,
  },
  stats: {
    points: number,
    streak: number,
    quizzesTaken: number,
    studyHours: number,
  },
  badges: [{
    id: string,
    name: string,
    icon: string,
    unlockedAt: Date,
  }],
}
```

