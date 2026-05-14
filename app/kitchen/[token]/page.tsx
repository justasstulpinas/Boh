import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

interface Props {
  params: Promise<{ token: string }>
}

export default async function KitchenPage({ params }: Props) {
  const { token } = await params
  const supabase = await createClient()

  const { data: kitchen } = await supabase
    .from('kitchens')
    .select('id, name')
    .eq('qr_token', token)
    .single<{ id: string; name: string }>()

  if (!kitchen) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background border-b px-4 py-4">
        <h1 className="text-lg font-bold">{kitchen.name}</h1>
        <p className="text-sm text-muted-foreground">What do you need to order?</p>
      </header>

      <div className="p-4">
        {/* KitchenRequestForm will go here */}
        <p className="text-sm text-muted-foreground">Loading products...</p>
      </div>
    </div>
  )
}
