import { createSupabaseServer } from '@/lib/supabase/server'
import { listIngredients } from '@/lib/db/ingredients'
import { listAllRecipeIngredients, listRecipes } from '@/lib/db/recipes'
import RecipesClient from '@/components/recipes/RecipeClient'

export default async function RecipesPage() {
  const supabase = await createSupabaseServer()
  const [recipes, allRecipeIngredients, inventory] = await Promise.all([
    listRecipes(supabase),
    listAllRecipeIngredients(supabase),
    listIngredients(supabase),
  ])

  return (
    <RecipesClient
      initialRecipes={recipes}
      allRecipeIngredients={allRecipeIngredients}
      inventory={inventory}
    />
  )
}
