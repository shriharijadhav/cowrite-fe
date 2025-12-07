# Styling Documentation

This document describes the styling system, design tokens, and styling guidelines for CoWrite-FE.

## Styling Architecture

CoWrite-FE uses a hybrid styling approach:
- **Material UI (MUI)**: Primary component library with theme system
- **Tailwind CSS**: Utility-first CSS for layout and spacing
- **CSS Modules**: Component-specific styles (when needed)

## Color Palette

### Light Mode

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#1D4ED8` | Primary actions, links, buttons |
| Secondary | `#F3F4F6` | Secondary backgrounds, subtle elements |
| Accent | `#10B981` | Success states, positive actions |
| Error | `#EF4444` | Error states, destructive actions |
| Text Primary | `#111827` | Main text content |
| Text Secondary | `#6B7280` | Secondary text, labels |
| Background | `#FFFFFF` | Page backgrounds |
| Background Alt | `#F9FAFB` | Alternate backgrounds |

### Dark Mode

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#2563EB` | Primary actions, links, buttons |
| Secondary | `#1F2937` | Secondary backgrounds, cards |
| Accent | `#10B981` | Success states, positive actions |
| Error | `#EF4444` | Error states, destructive actions |
| Text Primary | `#F9FAFB` | Main text content |
| Text Secondary | `#9CA3AF` | Secondary text, labels |
| Background | `#111827` | Page backgrounds |
| Background Alt | `#1F2937` | Alternate backgrounds |

## Typography

### Font Family

```typescript
fontFamily: ['Inter', 'Roboto', 'system-ui', 'sans-serif'].join(',')
```

**Fallback Order**:
1. Inter (primary)
2. Roboto (secondary)
3. system-ui (system default)
4. sans-serif (generic fallback)

### Type Scale

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| H1 | 3rem (48px) | 700 | 1.2 | Page titles, hero headlines |
| H2 | 2.25rem (36px) | 700 | 1.3 | Section titles |
| H3 | 1.875rem (30px) | 600 | 1.4 | Subsection titles |
| Body 1 | 1rem (16px) | 400 | 1.5 | Body text, paragraphs |
| Body 2 | 0.875rem (14px) | 400 | 1.5 | Secondary text, captions |
| Small | 0.75rem (12px) | 400 | 1.5 | Labels, metadata |

### Typography Examples

```tsx
// Heading 1
<Typography variant="h1">
  Welcome to CoWrite
</Typography>

// Heading 2
<Typography variant="h2">
  Documents
</Typography>

// Body text
<Typography variant="body1">
  This is body text with normal weight.
</Typography>

// Secondary text
<Typography variant="body2" sx={{ color: 'text.secondary' }}>
  This is secondary text.
</Typography>
```

## Material UI Theme

### Theme Configuration

**File**: `src/components/providers/ThemeProvider.tsx`

The theme is configured with:
- Light/dark mode support
- Custom color palette
- Typography system
- Component overrides

### Theme Usage

```tsx
import { useTheme } from '@mui/material';

function MyComponent() {
  const theme = useTheme();
  
  return (
    <Box sx={{ 
      color: theme.palette.primary.main,
      backgroundColor: theme.palette.background.default 
    }}>
      Content
    </Box>
  );
}
```

### Component Overrides

**Button**:
- No text transform
- 8px border radius
- 500 font weight
- Padding: 10px 20px

**TextField**:
- 8px border radius on inputs
- Custom focus states

## Tailwind CSS

### Setup

Tailwind CSS 4 is configured via PostCSS and integrated with Next.js.

**Configuration**: `tailwind.config.ts` (if exists) or inline in `globals.css`

### Usage

Tailwind is used for:
- Layout utilities (flex, grid)
- Spacing (padding, margin)
- Responsive design
- Utility classes

**Example**:
```tsx
<div className="flex items-center justify-between p-4">
  <h1 className="text-2xl font-bold">Title</h1>
  <button className="px-4 py-2 bg-blue-500 text-white rounded">
    Click
  </button>
</div>
```

## Component Styling Patterns

### Button Variants

```tsx
// Primary button
<Button variant="primary" size="md">
  Primary Action
</Button>

// Secondary button
<Button variant="secondary" size="md">
  Secondary Action
</Button>

// Outline button
<Button variant="outline" size="md">
  Outline Button
</Button>

// Ghost button
<Button variant="ghost" size="md">
  Ghost Button
</Button>
```

### Form Styling

```tsx
<Paper
  elevation={0}
  sx={{
    p: 4,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
  }}
>
  <Input
    label="Email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</Paper>
```

### Modal Styling

```tsx
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  title="Modal Title"
  footer={
    <Button variant="primary" onClick={handleConfirm}>
      Confirm
    </Button>
  }
>
  <Typography>Modal content</Typography>
</Modal>
```

### Toolbar Styling

```tsx
<Paper
  elevation={0}
  sx={{
    borderBottom: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    p: 1,
  }}
>
  <Box sx={{ display: 'flex', gap: 1 }}>
    <IconButton size="small">
      <FormatBold />
    </IconButton>
  </Box>
</Paper>
```

## Spacing System

### MUI Spacing

MUI uses an 8px spacing unit system:

```tsx
// Padding
sx={{ p: 2 }}        // 16px (2 * 8px)
sx={{ px: 3 }}       // 24px horizontal
sx={{ py: 4 }}       // 32px vertical

// Margin
sx={{ m: 2 }}        // 16px
sx={{ mt: 3 }}      // 24px top
sx={{ mb: 4 }}      // 32px bottom
```

### Tailwind Spacing

Tailwind uses a similar 4px base unit:

