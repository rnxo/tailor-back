import { describe, expect, it } from 'vitest'
import type { ArticleRow } from '@/types/db'
import { toArticle } from './mapper'

describe('toArticle', () => {
  it('全列を snake_case から camelCase に対応させる', () => {
    const row: ArticleRow = {
      id: 'a1',
      title: 'Hono 入門',
      url: 'https://example.com/hono',
      source: 'qiita',
      category: 'NONE',
      published_at: '2026-12-17T09:00:00Z',
      fetched_at: '2026-12-18T15:00:00Z',
    }

    expect(toArticle(row)).toEqual({
      id: 'a1',
      title: 'Hono 入門',
      url: 'https://example.com/hono',
      source: 'qiita',
      category: 'NONE',
      publishedAt: '2026-12-17T09:00:00Z',
      fetchedAt: '2026-12-18T15:00:00Z',
    })
  })
})
