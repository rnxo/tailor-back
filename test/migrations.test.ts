import { env } from 'cloudflare:workers'
import { describe, expect, it } from 'vitest'

// B-2 の確認: setupFiles でマイグレーションが当たっていること
describe('migrations', () => {
  it('0001_init の 6 テーブルが作られている', async () => {
    const { results } = await env.DB.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE '\\_%' ESCAPE '\\' AND name NOT LIKE 'sqlite%' AND name <> 'd1_migrations' ORDER BY name",
    ).all<{ name: string }>()

    expect(results.map((r) => r.name)).toEqual([
      'article_tags',
      'articles',
      'histories',
      'tags',
      'user_tags',
      'users',
    ])
  })
})
