import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database.types'

export type Db = SupabaseClient<Database>

export class DbError extends Error {
  constructor(action: string, cause: { message: string }) {
    super(`${action} failed: ${cause.message}`, { cause })
    this.name = 'DbError'
  }
}

export function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : 'Something went wrong'
}
