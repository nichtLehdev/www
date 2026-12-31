export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-14 border-b border-line px-5 py-20 last:border-b-0 md:px-14 md:py-28">
      <header className="mb-12 md:mb-16">
        <h2 className="text-5xl font-medium leading-[0.95] tracking-[-0.03em] md:text-8xl">{title}</h2>
        <p className="mt-4 text-xl text-soft md:text-2xl">{subtitle}</p>
      </header>
      {children}
    </section>
  )
}
