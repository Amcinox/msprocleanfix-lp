'use server'

import { getUsePromptlyService } from '@/lib/use-promptly-service'
import { ArticleWithRelations } from '@/services/types'

export async function getArticleBySlug(rawSlug: unknown): Promise<ArticleWithRelations | null> {
    const service = getUsePromptlyService()
    return await service.articles.getArticleBySlug(rawSlug)
}