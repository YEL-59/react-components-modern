import { z } from 'zod'

// Post creation schema
export const createPostSchema = z.object({
    title: z
        .string()
        .min(1, 'Title is required')
        .min(3, 'Title must be at least 3 characters')
        .max(100, 'Title must be less than 100 characters'),
    content: z
        .string()
        .min(1, 'Content is required')
        .min(10, 'Content must be at least 10 characters')
        .max(10000, 'Content must be less than 10,000 characters'),
    excerpt: z
        .string()
        .max(300, 'Excerpt must be less than 300 characters')
        .optional(),
    tags: z
        .array(z.string())
        .max(10, 'Maximum 10 tags allowed')
        .optional(),
    category: z
        .string()
        .min(1, 'Category is required'),
    published: z.boolean().default(false),
    featuredImage: z
        .string()
        .url('Please enter a valid URL')
        .optional()
        .or(z.literal('')),
    publishDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'Please enter a valid datetime')
        .optional()
        .or(z.literal('')),
})

export type CreatePostFormData = z.infer<typeof createPostSchema>

// Post update schema (all fields optional except id)
export const updatePostSchema = createPostSchema.partial().extend({
    id: z.string().min(1, 'Post ID is required'),
})

export type UpdatePostFormData = z.infer<typeof updatePostSchema>

// Comment schema
export const commentSchema = z.object({
    content: z
        .string()
        .min(1, 'Comment is required')
        .min(3, 'Comment must be at least 3 characters')
        .max(1000, 'Comment must be less than 1000 characters'),
    postId: z.string().min(1, 'Post ID is required'),
    parentId: z.string().optional(), // For nested comments
})

export type CommentFormData = z.infer<typeof commentSchema>

// Post filter schema
export const postFilterSchema = z.object({
    search: z.string().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().optional(),
    author: z.string().optional(),
    dateFrom: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please enter a valid date (YYYY-MM-DD)')
        .optional()
        .or(z.literal('')),
    dateTo: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please enter a valid date (YYYY-MM-DD)')
        .optional()
        .or(z.literal('')),
    sortBy: z.enum(['createdAt', 'updatedAt', 'title', 'views']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
    page: z.number().min(1).optional(),
    limit: z.number().min(1).max(100).optional(),
})

export type PostFilterFormData = z.infer<typeof postFilterSchema>
