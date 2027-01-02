import CareerTimeline from '@/components/CareerTimeline'
import ProjectList from '@/components/ProjectList'
import TechStack from '@/components/TechStack'
import { careerEvents } from '@/app/career/careerEvents'
import { projects } from '@/app/software/projects'
import { techStack } from '@/app/software/techStack'
import Section from './Section'

export default function Software() {
  return (
    <Section id="software" title="Software" subtitle="Projects, tech stack, and what I build with.">
      {/* Projects and tech stack on the left, career on the right. One column on narrow screens. */}
      <div className="grid max-w-7xl gap-20 lg:grid-cols-2 lg:gap-x-24">
        <div className="space-y-20">
          <div>
            <h3 className="mb-6 text-3xl font-semibold">Projects</h3>
            <ProjectList projects={projects} />
          </div>
          <div>
            <h3 className="mb-6 text-3xl font-semibold">Tech stack</h3>
            <TechStack categories={techStack} />
          </div>
        </div>
        <div>
          <h3 className="mb-6 text-3xl font-semibold">Career</h3>
          <CareerTimeline events={careerEvents} />
        </div>
      </div>
    </Section>
  )
}
