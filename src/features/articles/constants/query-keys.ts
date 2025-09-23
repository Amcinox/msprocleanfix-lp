// Query Keys for articles
export const articleKeys = {
    all: ['articles'] as const,
    lists: () => [...articleKeys.all, 'list'] as const,
    list: (filters: unknown) => [...articleKeys.lists(), filters] as const,
    details: () => [...articleKeys.all, 'detail'] as const,
    detail: (slug: string) => [...articleKeys.details(), slug] as const,
    related: (articleId: string, categoryId: string | null, limit?: number) =>
        [...articleKeys.all, 'related', articleId, categoryId, limit] as const,
}