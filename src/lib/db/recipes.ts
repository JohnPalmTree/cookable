import type { TablesInsert, TablesUpdate } from '@/types/database.types'
import { DbError, type Db } from './types'

export async function listRecipes(db: Db, orderBy: 'newest' | 'title' = 'newest') {
  const query = db.from('recipes').select('*')
  const { data, error } =
    orderBy === 'title'
      ? await query.order('title')
      : await query.order('created_at', { ascending: false })
  if (error) throw new DbError('Load recipes', error)
  return data
}

export async function getRecipe(db: Db, id: string) {
  const { data, error } = await db.from('recipes').select('*').eq('id', id).maybeSingle()
  if (error) throw new DbError('Load recipe', error)
  return data
}

export async function createRecipe(db: Db, input: TablesInsert<'recipes'>) {
  const { data, error } = await db.from('recipes').insert(input).select().single()
  if (error) throw new DbError('Create recipe', error)
  return data
}

export async function updateRecipe(db: Db, id: string, changes: TablesUpdate<'recipes'>) {
  const { error } = await db.from('recipes').update(changes).eq('id', id)
  if (error) throw new DbError('Update recipe', error)
}

export async function deleteRecipe(db: Db, id: string) {
  const { error } = await db.from('recipes').delete().eq('id', id)
  if (error) throw new DbError('Delete recipe', error)
}

export async function listAllRecipeIngredients(db: Db) {
  const { data, error } = await db.from('recipe_ingredients').select('*')
  if (error) throw new DbError('Load recipe ingredients', error)
  return data
}

export async function getRecipeIngredients(db: Db, recipeId: string) {
  const { data, error } = await db
    .from('recipe_ingredients')
    .select('*')
    .eq('recipe_id', recipeId)
    .order('name')
  if (error) throw new DbError('Load recipe ingredients', error)
  return data
}

export async function replaceRecipeIngredients(
  db: Db,
  recipeId: string,
  rows: Omit<TablesInsert<'recipe_ingredients'>, 'recipe_id'>[],
) {
  const { error: delErr } = await db.from('recipe_ingredients').delete().eq('recipe_id', recipeId)
  if (delErr) throw new DbError('Clear recipe ingredients', delErr)
  if (rows.length === 0) return
  const { error } = await db
    .from('recipe_ingredients')
    .insert(rows.map((r) => ({ ...r, recipe_id: recipeId })))
  if (error) throw new DbError('Save recipe ingredients', error)
}
