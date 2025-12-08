# CoWrite-FE Documentation

Welcome to the CoWrite-FE documentation. This directory contains comprehensive documentation for developers and interviewers.

## Documentation Index

### [ARCHITECTURE.md](./ARCHITECTURE.md)
Complete architecture overview including:
- Project structure and folder organization
- Technology stack
- Component hierarchy
- Data flow diagrams
- Authentication flow
- Color palette and typography

### [PAGES.md](./PAGES.md)
Detailed documentation of all pages:
- Route overview and table
- Page-by-page breakdown (including Trash page)
- Components used per page
- Authentication requirements
- Navigation flow
- Document editor with sharing and deletion

### [COMPONENTS.md](./COMPONENTS.md)
Component library documentation:
- UI components (Button, Input, Modal, SnackbarComponent)
- Layout components (Navbar, Sidebar, Footer)
- Landing components (HeroSection, FeaturesSection, etc.)
- Auth components (ProtectedRoute, PublicRoute)
- Document components (DocumentCard, ShareDocumentModal, DeleteDocumentDialog, etc.)
- Provider components (ReduxProvider, ThemeProvider)
- Props, usage examples, and styling
- Component best practices and file size guidelines

### [FEATURES.md](./FEATURES.md)
Feature modules documentation:
- Authentication feature (fully implemented with firstName/lastName)
- Documents feature (fully implemented with sharing, deletion, trash)
- Editor feature (fully implemented with auto-save and Snackbar)
- Collaboration feature (planned)
- Feature interaction diagrams

### [STYLING.md](./STYLING.md)
Styling system and guidelines:
- Color palette (light/dark mode)
- Typography system
- Material UI theme configuration
- Tailwind CSS usage
- Component styling patterns
- **Responsive design** (mobile-first approach)
- Breakpoints and responsive patterns

### [REDUX.md](./REDUX.md)
Redux Toolkit documentation:
- Store configuration
- Slices and selectors
- Typed hooks
- Usage patterns
- Best practices
- Testing examples

### [RTK_QUERY.md](./RTK_QUERY.md)
RTK Query API documentation:
- API architecture and folder structure
- Base API with token interceptor
- Authentication endpoints
- Document endpoints
- Caching and invalidation
- Best practices
- Migration guide
- Switching to real backend

### [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
Troubleshooting guide:
- Error handling fixes
- Login 401 error fixes
- Register validation fixes
- Duplicate document creation fixes
- Document 404 error handling
- Common issues and solutions

### [EDITOR.md](./EDITOR.md)
TipTap Rich Text Editor documentation:
- Editor architecture and components
- Auto-save implementation
- Data format and storage
- Styling and theming
- Best practices
- Troubleshooting guide
- Future enhancements

### [GETTING_STARTED.md](./GETTING_STARTED.md)
Setup and development guide:
- Prerequisites and installation
- Running the application
- Development workflow
- Troubleshooting
- IDE setup
- Deployment guide

## Quick Start

1. **New to the project?** Start with [GETTING_STARTED.md](./GETTING_STARTED.md)
2. **Understanding architecture?** Read [ARCHITECTURE.md](./ARCHITECTURE.md)
3. **Working on a page?** Check [PAGES.md](./PAGES.md)
4. **Adding a component?** See [COMPONENTS.md](./COMPONENTS.md)
5. **Styling questions?** Refer to [STYLING.md](./STYLING.md)
6. **Redux patterns?** Review [REDUX.md](./REDUX.md)
7. **API calls?** See [RTK_QUERY.md](./RTK_QUERY.md)
8. **Editor implementation?** See [EDITOR.md](./EDITOR.md)

## Project Overview

**CoWrite-FE** is a modern, collaborative writing platform built with:

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Material UI + Tailwind CSS
- **State**: Redux Toolkit
- **Language**: TypeScript
- **Styling**: MUI Theme + Tailwind CSS

## Key Features

**Implemented**:
- Authentication (login, register with firstName/lastName, logout)
- Theme system (light/dark mode)
- Protected routes (ProtectedRoute, PublicRoute)
- Responsive design (mobile-first)
- Type-safe Redux setup with RTK Query
- Modular landing page architecture
- Component-based code organization
- Collapsible sidebar with mobile drawer
- Document dashboard UI (grid/list views, search, stats)
- **TipTap Rich Text Editor** (Notion-like experience)
  - Rich text formatting (Bold, Italic, Headings, Lists)
  - Code blocks and blockquotes
  - Auto-save with debouncing
  - Keyboard shortcuts
  - World-class UX with visual heading selector
  - Save status via Snackbar (bottom-right)
- **Document Management** (Full CRUD)
  - Create, read, update documents
  - Document sharing with role-based permissions (owner/editor/viewer)
  - Optional expiry dates for shared documents
  - Document deletion (soft delete with trash)
  - Trash management (restore or permanent delete)
  - 7-day retention period for deleted documents
- **Permission System**
  - Role-based access control
  - Owner, Editor, Viewer roles
  - Permission checks for all operations
- **Snackbar Notifications**
  - Reusable SnackbarComponent
  - Success, error, info, warning types
  - Configurable positioning and auto-hide

**In Progress**:
- Real-time collaboration

**Planned**:
- Real-time collaboration with WebSockets
- Presence indicators
- Cursor tracking
- Document versioning

## Architecture Highlights

- **Feature-based structure** for scalability
- **Service layer** for API abstraction
- **Type-safe** Redux with typed hooks
- **Component-based** UI with reusable primitives
- **Theme system** with light/dark mode support
- **Modular components** following Single Responsibility Principle
- **Separation of concerns** (data separated from presentation)
- **Clean code practices** (components under 200-300 lines)
- **Responsive design** with mobile-first approach
- **Route protection** with ProtectedRoute and PublicRoute
- **Context-based state** for sidebar management

## Code Quality

- TypeScript for type safety
- ESLint for code quality
- Consistent naming conventions
- Separation of concerns
- Reusable components
- Error handling

## Contributing

When contributing:
1. Follow existing patterns
2. Maintain type safety
3. Use existing components
4. Follow styling guidelines
5. Update documentation if needed

## Questions?

- Review the relevant documentation file
- Check code examples in the docs
- Examine existing implementations
- Follow established patterns

---

**Last Updated**: 2024
**Version**: 0.1.0

