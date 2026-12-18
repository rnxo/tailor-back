-- Migration number: 0001 	 初期テーブル作成（docs/db-schema.html）
-- ID は TEXT の UUID（アプリ側で生成）、日時は TEXT の ISO 8601（例: 2026-12-17T09:00:00Z）
-- 外部キーはすべて ON DELETE CASCADE

CREATE TABLE users (
  id         TEXT PRIMARY KEY,
  created_at TEXT NOT NULL
);

CREATE TABLE articles (
  id           TEXT PRIMARY KEY,
  title        TEXT NOT NULL,
  url          TEXT NOT NULL UNIQUE,
  source       TEXT NOT NULL,
  category     TEXT NOT NULL DEFAULT 'NONE',
  published_at TEXT NOT NULL,
  fetched_at   TEXT NOT NULL
);

CREATE TABLE tags (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE CHECK (name = lower(name)) -- タグ名は小文字のみ
);

CREATE TABLE article_tags (
  article_id TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  tag_id     TEXT NOT NULL REFERENCES tags(id)     ON DELETE CASCADE,
  PRIMARY KEY (article_id, tag_id)
);

CREATE TABLE user_tags (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  tag_id  TEXT NOT NULL REFERENCES tags(id)  ON DELETE CASCADE,
  PRIMARY KEY (user_id, tag_id)
);

CREATE TABLE histories (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
  article_id      TEXT NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  opened_at       TEXT NOT NULL,
  view_seconds    INTEGER,
  opened_external INTEGER NOT NULL CHECK (opened_external IN (0, 1))
);
