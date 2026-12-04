import { describe, it, expect } from 'vitest'
import { ingredientsMatch } from '@/lib/domain/matchIngredients'
import { matchIngredients } from '@/lib/domain/matchIngredients'
import type { Ingredient, RecipeIngredient } from '@/types'

describe('ingredientsMatch', () => {
  it('matches identical names', () => {
    expect(ingredientsMatch('egg', 'egg')).toBe(true)
  })

  it('ignores case', () => {
    expect(ingredientsMatch('Egg', 'egg')).toBe(true)
  })
})

describe('ingredientsMatch whole words (#6)', () => {
  it('does not match egg with eggplant (#6)', () => {
    expect(ingredientsMatch('egg', 'eggplant')).toBe(false)
  })

  it('does not match salt with unsalted butter (#6)', () => {
    expect(ingredientsMatch('salt', 'unsalted butter')).toBe(false)
  })
})

function fridgeItem(name: string, quantity: number, unit: string): Ingredient {
  return {
    user_id: 'user-1',
    id: 'f1',
    name,
    quantity,
    unit,
    category: 'meat',
    expiry_date: null,
    notes: null,
    created_at: '',
    updated_at: '',
  }
}

function needs(name: string, quantity: number, unit: string): RecipeIngredient {
  return { id: 'r1', recipe_id: 'rec1', name, quantity, unit }
}

describe('matchIngredients', () => {
  it('marks enough of the same unit as available', () => {
    const [m] = matchIngredients([needs('chicken', 2, 'lb')], [fridgeItem('chicken', 3, 'lb')])
    expect(m.status).toBe('available')
  })

  it.fails('treats 2 lb in the fridge as enough for 500 g (#8)', () => {
    const [m] = matchIngredients([needs('chicken', 500, 'g')], [fridgeItem('chicken', 2, 'lb')])
    expect(m.status).toBe('available')
  })
})
