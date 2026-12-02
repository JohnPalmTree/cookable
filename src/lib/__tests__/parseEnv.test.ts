import { describe, expect, it } from 'vitest'
import { parseEnv } from '../parseEnv'

const good = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://abc.supabase.co',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: 'test-key',
}

describe('parseEnv', () => {
  it('returns valid values', () => {
    expect(parseEnv(good)).toEqual(good)
  })
  it('names a missing variable', () => {
    expect(() => parseEnv({ ...good, NEXT_PUBLIC_SUPABASE_ANON_KEY: undefined })).toThrow(
      /NEXT_PUBLIC_SUPABASE_ANON_KEY/,
    )
  })
  it('rejects a URL that is not a URL', () => {
    expect(() => parseEnv({ ...good, NEXT_PUBLIC_SUPABASE_URL: 'abc' })).toThrow(
      /NEXT_PUBLIC_SUPABASE_URL/,
    )
  })
})
