'use client'

import { useQuery } from '@tanstack/react-query'
import {
    getArticles,
    getArticleBySlug,
    getRelatedArticles
} from '../actions'
import type {
    GetArticlesClient
} from '../schemas'

// Query Keys
export const articleKeys = {
    all: ['articles'] as const,
    lists: () => [...articleKeys.all, 'list'] as const,
    list: (filters: GetArticlesClient) => [...articleKeys.lists(), filters] as const,
    details: () => [...articleKeys.all, 'detail'] as const,
    detail: (slug: string) => [...articleKeys.details(), slug] as const,
    related: (articleId: string, categoryId: string | null, limit?: number) =>
        [...articleKeys.all, 'related', articleId, categoryId, limit] as const,
}// Hooks
export function useArticles(params: GetArticlesClient) {
    return useQuery({
        queryKey: articleKeys.list(params),
        queryFn: () => getArticles(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useArticleBySlug(slug: string) {
    return useQuery({
        queryKey: articleKeys.detail(slug),
        queryFn: () => getArticleBySlug(slug),
        enabled: !!slug,
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

export function useRelatedArticles(
    articleId: string,
    categoryId: string | null,
    limit: number = 3
) {
    return useQuery({
        queryKey: articleKeys.related(articleId, categoryId, limit),
        queryFn: () => getRelatedArticles(articleId, categoryId, limit),
        enabled: !!articleId,
        staleTime: 1000 * 60 * 10, // 10 minutes
    })
}