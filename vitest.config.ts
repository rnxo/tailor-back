import { fileURLToPath } from 'node:url'
import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vitest/config'

// このファイルからの相対パスを絶対パスにする
const fromRoot = (p: string) => fileURLToPath(new URL(p, import.meta.url).href)

// 公式: https://developers.cloudflare.com/workers/testing/vitest-integration/configuration/
export default defineConfig({
  resolve: {
    alias: { '@': fromRoot('./src') },
  },
  plugins: [
    cloudflareTest(async () => {
      // Node.js 側で migrations/*.sql を読み、テスト専用バインディングとして渡す
      const migrations = await readD1Migrations(fromRoot('./migrations'))

      return {
        wrangler: { configPath: './wrangler.jsonc' },
        miniflare: {
          bindings: { TEST_MIGRATIONS: migrations },
        },
      }
    }),
  ],
  test: {
    // 各テストファイルの実行前に、ローカル D1 へマイグレーションを当てる
    setupFiles: ['./test/apply-migrations.ts'],
  },
})
