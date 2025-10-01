'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { ArticleListItem } from '../schemas'

export async function getRelatedArticles(
    articleId: string,
    categoryId: string | null,
    limit: number = 3
): Promise<ArticleListItem[]> {
    try {
        const service = getUsePromptlyService()

        if (!articleId) {
            throw new Error('Article ID is required')
        }

        const result = await service.articles.getRelatedArticles(articleId, limit)

        if (!result.success) {
            throw new Error(result.error || 'Failed to fetch related articles')
        }

        // Service returns proper format - just add parsed tags
        return result.data.map((article: any) => ({
            ...article,
            parsedTags: article.tags ? JSON.parse(article.tags) : [],
        })) as ArticleListItem[]

    } catch (error) {
        throw error
    }
}