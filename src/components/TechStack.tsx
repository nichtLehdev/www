import type { TechCategory } from '@/app/software/techStack'

export default function TechStack({ categories }: { categories: TechCategory[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {categories.map((cat) => (
        <div key={cat.id} className="py-4">
          <h4 className="text-sm font-semibold text-soft">
            {cat.label}
          </h4>
          <p className="mt-1 text-lg">{cat.items.join(', ')}</p>
        </div>
      ))}
    </div>
  )
}
