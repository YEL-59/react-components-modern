import { useApiQuery, useApiMutation, apiClient } from './useApiQuery'

// Types
export interface Post {
    id: string
    title: string
    content: string
    authorId: string
    published: boolean
    createdAt: string
    updatedAt: string
}

export interface CreatePostData {
    title: string
    content: string
    published?: boolean
}

export interface UpdatePostData {
    title?: string
    content?: string
    published?: boolean
}

// Query hooks
export function usePosts() {
    return useApiQuery<Post[]>(['posts'], '/api/posts')
}

export function usePost(id: string) {
    return useApiQuery<Post>(['posts', id], `/api/posts/${id}`, {
        enabled: !!id,
    })
}

export function useUserPosts(userId: string) {
    return useApiQuery<Post[]>(
        ['posts', 'user', userId],
        `/api/users/${userId}/posts`,
        {
            enabled: !!userId,
        }
    )
}

// Mutation hooks
export function useCreatePost() {
    return useApiMutation<Post, CreatePostData>(
        (data) => apiClient.post<Post>('/api/posts', data),
        {
            onSuccess: () => {
                console.log('Post created successfully')
            },
        }
    )
}

export function useUpdatePost() {
    return useApiMutation<Post, { id: string; data: UpdatePostData }>(
        ({ id, data }) => apiClient.put<Post>(`/api/posts/${id}`, data),
        {
            onSuccess: () => {
                console.log('Post updated successfully')
            },
        }
    )
}

export function useDeletePost() {
    return useApiMutation<void, string>(
        (id) => apiClient.delete(`/api/posts/${id}`),
        {
            onSuccess: () => {
                console.log('Post deleted successfully')
            },
        }
    )
}
