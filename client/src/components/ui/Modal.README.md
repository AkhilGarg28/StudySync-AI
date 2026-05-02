# Modal Component

Enhanced modal dialog component with animations, focus trapping, and full accessibility support.

## Features

- **Backdrop Blur Effect**: Semi-transparent backdrop with blur for visual depth
- **Size Variants**: Five size options (sm, md, lg, xl, full)
- **Focus Trapping**: Keeps keyboard focus within modal when open
- **Escape Key Handler**: Close modal with Escape key (configurable)
- **Click Outside to Close**: Close modal by clicking backdrop (configurable)
- **Body Scroll Lock**: Prevents background scrolling when modal is open
- **Framer Motion Animations**: Smooth entrance/exit animations with spring physics
- **Full Accessibility**: ARIA attributes, keyboard navigation, focus management

## Usage

```jsx
import Modal from './components/ui/Modal';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="My Modal"
        size="md"
      >
        <p>Modal content goes here</p>
      </Modal>
    </>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | `false` | Controls modal visibility |
| `onClose` | `function` | - | Callback when modal should close |
| `title` | `string` | - | Modal title (displayed in header) |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Modal size variant |
| `closeOnOverlayClick` | `boolean` | `true` | Allow closing by clicking backdrop |
| `closeOnEsc` | `boolean` | `true` | Allow closing with Escape key |
| `showCloseButton` | `boolean` | `true` | Show close button in header |
| `children` | `ReactNode` | - | Modal content |
| `className` | `string` | - | Additional CSS classes for content |

## Size Variants

- **sm**: `max-w-md` - Small modal for simple confirmations
- **md**: `max-w-lg` - Default size for most use cases
- **lg**: `max-w-2xl` - Large modal for forms or detailed content
- **xl**: `max-w-4xl` - Extra large for complex interfaces
- **full**: `max-w-[95vw]` - Nearly full screen modal

## Examples

### Basic Modal

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Welcome"
>
  <p>This is a basic modal with default settings.</p>
</Modal>
```

### Large Modal with Form

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Edit Profile"
  size="lg"
>
  <form>
    <Input label="Name" />
    <Input label="Email" type="email" />
    <Button type="submit">Save Changes</Button>
  </form>
</Modal>
```

### Confirmation Modal (No Close on Overlay)

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  size="sm"
  closeOnOverlayClick={false}
>
  <p>Are you sure you want to delete this item?</p>
  <div className="flex gap-2 mt-4">
    <Button variant="danger" onClick={handleDelete}>Delete</Button>
    <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
  </div>
</Modal>
```

### Full Screen Modal

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Image Gallery"
  size="full"
>
  <div className="grid grid-cols-3 gap-4">
    {images.map(img => <img key={img.id} src={img.url} />)}
  </div>
</Modal>
```

### Modal Without Title

```jsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  showCloseButton={true}
>
  <div className="text-center">
    <h3 className="text-2xl font-bold mb-4">Custom Header</h3>
    <p>Modal content with custom styling</p>
  </div>
</Modal>
```

## Accessibility Features

- **role="dialog"**: Identifies the modal as a dialog
- **aria-modal="true"**: Indicates modal behavior
- **aria-labelledby**: Links title to modal for screen readers
- **Focus Trapping**: Tab cycles through focusable elements within modal
- **Focus Restoration**: Returns focus to trigger element on close
- **Keyboard Navigation**: Escape key to close, Tab/Shift+Tab to navigate
- **Body Scroll Lock**: Prevents background scrolling

## Animation Details

The modal uses Framer Motion for smooth animations:

- **Backdrop**: Fades in/out with opacity transition
- **Content**: Scales from 0.95 to 1.0 with fade effect
- **Spring Physics**: Natural, fluid motion (stiffness: 300, damping: 25)

## Best Practices

1. **Always provide a title** for better accessibility (or use aria-label)
2. **Use appropriate size** based on content complexity
3. **Provide clear close actions** (close button, cancel button, or both)
4. **Keep content focused** - modals should have a single purpose
5. **Avoid nested modals** - they create confusing user experiences
6. **Test keyboard navigation** - ensure all actions are keyboard accessible

## Requirements Validation

- **Validates: Requirements 2.4** - Modal component with animations and focus trapping
- **Validates: Requirements 12.5** - Modal animations with scale and fade
- **Validates: Requirements 16.2** - ARIA labels and descriptions for screen readers
- **Validates: Requirements 16.3** - Focus indicators with visible outlines
- **Validates: Requirements 16.8** - Focus trapping in modals and dialogs
