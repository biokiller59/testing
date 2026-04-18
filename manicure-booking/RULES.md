# Project Rules and Guidelines

## Code Style

### General
- Use functional components with hooks
- Prefer arrow functions
- Use destructuring for props and state
- Keep components small and focused (max 200 lines)

### Naming Conventions
- Components: PascalCase (e.g., `BookingForm.jsx`)
- Files: PascalCase for components, camelCase for utilities
- Variables/Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- CSS classes: kebab-case or Tailwind utilities

### File Organization
- One component per file
- Group related components in folders
- Keep utils separate from components
- Co-locate styles with components when needed

## Component Structure

```jsx
// 1. Imports
import { useState } from 'react';

// 2. Component definition
export const ComponentName = ({ prop1, prop2 }) => {
  // 3. Hooks
  const [state, setState] = useState();
  
  // 4. Event handlers
  const handleClick = () => {};
  
  // 5. Render
  return <div>...</div>;
};
```

## State Management

- Use Context API for global state (bookings, services)
- Use local state for UI-only state
- Keep state as close to usage as possible

## Styling

- Use Tailwind CSS utilities first
- Custom CSS only when necessary
- Mobile-first responsive design
- Consistent spacing scale (4, 8, 16, 24, 32px)

## Performance

- Lazy load routes if app grows
- Memoize expensive calculations
- Optimize images (WebP format, proper sizing)
- Avoid unnecessary re-renders

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Sufficient color contrast
- Focus indicators

## Git Workflow

- Feature branches from main
- Descriptive commit messages
- Small, focused commits
- Test before committing

## Testing Considerations

- Test user flows manually
- Verify responsive design on multiple devices
- Check form validation
- Test booking flow end-to-end