```tsx
className="p-4"      // 16px padding
className="m-2"      // 8px margin
className="gap-3"   // 12px gap
```

## Responsive Design

### Breakpoints

| Breakpoint | Size | Usage |
|------------|------|-------|
| xs | 0px+ | Mobile |
| sm | 600px+ | Tablet |
| md | 900px+ | Desktop |
| lg | 1200px+ | Large desktop |
| xl | 1536px+ | Extra large |

### Responsive Examples

**MUI**:
```tsx
<Box sx={{
  width: { xs: '100%', md: '50%' },
  padding: { xs: 2, md: 4 }
}}>
  Content
</Box>
```

**Tailwind**:
```tsx
<div className="w-full md:w-1/2 p-4 md:p-8">
  Content
</div>
```

## Grid System

### MUI Grid

```tsx
<Grid container spacing={3}>
  <Grid item xs={12} md={6}>
    Column 1
  </Grid>
  <Grid item xs={12} md={6}>
    Column 2
  </Grid>
</Grid>
```

### Flexbox Layout

```tsx
<Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
  <Box sx={{ flex: 1, minWidth: '280px' }}>
    Item 1
  </Box>
  <Box sx={{ flex: 1, minWidth: '280px' }}>
    Item 2
  </Box>
</Box>
```

## Light/Dark Theme

### Theme Toggle

The theme can be toggled via the Navbar theme button:

```tsx
const { mode, toggleTheme } = useThemeMode();

<IconButton onClick={toggleTheme}>
  {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
</IconButton>
```

### Theme Persistence

Theme preference is saved in localStorage and restored on page load.

### Theme-Aware Styling

```tsx
<Box sx={{
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.primary,
  border: `1px solid ${theme.palette.divider}`
}}>
  Content
</Box>
```

## Responsive Design

### Mobile-First Approach

CoWrite-FE follows a mobile-first responsive design strategy:

**Breakpoints**:
- **Mobile**: `< 600px` (xs) - Single column, stacked layouts
- **Tablet**: `600px - 960px` (sm-md) - 2 columns, side-by-side controls
- **Desktop**: `960px - 1280px` (md-lg) - 3 columns, full layout
- **Large Desktop**: `1280px+` (xl) - 4 columns, maximum layout

### Responsive Patterns

**Sidebar**:
- Mobile: Drawer overlay (hidden by default, opens on hamburger click)
- Tablet/Desktop: Permanent sidebar (collapsible: 72px collapsed, 280px expanded)

**Grid Layouts**:
```tsx
// Documents grid
gridTemplateColumns: {
  xs: '1fr',              // 1 column on mobile
  sm: 'repeat(2, 1fr)',   // 2 columns on tablet
  md: 'repeat(2, 1fr)',   // 2 columns on medium
  lg: 'repeat(3, 1fr)',   // 3 columns on desktop
  xl: 'repeat(4, 1fr)',   // 4 columns on large desktop
}
```

**Typography**:
```tsx
// Fluid typography
fontSize: { 
  xs: '1.5rem',    // Mobile
  sm: '1.75rem',  // Tablet
  md: '2rem',     // Desktop
  lg: '2.25rem'   // Large desktop
}

// Or use clamp for fluid scaling
fontSize: 'clamp(1.5rem, 4vw, 2.5rem)'
```

**Spacing**:
```tsx
// Responsive padding
p: { xs: 1.5, sm: 2, md: 3, lg: 4 }

// Responsive margins
mb: { xs: 2, sm: 3, md: 4 }
```

**Flexbox Layouts**:
```tsx
// Stack on mobile, row on desktop
flexDirection: { xs: 'column', sm: 'row' }
gap: { xs: 1.5, sm: 2 }
```

### Responsive Components

**Navbar**:
- Mobile: Hamburger menu, compact buttons, hidden secondary actions
- Desktop: Full navigation, all buttons visible

**Forms**:
- Mobile: Full-width inputs, stacked buttons
- Desktop: Centered container, side-by-side buttons

**Cards**:
- Mobile: Full-width, single column
- Desktop: Grid layout with consistent widths

## Styling Best Practices

1. **Use MUI for Components**: Buttons, inputs, modals use MUI
2. **Use Tailwind for Layout**: Spacing, grids, responsive utilities
3. **Theme-Aware Colors**: Always use theme.palette for colors
4. **Consistent Spacing**: Use spacing system (8px units)
5. **Responsive First**: Design mobile-first, enhance for larger screens
6. **Accessibility**: Ensure sufficient color contrast
7. **Performance**: Avoid inline styles, use sx prop or className
8. **Fluid Typography**: Use responsive font sizes or clamp()
9. **Touch Targets**: Minimum 44px for interactive elements on mobile
10. **Overflow Handling**: Use horizontal scroll for toolbars on mobile

## Common Patterns

### Card Styling

```tsx
<Card sx={{
  p: 3,
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
  '&:hover': {
    boxShadow: 4,
    transform: 'translateY(-2px)',
  },
  transition: 'all 0.2s',
}}>
  <CardContent>Content</CardContent>
</Card>
```

### Container Styling

```tsx
<Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
  Content
</Container>
```

### Button Group

```tsx
<Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
  <Button variant="outline">Cancel</Button>
  <Button variant="primary">Confirm</Button>
</Box>
```

## CSS Custom Properties

Global CSS variables are defined in `globals.css`:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}
```

These can be used in CSS but are primarily for Tailwind theme configuration.

## Migration Notes

When adding new components:
1. Prefer MUI components for UI primitives
2. Use Tailwind for layout and spacing
3. Follow existing patterns
4. Ensure theme compatibility
5. Test in both light and dark modes

