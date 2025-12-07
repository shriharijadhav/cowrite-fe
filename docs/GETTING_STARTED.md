# Getting Started

This guide will help you set up and run the CoWrite-FE application locally.

## Prerequisites

- **Node.js**: Version 18.x or higher (recommended: 20.x)
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For cloning the repository

### Verify Installation

```bash
node --version  # Should be 18.x or higher
npm --version   # Should be 9.x or higher
git --version   # Any recent version
```

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cowrite-fe
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- Next.js 16.0.7
- React 19.2.0
- Redux Toolkit 2.11.0
- Material UI 7.3.6
- Tailwind CSS 4
- TypeScript 5

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# .env.local

# API Configuration (optional for now - using simulated API)
NEXT_PUBLIC_API_URL=http://localhost:3001/api

# Other environment variables can be added here
```

**Note**: Currently, the app uses simulated API calls. The `NEXT_PUBLIC_API_URL` is optional but should be set when connecting to a real backend.

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: http://[your-ip]:3000

### Build for Production

Create an optimized production build:

```bash
npm run build
```

### Start Production Server

After building, start the production server:

```bash
npm start
```

**Note**: You must run `npm run build` before `npm start`.

## Project Structure

```
cowrite-fe/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── store/            # Redux store
│   ├── lib/              # Utilities and services
│   └── types/            # TypeScript types
├── docs/                 # Documentation
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
└── tailwind.config.ts    # Tailwind CSS configuration
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## Development Workflow

### 1. Start Development Server

```bash
npm run dev
```

### 2. Make Changes

Edit files in `src/`. The development server will automatically reload.

### 3. View Changes

Open http://localhost:3000 in your browser to see changes.

### 4. Check for Errors

- Browser console for runtime errors
- Terminal for build/compilation errors
- ESLint for code quality issues

## Configuration Files

### TypeScript (`tsconfig.json`)

- Target: ES2017
- Module: ESNext
- JSX: React JSX
- Path aliases: `@/*` → `./src/*`

### Next.js (`next.config.ts`)

- Default Next.js configuration
- Can be extended for custom settings

### Tailwind CSS

- Configured via PostCSS
- Integrated with Next.js
- Custom theme can be added in `tailwind.config.ts`

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Module Not Found Errors

Clear cache and reinstall:

```bash
rm -rf node_modules .next
npm install
npm run dev
```

### TypeScript Errors

Ensure TypeScript is properly configured:

```bash
# Check TypeScript version
npx tsc --version

# Verify configuration
npx tsc --noEmit
```

### Build Errors

Clear build cache:

```bash
rm -rf .next
npm run build
```

## IDE Setup

### VS Code

Recommended extensions:
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: TypeScript support
- **Tailwind CSS IntelliSense**: Tailwind autocomplete

### Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.tsdk": "node_modules/typescript/lib"
}
```

## Testing the Application

### Manual Testing

1. **Landing Page**: Visit `/` - should show landing page
2. **Login**: Visit `/login` - should show login form
3. **Register**: Visit `/register` - should show registration form
4. **Theme Toggle**: Click theme button in navbar - should switch themes
5. **Authentication**: 
   - Register a new user
   - Should redirect to `/docs` after registration
   - Logout and login
   - Should redirect to `/docs` after login

### Test Credentials

Currently using simulated API:
- Any email/password combination works (except `error@example.com` for testing errors)
- `exists@example.com` will show "Email already exists" error

## Next Steps

1. **Read Documentation**: 
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - Project architecture
   - [PAGES.md](./PAGES.md) - Page documentation
   - [COMPONENTS.md](./COMPONENTS.md) - Component documentation
   - [REDUX.md](./REDUX.md) - Redux setup
   - [STYLING.md](./STYLING.md) - Styling guidelines

2. **Explore the Code**:
   - Start with `src/app/page.tsx` (landing page)
   - Check `src/components/ui/` for reusable components
   - Review `src/store/slices/authSlice.ts` for Redux patterns

3. **Make Changes**:
   - Follow existing patterns
   - Maintain type safety
   - Use existing components where possible

## Production Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Environment Variables for Production

Set in your deployment platform:
- `NEXT_PUBLIC_API_URL`: Your production API URL

## Support

For issues or questions:
1. Check the documentation in `docs/`
2. Review existing code patterns
3. Check browser console for errors
4. Verify all dependencies are installed

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Material UI Documentation](https://mui.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)

