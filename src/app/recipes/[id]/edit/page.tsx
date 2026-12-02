import { createSupabaseServer } from '@/lib/supabase/server'
import { getRecipe, getRecipeIngredients } from '@/lib/db/recipes'
import RecipeForm from '@/components/recipes/RecipeForm'
import { notFound } from 'next/navigation'

export default async function EditRecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createSupabaseServer()
  const [recipe, ingredients] = await Promise.all([
    getRecipe(supabase, id),
    getRecipeIngredients(supabase, id),
  ])

  if (!recipe) notFound()

  return <RecipeForm recipe={recipe} existingIngredients={ingredients} />
}
