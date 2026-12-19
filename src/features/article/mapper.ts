import type Article from '@/types/article'
import type { ArticleRow } from '@/types/db'

// D1 の行（snake_case）をアプリの型（camelCase）に変換する
export const toArticle = (row: ArticleRow): Article => ({
  id: row.id,
  title: row.title,
  url: row.url,
  source: row.source,
  category: row.category,
  publishedAt: row.published_at,
  fetchedAt: row.fetched_at,
})
