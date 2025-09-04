import { z } from 'zod'

// User profile schema
export const userProfileSchema = z.object({
    name: z
        .string()
        .min(1, 'Name is required')
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters'),
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    bio: z
        .string()
        .max(500, 'Bio must be less than 500 characters')
        .optional(),
    phone: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number')
        .optional()
        .or(z.literal('')),
    website: z
        .string()
        .url('Please enter a valid URL')
        .optional()
        .or(z.literal('')),
    location: z
        .string()
        .max(100, 'Location must be less than 100 characters')
        .optional(),
    birthDate: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please enter a valid date (YYYY-MM-DD)')
        .optional()
        .or(z.literal('')),
})

export type UserProfileFormData = z.infer<typeof userProfileSchema>

// User settings schema
export const userSettingsSchema = z.object({
    theme: z.enum(['light', 'dark', 'system']),
    language: z.string().min(2, 'Please select a language'),
    timezone: z.string().min(1, 'Please select a timezone'),
    emailNotifications: z.boolean(),
    pushNotifications: z.boolean(),
    marketingEmails: z.boolean(),
    newsletter: z.boolean(),
    twoFactorAuth: z.boolean(),
})

export type UserSettingsFormData = z.infer<typeof userSettingsSchema>

// Avatar upload schema
export const avatarUploadSchema = z.object({
    file: z
        .instanceof(File)
        .refine((file) => file.size <= 5 * 1024 * 1024, 'File size must be less than 5MB')
        .refine(
            (file) => ['image/jpeg', 'image/png', 'image/webp'].includes(file.type),
            'Only JPEG, PNG, and WebP files are allowed'
        ),
})

export type AvatarUploadFormData = z.infer<typeof avatarUploadSchema>

// Contact form schema
export const contactFormSchema = z.object({
    name: z
        .string()
        .min(1, 'Name is required')
        .min(2, 'Name must be at least 2 characters')
        .max(50, 'Name must be less than 50 characters'),
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),
    subject: z
        .string()
        .min(1, 'Subject is required')
        .max(100, 'Subject must be less than 100 characters'),
    message: z
        .string()
        .min(1, 'Message is required')
        .min(10, 'Message must be at least 10 characters')
        .max(1000, 'Message must be less than 1000 characters'),
    priority: z.enum(['low', 'medium', 'high']).optional(),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
