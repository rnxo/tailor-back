// ID はアプリ側で生成する UUID、日時は ISO 8601 文字列（docs/db-schema.html）

export const newId = (): string => crypto.randomUUID()

export const nowIso = (): string => new Date().toISOString()
