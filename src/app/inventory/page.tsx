import { createSupabaseServer } from '@/lib/supabase/server'
import { listIngredients } from '@/lib/db/ingredients'
import { getToday } from '@/lib/today'
import InventoryClient from '@/components/inventory/InventoryClient'

export default async function InventoryPage() {
  const supabase = await createSupabaseServer()
  const [ingredients, today] = await Promise.all([listIngredients(supabase), getToday()])

  return <InventoryClient initialIngredients={ingredients} today={today} />
}
