import { verifySession } from '@/app/lib/session'
import { redirect } from 'next/navigation'

export default async function MediaCatalogPage() {
  const session = await verifySession()
  if (!session.isAuth) redirect('/cats')
  return 'Media Catalog'
}
