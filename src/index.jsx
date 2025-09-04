// =============================================================================
// MAIN EXPORT HUB - Central point for all package exports
// =============================================================================

// Features - Domain-specific modules
export * from './features/auth';
export * from './features/dashboard';
export * from './features/profile';
export * from './features/settings';
export * from './features/notifications';

// Shared Components - Reusable UI components
export * from './components';

// Modern UI Components (Shadcn/ui)
export * from './components/ui/button';
export * from './components/ui/input';
export * from './components/ui/label';
export * from './components/ui/card';
export * from './components/ui/form';
export * from './components/ui/toast';
export * from './components/ui/badge';

// Hooks - Custom React hooks
export * from './hooks';
export * from './hooks/api';
export { useToast, toast } from './hooks/useToast';

// Providers - Application providers
export * from './providers';

// Contexts - React context providers and consumers
export * from './contexts';

// Schemas - Zod validation schemas
export * from './schemas';

// Utilities - Helper functions and utilities
export * from './utils';
export { cn } from './lib/utils';

// Types - TypeScript type definitions
export * from './types';

// Constants - Application-wide constants
export * from './constants';

// Styles - Shared styles and theme definitions
export * from './styles';

// =============================================================================
// MODERN STACK EXPORTS - Easy access to modern tools
// =============================================================================

// React Query
export { QueryClient, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// React Hook Form
export { useForm, useController, useFieldArray, Controller } from 'react-hook-form';

// Zod
export { z } from 'zod';
export { zodResolver } from '@hookform/resolvers/zod';

// =============================================================================
// SELECTIVE EXPORTS - For specific use cases
// =============================================================================

// Re-export specific items with aliases if needed
export {
    Button as UIButton,
    Input as UIInput,
    Card as UICard
} from './components/ui';

// Export version information
export const VERSION = '1.0.0';

// Export package metadata
export const PACKAGE_INFO = {
    name: '@your-org/react-components',
    version: VERSION,
    description: 'A professional, modular React component library with modern tooling'
};
