import { z } from 'zod'

// Common validation schemas
export const emailSchema = z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')

export const passwordSchema = z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain at least one lowercase letter, one uppercase letter, and one number'
    )

export const phoneSchema = z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')

export const urlSchema = z
    .string()
    .url('Please enter a valid URL')

export const dateSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please enter a valid date (YYYY-MM-DD)')

export const datetimeSchema = z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Please enter a valid datetime')

// File validation schemas
export const imageFileSchema = z
    .instanceof(File)
    .refine((file) => file.size <= 10 * 1024 * 1024, 'File size must be less than 10MB')
    .refine(
        (file) => ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type),
        'Only JPEG, PNG, WebP, and GIF files are allowed'
    )

export const documentFileSchema = z
    .instanceof(File)
    .refine((file) => file.size <= 50 * 1024 * 1024, 'File size must be less than 50MB')
    .refine(
        (file) => [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'text/plain',
        ].includes(file.type),
        'Only PDF, DOC, DOCX, and TXT files are allowed'
    )

// Pagination schema
export const paginationSchema = z.object({
    page: z.number().min(1).default(1),
    limit: z.number().min(1).max(100).default(10),
    sortBy: z.string().optional(),
    sortOrder: z.enum(['asc', 'desc']).default('desc'),
})

export type PaginationData = z.infer<typeof paginationSchema>

// Search schema
export const searchSchema = z.object({
    query: z.string().min(1, 'Search query is required'),
    filters: z.record(z.any()).optional(),
    ...paginationSchema.shape,
})

export type SearchData = z.infer<typeof searchSchema>

// ID validation
export const idSchema = z.string().min(1, 'ID is required')

// Slug validation
export const slugSchema = z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must contain only lowercase letters, numbers, and hyphens')

// Color validation
export const colorSchema = z
    .string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please enter a valid hex color code')

// Currency validation
export const currencySchema = z
    .number()
    .min(0, 'Amount must be positive')
    .multipleOf(0.01, 'Amount must have at most 2 decimal places')

// Coordinate validation
export const coordinateSchema = z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
})

export type CoordinateData = z.infer<typeof coordinateSchema>
