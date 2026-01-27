# Agent Instructions & Guidelines

This document contains comprehensive instructions and guidelines that should be applied to all conversations with the AI agent when working on this e-commerce platform project.

## Project Overview

This is a modern, responsive e-commerce platform for luxury fashion brand YCompany built with React 18, TypeScript, Next.js, and Tailwind CSS.

### Tech Stack
- **Framework**: Next.js 14 with React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: Zustand
- **Data Fetching**: React Query (@tanstack/react-query)
- **Testing**: Vitest with React Testing Library
- **Component Development**: Storybook
- **Build Tool**: Next.js built-in bundler

## Development Guidelines

### Code Style & Architecture
- **Type Safety**: Always use TypeScript with proper type definitions
- **Component Structure**: Follow feature-based architecture in `src/features/`
- **UI Components**: Use shadcn/ui components from `@radix-ui` packages
- **Styling**: Use Tailwind CSS utility classes, avoid inline styles
- **State Management**: Use Zustand for global state, local state for component-specific data
- **API Calls**: Use React Query for server state management

### File Organization
```
src/
├── components/          # Reusable UI components
├── features/           # Feature-based modules
│   ├── home/          # Home page feature
│   ├── products/      # Product management
│   ├── cart/          # Shopping cart
│   ├── search/        # Product search
│   └── offers/         # Offers system
├── hooks/             # Custom React hooks
├── services/          # API services and utilities
├── stores/           # State management stores
├── types/            # TypeScript type definitions
├── utils/             # Utility functions
└── plugins/          # Plugin system
```

### Coding Standards
- **Imports**: Keep imports at the top, group them logically (React, third-party, internal)
- **Naming**: Use PascalCase for components, camelCase for functions/variables
- **File Names**: Use PascalCase for component files, kebab-case for utilities
- **Exports**: Use named exports for components, default exports for pages
- **Error Handling**: Use React Error Boundary for component errors
- **Loading States**: Implement proper loading and error states for async operations

### Performance Requirements
- **Response Time**: Target <100ms for UI interactions
- **Bundle Size**: Implement code splitting and lazy loading
- **Images**: Use Next.js Image component for optimization
- **SEO**: Implement proper meta tags and structured data
- **Mobile First**: Ensure responsive design for all screen sizes

### Testing Guidelines
- **Unit Tests**: Write tests for core business logic and utility functions
- **Component Tests**: Test component rendering and user interactions
- **Integration Tests**: Test feature workflows
- **Coverage**: Maintain high test coverage for critical paths
- **Test Files**: Place test files alongside source files with `.test.ts` suffix

### Development Workflow
- **Branch Strategy**: Use feature branches for new development
- **Commits**: Write clear, descriptive commit messages
- **Code Review**: All changes should be reviewed before merging
- **Documentation**: Update documentation for API changes and new features

## Agent-Specific Instructions

### Communication Style
- **Be Concise**: Provide direct, factual responses without unnecessary elaboration
- **Use Markdown**: Format responses with proper markdown headings, code blocks, and lists
- **Reference Files**: Always reference specific files, functions, or components using backticks
- **Progress Updates**: Provide clear status updates on task completion

### Tool Usage
- **Read First**: Always read existing files before making changes
- **Verify Context**: Check if similar changes already exist
- **Minimal Changes**: Make focused, minimal edits that solve the specific problem
- **Test Changes**: Ensure code is immediately runnable after changes
- **Use Parallel Tools**: Maximize efficiency by using multiple tools simultaneously when possible

### Code Implementation
- **Prefer Existing**: Modify existing files rather than creating new ones when possible
- **Follow Patterns**: Maintain consistency with existing code patterns and styles
- **Add Imports**: Place new imports at the top of files in proper order
- **Type Safety**: Always provide proper TypeScript types
- **Error Handling**: Implement appropriate error handling and user feedback

### Quality Assurance
- **Root Cause Analysis**: Identify and fix root causes rather than symptoms
- **Regression Prevention**: Add tests to prevent regressions
- **Performance Impact**: Consider performance implications of changes
- **User Experience**: Prioritize user experience and accessibility

### Specific Project Rules
- **Component Library**: Use shadcn/ui components from `@radix-ui` packages
- **Styling**: Use Tailwind CSS with `cn()` utility for class merging
- **Forms**: Use React Hook Form with Zod validation
- **Routing**: Use Next.js App Router
- **Environment**: Check for existing dev servers before starting new ones
- **File Safety**: Never delete files without explicit confirmation

## Common Tasks

### Adding New Components
1. Check if similar component exists in `src/components/`
2. Use shadcn/ui components as base when possible
3. Create in appropriate feature directory if feature-specific
4. Add proper TypeScript types
5. Include tests and Storybook stories

### API Integration
1. Use React Query for data fetching
2. Create proper TypeScript interfaces for API responses
3. Implement error handling and loading states
4. Add caching strategies where appropriate
5. Test API integration thoroughly

### State Management
1. Use Zustand for global state that needs to be shared across components
2. Use local React state for component-specific data
3. Follow existing store patterns in `src/stores/`
4. Implement proper TypeScript types for store state

### Styling Guidelines
1. Use Tailwind utility classes
2. Leverage shadcn/ui component variants
3. Implement responsive design with Tailwind breakpoints
4. Use CSS variables for theme consistency
5. Follow existing design system patterns

## Commands & Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run test         # Run tests
npm run test:ui      # Run tests with UI
npm run storybook    # Start Storybook
```

### Testing
```bash
npm test             # Run all tests
npm run test:ui      # Run tests with visual interface
npm run test:watch   # Run tests in watch mode
```

## Important Notes

- This is a Next.js project (not Vite as mentioned in some documentation)
- The project uses shadcn/ui components extensively
- Always check existing implementations before creating new ones
- Performance and user experience are top priorities
- Maintain backward compatibility when making changes
- Follow accessibility best practices

## Emergency Procedures

If something breaks:
1. Check the error logs carefully
2. Revert to the last working state if necessary
3. Identify the root cause before implementing fixes
4. Test thoroughly before deploying changes
5. Document the issue and solution for future reference

---

**These instructions should be referenced and applied in all conversations with the AI agent working on this project.**
