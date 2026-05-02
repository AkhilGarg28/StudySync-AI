# Input Component

A comprehensive, accessible input component with validation states, icons, and full ARIA support.

## Features

- ✅ Label with required indicator
- ✅ Placeholder support
- ✅ Helper text
- ✅ Error messages with validation states
- ✅ Icon support (left and right)
- ✅ Validation states (error, success, default)
- ✅ Focus and disabled states with styling
- ✅ Full ARIA attributes for accessibility
- ✅ Dark mode support
- ✅ Multiple input types (text, email, password, number, tel, url)

## Usage

```jsx
import Input from './components/ui/Input';

function MyForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  return (
    <Input
      label="Email Address"
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      error={error}
      helperText="We'll never share your email"
      required
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'tel' \| 'url'` | `'text'` | Input type |
| `label` | `string` | - | Label text displayed above input |
| `placeholder` | `string` | - | Placeholder text |
| `value` | `string` | - | Input value (controlled) |
| `onChange` | `function` | - | Change handler function |
| `error` | `string` | - | Error message to display |
| `helperText` | `string` | - | Helper text displayed below input |
| `leftIcon` | `ReactNode` | - | Icon displayed on the left side |
| `rightIcon` | `ReactNode` | - | Icon displayed on the right side |
| `disabled` | `boolean` | `false` | Disable the input |
| `required` | `boolean` | `false` | Mark input as required (shows asterisk) |
| `className` | `string` | - | Additional CSS classes |
| `id` | `string` | auto-generated | Input element ID |

## Examples

### Basic Input

```jsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
/>
```

### Input with Helper Text

```jsx
<Input
  label="Password"
  type="password"
  helperText="Must be at least 8 characters"
/>
```

### Required Input

```jsx
<Input
  label="Username"
  required
  helperText="This field is required"
/>
```

### Input with Error

```jsx
<Input
  label="Email"
  type="email"
  value={email}
  onChange={handleChange}
  error="Please enter a valid email address"
/>
```

### Input with Icons

```jsx
// Left icon
<Input
  label="Email"
  leftIcon={<EmailIcon />}
/>

// Right icon
<Input
  label="Password"
  rightIcon={<CheckIcon />}
/>

// Both icons
<Input
  label="Search"
  leftIcon={<SearchIcon />}
  rightIcon={<ClearIcon />}
/>
```

### Disabled Input

```jsx
<Input
  label="Email"
  value="user@example.com"
  disabled
/>
```

## Validation States

The Input component automatically applies visual states based on props:

- **Default**: Gray border, standard styling
- **Success**: Green border when value is present and no error
- **Error**: Red border and error message when error prop is provided
- **Disabled**: Reduced opacity and disabled cursor

## Accessibility

The Input component follows WCAG guidelines and includes:

- Proper label association using `htmlFor` and `id`
- `aria-invalid` attribute for error states
- `aria-describedby` linking to helper text and error messages
- Required indicator with `aria-label`
- Focus indicators for keyboard navigation
- Screen reader support for all states

## Styling

The component uses Tailwind CSS classes and supports dark mode out of the box. You can customize styling by:

1. Passing additional classes via `className` prop
2. Modifying the component's internal styles
3. Using Tailwind's configuration to adjust colors and spacing

## Requirements Validated

This component validates the following requirements:

- **2.2**: Enhanced Input components with validation states, icons, and helper text
- **16.2**: ARIA labels and descriptions for screen readers
- **16.3**: Focus indicators with visible outlines
- **16.5**: Color contrast ratios meet WCAG AA standards
- **19.1**: Inline validation errors for form fields
- **19.4**: Field-level validation on blur and submit
- **19.5**: Field-level error messages with icons
