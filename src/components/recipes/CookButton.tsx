'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createSupabaseBrowser } from '@/lib/supabase/browser'
import { IngredientMatch } from '@/lib/domain/matchIngredients'
import { updateIngredient } from '@/lib/db/ingredients'
import { errorMessage } from '@/lib/db/types'

interface Props {
  recipeId: string
  matches: IngredientMatch[]
  servings: number
}

export default function CookButton({ matches }: Props) {
  const supabase = createSupabaseBrowser()
  const [cooking, setCooking] = useState(false)
  const router = useRouter()

  async function handleCook() {
    if (!confirm(`Mark as cooked? This will deduct ingredients from your inventory.`)) return
    setCooking(true)

    const updates = matches
      .filter((m) => m.fridgeIngredient && m.status !== 'missing')
      .map((m) => ({
        id: m.fridgeIngredient!.id,
        quantity: Math.max(0, m.fridgeIngredient!.quantity - m.recipeIngredient.quantity),
      }))

    try {
      for (const update of updates) {
        await updateIngredient(supabase, update.id, { quantity: update.quantity })
      }
    } catch (e) {
      alert(errorMessage(e))
    } finally {
      setCooking(false)
      router.refresh()
    }
  }

  return (
    <button
      onClick={handleCook}
      disabled={cooking}
      className="shrink-0 bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
    >
      {cooking ? 'Updating...' : '🍳 I cooked this'}
    </button>
  )
}
