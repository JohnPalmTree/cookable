import { createSupabaseServer } from '@/lib/supabase/server'
import { listIngredients } from '@/lib/db/ingredients'
import { listAllRecipeIngredients, listRecipes } from '@/lib/db/recipes'
import ShoppingClient from '@/components/shopping/ShoppingClient'

export default async function ShoppingPage() {
  const supabase = await createSupabaseServer()
  const [recipes, allRecipeIngredients, inventory] = await Promise.all([
    listRecipes(supabase, 'title'),
    listAllRecipeIngredients(supabase),
    listIngredients(supabase),
  ])

  return (
    <ShoppingClient
      recipes={recipes}
      allRecipeIngredients={allRecipeIngredients}
      inventory={inventory}
    />
  )
}
