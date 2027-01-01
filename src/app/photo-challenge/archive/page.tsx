import type { Metadata } from 'next'
import Archive from '@/components/photo/views/Archive'
import { archive } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge archive',
  robots: { index: false },
}

export default async function ArchivePage() {
  const member = await requireMember()
  return <Archive member={member} months={await archive()} />
}
