import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { UseQueryOptions, UseMutationOptions } from '@tanstack/react-query'

// Generic API fetch function
export const apiClient = {
    get: async <T>(url: string): Promise<T> => {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                // Add auth headers here
                ...(localStorage.getItem('authToken') && {
                    Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                }),
            },
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        return response.json()
    },

    post: async <T>(url: string, data?: unknown): Promise<T> => {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(localStorage.getItem('authToken') && {
                    Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                }),
            },
            body: data ? JSON.stringify(data) : undefined,
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        return response.json()
    },

    put: async <T>(url: string, data?: unknown): Promise<T> => {
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...(localStorage.getItem('authToken') && {
                    Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                }),
            },
            body: data ? JSON.stringify(data) : undefined,
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        return response.json()
    },

    delete: async <T>(url: string): Promise<T> => {
        const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                ...(localStorage.getItem('authToken') && {
                    Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                }),
            },
        })

        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        return response.json()
    },
}

// Generic query hook
export function useApiQuery<T>(
    key: string[],
    url: string,
    options?: Omit<UseQueryOptions<T>, 'queryKey' | 'queryFn'>
) {
    return useQuery({
        queryKey: key,
        queryFn: () => apiClient.get<T>(url),
        ...options,
    })
}

// Generic mutation hook
export function useApiMutation<TData, TVariables = unknown>(
    mutationFn: (variables: TVariables) => Promise<TData>,
    options?: UseMutationOptions<TData, Error, TVariables>
) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn,
        onSuccess: (data, variables, context) => {
            // Invalidate and refetch queries after successful mutation
            queryClient.invalidateQueries()
            options?.onSuccess?.(data, variables, context)
        },
        ...options,
    })
}
