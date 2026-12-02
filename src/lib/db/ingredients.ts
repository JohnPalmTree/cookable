import type { TablesInsert, TablesUpdate } from '@/types/database.types'
import { DbError, type Db } from './types'

export async function listIngredients(db: Db) {
  const { data, error } = await db.from('ingredients').select('*').order('name')
  if (error) throw new DbError('Load ingredients', error)
  return data
}

export async function addIngredient(db: Db, input: TablesInsert<'ingredients'>) {
  const { data, error } = await db.from('ingredients').insert(input).select().single()
  if (error) throw new DbError('Add ingredient', error)
  return data
}

export async function updateIngredient(db: Db, id: string, changes: TablesUpdate<'ingredients'>) {
  const { data, error } = await db
    .from('ingredients')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new DbError('Update ingredient', error)
  return data
}

export async function deleteIngredient(db: Db, id: string) {
  const { error } = await db.from('ingredients').delete().eq('id', id)
  if (error) throw new DbError('Delete ingredient', error)
}
