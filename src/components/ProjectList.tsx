import type { Project } from '@/app/software/projects'

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="space-y-10">
      {projects.map((project) => (
        <li key={project.id} className="relative">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            {project.title}
          </h2>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {project.period && (
              <span className="text-base tabular-nums text-soft">
                {project.period}
              </span>
            )}
            {project.tag && (
              <span className="text-sm text-soft">{project.tag}</span>
            )}
          </div>
          <p className="mt-3 text-soft leading-relaxed">
            {project.description}
          </p>
          <p className="mt-3 text-base">
            <span className="text-soft">Built with </span>
            {project.tech.join(', ')}
          </p>
          {(project.href || project.repo) && (
            <div className="mt-4 flex flex-wrap gap-4">
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-soft underline decoration-line underline-offset-2 hover:text-ink hover:decoration-line transition-colors"
                >
                  Live site
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-soft underline decoration-line underline-offset-2 hover:text-ink hover:decoration-line transition-colors"
                >
                  Repository
                </a>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
