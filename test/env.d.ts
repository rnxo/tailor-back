import type { D1Migration } from 'cloudflare:test'

// テストだけで使うバインディング（vitest.config.ts の miniflare.bindings で渡す）
declare global {
  namespace Cloudflare {
    interface Env {
      TEST_MIGRATIONS: D1Migration[]
    }
  }
}
