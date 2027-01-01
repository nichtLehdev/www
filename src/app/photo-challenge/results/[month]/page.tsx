import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import Results from '@/components/photo/views/Results'
import { standings } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge results',
  robots: { index: false },
}

export default async function ResultsPage({ params }: { params: Promise<{ month: string }> }) {
  const member = await requireMember()
  const result = await standings((await params).month)
  if (!result) redirect('/photo-challenge')

  return <Results member={member} month={result.month.month} theme={result.month.theme} ranking={result.ranking} />
}
