// D1 が返す行の型（migrations/0001_init.sql の列名のまま snake_case）

export interface ArticleRow {
  id: string
  title: string
  url: string
  source: string
  category: string
  published_at: string
  fetched_at: string
}

export interface TagRow {
  id: string
  name: string
}

export interface UserRow {
  id: string
  created_at: string
}

export interface HistoryRow {
  id: string
  user_id: string
  article_id: string
  opened_at: string
  view_seconds: number | null
  opened_external: 0 | 1
}
