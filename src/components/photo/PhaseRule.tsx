export type Step = { name: string; detail: string }

/** The month on a horizon rule: submit, vote, results. Amber marks the step that is running. */
export default function PhaseRule({ steps, current }: { steps: Step[]; current?: number }) {
  return (
    <ol className="grid grid-cols-3 border-t border-line">
      {steps.map((step, i) => (
        <li key={step.name} aria-current={i === current ? 'step' : undefined} className="relative pr-3 pt-4">
          {i === current && <span aria-hidden className="absolute inset-x-0 -top-px h-1 bg-accent" />}
          <p className={`break-words text-lg font-semibold md:text-xl ${i === current ? 'text-accent' : ''}`}>
            {step.name}
          </p>
          <p className="text-sm text-soft">{step.detail}</p>
        </li>
      ))}
    </ol>
  )
}
