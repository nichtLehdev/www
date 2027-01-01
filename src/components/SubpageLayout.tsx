import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'

export default function SubpageLayout({
  title,
  subtitle,
  wide = false,
  compact = false,
  children,
}: {
  title: string
  subtitle?: string
  /** Lets the content use the full page width, for photo-led pages. */
  wide?: boolean
  /** A smaller title, for tool pages whose content should start high up. */
  compact?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh flex-col bg-ground text-ink">
      <SiteHeader />
      <main className={`flex-1 px-5 pb-24 md:px-14 ${compact ? 'pt-8 md:pt-10' : 'pt-14 md:pt-20'}`}>
        <header className={compact ? 'mb-5' : 'mb-12 md:mb-16'}>
          <h1
            className={`break-words font-medium leading-[0.95] tracking-[-0.03em] ${compact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-8xl'}`}
          >
            {title}
          </h1>
          {subtitle && <p className={`text-soft ${compact ? 'mt-2 text-lg' : 'mt-4 text-xl md:text-2xl'}`}>{subtitle}</p>}
        </header>
        <div className={wide ? '' : 'max-w-2xl'}>{children}</div>
      </main>
      <Footer />
    </div>
  )
}
