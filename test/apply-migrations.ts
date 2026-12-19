import { applyD1Migrations } from 'cloudflare:test'
import { env } from 'cloudflare:workers'

// setupFiles はテストファイルごとに実行される。
// 適用済みのマイグレーションは d1_migrations テーブルで記録され、二重には当たらない
await applyD1Migrations(env.DB, env.TEST_MIGRATIONS)
