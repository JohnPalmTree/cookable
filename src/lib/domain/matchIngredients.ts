import { Ingredient, RecipeIngredient } from '@/types'

export type MatchStatus = 'available' | 'low' | 'missing'

export interface IngredientMatch {
  recipeIngredient: RecipeIngredient
  fridgeIngredient: Ingredient | null
  status: MatchStatus
}

function singular(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y'
  if (word.length > 4 && /(oes|ches|shes|xes)$/.test(word)) return word.slice(0, -2)
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1)
  return word
}

export function nameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(singular)
}

export function ingredientsMatch(recipeName: string, fridgeName: string): boolean {
  const need = nameTokens(recipeName)
  const have = new Set(nameTokens(fridgeName))
  return need.length > 0 && need.every((word) => have.has(word))
}

export function matchIngredients(
  recipeIngredients: RecipeIngredient[],
  fridgeIngredients: Ingredient[],
): IngredientMatch[] {
  return recipeIngredients.map((ri) => {
    const match = fridgeIngredients.find((fi) => ingredientsMatch(ri.name, fi.name))

    if (!match) {
      return { recipeIngredient: ri, fridgeIngredient: null, status: 'missing' }
    }

    // "low" means you have some but less than the recipe needs
    const status: MatchStatus = match.quantity >= ri.quantity ? 'available' : 'low'
    return { recipeIngredient: ri, fridgeIngredient: match, status }
  })
}

export function sameIngredient(a: string, b: string): boolean {
  return ingredientsMatch(a, b) && ingredientsMatch(b, a)
}

export function recipeAvailability(matches: IngredientMatch[]): 'full' | 'partial' | 'none' {
  if (matches.length === 0) return 'full'
  const missing = matches.filter((m) => m.status === 'missing').length
  const low = matches.filter((m) => m.status === 'low').length

  if (missing === 0 && low === 0) return 'full'
  if (missing === matches.length) return 'none'
  return 'partial'
}
