import Link from 'next/link'
import Section from './Section'

export default function Photography() {
  return (
    <Section id="photography" title="Photography" subtitle="Photos and gear.">
      <p className="leading-relaxed text-soft">Content coming soon.</p>
      <Link href="/photo-challenge" className="group mt-10 block border-y border-line py-6">
        <h3 className="text-2xl font-semibold transition-colors group-hover:text-accent">Photo challenge</h3>
        <p className="mt-1 text-soft">A private monthly photo contest for friends.</p>
      </Link>
    </Section>
  )
}
