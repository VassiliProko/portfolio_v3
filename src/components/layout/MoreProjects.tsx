'use client';

import { HIGHLIGHTED_PROJECTS, ProjectCard } from '@/src/components/layout/HighlightedProjectsSection';
import { CaseStudyHeading } from '@/src/components/ui/CaseStudyHeading';

/** Links to other case studies at the end of a page, with the same cards as the home page. */
export function MoreProjects({ title, hrefs }: { title: string; hrefs: string[] }) {
  const projects = HIGHLIGHTED_PROJECTS.filter((project) => hrefs.includes(project.href));

  return (
    <section aria-label={title} className="flex flex-col gap-md pt-2xl md:pt-4xl">
      {/* An h3 keeps it out of the side nav, as it isn't part of this story. */}
      <CaseStudyHeading title={title} as="h3" />
      <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-8 p-0 min-[560px]:grid-cols-2">
        {projects.map((project) => (
          <li key={project.href}>
            <ProjectCard project={project} priority={false} />
          </li>
        ))}
      </ul>
    </section>
  );
}
