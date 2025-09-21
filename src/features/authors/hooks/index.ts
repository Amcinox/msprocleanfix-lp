'use client'

import { useQuery } from '@tanstack/react-query'
import {
    getAuthors,
    getAuthorBySlug
} from '../actions'
import type {
    GetAuthorsClient
} from '../schemas'

// Query Keys
export const authorKeys = {
    all: ['authors'] as const,
    lists: () => [...authorKeys.all, 'list'] as const,
    list: (filters: GetAuthorsClient) => [...authorKeys.lists(), filters] as const,
    details: () => [...authorKeys.all, 'detail'] as const,
    detail: (slug: string) => [...authorKeys.details(), slug] as const,
}// Hooks
export function useAuthors(params: GetAuthorsClient) {
    return useQuery({
        queryKey: authorKeys.list(params),
        queryFn: () => getAuthors(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useAuthorBySlug(slug: string) {
    return useQuery({
        queryKey: authorKeys.detail(slug),
        queryFn: () => getAuthorBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}