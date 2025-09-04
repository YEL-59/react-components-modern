import { useApiQuery, useApiMutation, apiClient } from './useApiQuery'

// Types
export interface User {
    id: string
    name: string
    email: string
    avatar?: string
    createdAt: string
    updatedAt: string
}

export interface CreateUserData {
    name: string
    email: string
    password: string
}

export interface UpdateUserData {
    name?: string
    email?: string
    avatar?: string
}

// Query hooks
export function useUsers() {
    return useApiQuery<User[]>(['users'], '/api/users')
}

export function useUser(id: string) {
    return useApiQuery<User>(['users', id], `/api/users/${id}`, {
        enabled: !!id,
    })
}

// Mutation hooks
export function useCreateUser() {
    return useApiMutation<User, CreateUserData>(
        (data) => apiClient.post<User>('/api/users', data),
        {
            onSuccess: () => {
                // Additional success handling
                console.log('User created successfully')
            },
        }
    )
}

export function useUpdateUser() {
    return useApiMutation<User, { id: string; data: UpdateUserData }>(
        ({ id, data }) => apiClient.put<User>(`/api/users/${id}`, data),
        {
            onSuccess: () => {
                console.log('User updated successfully')
            },
        }
    )
}

export function useDeleteUser() {
    return useApiMutation<void, string>(
        (id) => apiClient.delete(`/api/users/${id}`),
        {
            onSuccess: () => {
                console.log('User deleted successfully')
            },
        }
    )
}
