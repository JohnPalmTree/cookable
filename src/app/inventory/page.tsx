import { createSupabaseServer } from '@/lib/supabase/server'
import { listIngredients } from '@/lib/db/ingredients'
import InventoryClient from '@/components/inventory/InventoryClient'

export default async function InventoryPage() {
  const supabase = await createSupabaseServer()
  const ingredients = await listIngredients(supabase)

  return <InventoryClient initialIngredients={ingredients} />
}
