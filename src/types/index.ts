import type { Enums, Tables } from './database.types'

export type IngredientCategory = Enums<'ingredient_category'>
export type Ingredient = Tables<'ingredients'>
export type Recipe = Tables<'recipes'>
export type RecipeIngredient = Tables<'recipe_ingredients'>
