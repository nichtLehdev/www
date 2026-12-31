import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'

export default function SubpageLayout({
  title,
  subtitle,
  wide = false,
  children,
}: {
  title: string
  subtitle?: string
  /** Lets the content use the full page width, for photo-led pages. */
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col bg-ground text-ink">
      <SiteHeader />
      <main className="flex-1 px-5 pb-24 pt-14 md:px-14 md:pt-20">
        <header className="mb-12 md:mb-16">
          <h1 className="break-words text-5xl font-medium leading-[0.95] tracking-[-0.03em] md:text-8xl">
            {title}
          </h1>
          {subtitle && <p className="mt-4 text-xl text-soft md:text-2xl">{subtitle}</p>}
        </header>
        <div className={wide ? '' : 'max-w-2xl'}>{children}</div>
      </main>
      <Footer />
    </div>
  )
}
