import { describe, expect, it } from 'vitest'
import { generateShoppingList } from '@/lib/domain/generateShoppingList'
import type { Ingredient, RecipeIngredient } from '@/types'

function need(name: string, quantity: number, recipe_id = 'r1'): RecipeIngredient {
  return { id: `${recipe_id}-${name}`, recipe_id, name, quantity, unit: '' }
}

function have(name: string, quantity: number): Ingredient {
  return {
    id: name,
    name,
    quantity,
    unit: '',
    category: 'other',
    expiry_date: null,
    notes: null,
    created_at: '',
    updated_at: '',
    user_id: 'user-1',
  }
}

const names = { r1: 'Omelette', r2: 'Fried rice' }

describe('generateShoppingList', () => {
  it('needs nothing when you have enough', () => {
    const list = generateShoppingList(['r1'], [need('eggs', 2)], [have('eggs', 6)], names)
    expect(list[0].toBuy).toBe(0)
  })

  it('lists the full amount of something you do not have', () => {
    const list = generateShoppingList(['r1'], [need('scallions', 3)], [], names)
    expect(list[0]).toMatchObject({ name: 'scallions', toBuy: 3 })
  })

  it('does not count eggplant as eggs (#6)', () => {
    const list = generateShoppingList(['r1'], [need('eggs', 2)], [have('eggplant', 1)], names)
    expect(list[0].toBuy).toBe(2)
  })

  it('merges the same ingredient from two recipes', () => {
    const list = generateShoppingList(
      ['r1', 'r2'],
      [need('egg', 2, 'r1'), need('eggs', 3, 'r2')],
      [],
      names,
    )
    expect(list).toHaveLength(1)
    expect(list[0]).toMatchObject({ needed: 5, recipeNames: ['Omelette', 'Fried rice'] })
  })

  it('keeps chicken and chicken broth as separate rows', () => {
    const list = generateShoppingList(
      ['r1', 'r2'],
      [need('chicken', 1, 'r1'), need('chicken broth', 2, 'r2')],
      [],
      names,
    )
    expect(list).toHaveLength(2)
  })
})
