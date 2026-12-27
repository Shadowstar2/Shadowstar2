import { useState } from 'react';
import PageHeading from './PageHeading';
import ProjectGrid from './ProjectGrid';
import SectionHeading from './SectionHeading';
import { projectPages } from '../pages/projects/index';

const MINECRAFT_CATEGORY = 'Minecraft & Games';
const categories = ['All', 'Web & Tools', MINECRAFT_CATEGORY, 'Cryptography', 'Research'];

export default function ProjectDirectory() {
  const [filter, setFilter] = useState('All');
  const projects = projectPages.map(({ meta }) => meta);

  const mainProjects = projects.filter(project => project.category !== MINECRAFT_CATEGORY);
  const minecraftProjects = projects.filter(project => project.category === MINECRAFT_CATEGORY);
  const visible = projects.filter(project => filter === 'All' || project.category === filter);

  return (
    <>
      <PageHeading crumb="Index / 01" title="Projects">
        Small tools, Minecraft systems, and research notes, built in public and documented as they evolve.
      </PageHeading>
      <section className="pb-12">
        <div
          aria-label="Filter projects"
          className="mb-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-line"
          role="tablist"
        >
          {categories.map(category => (
            <button
              aria-selected={filter === category}
              className={
                'border-b pb-2.5 font-mono text-[10px] uppercase tracking-wide transition ' +
                (filter === category
                  ? 'border-slate-100 text-slate-100'
                  : 'border-transparent text-slate-500 hover:text-slate-300')
              }
              key={category}
              onClick={() => setFilter(category)}
              role="tab"
            >
              {category}
            </button>
          ))}
        </div>

        {filter === 'All' ? (
          <>
            <ProjectGrid projects={mainProjects} />
            {minecraftProjects.length > 0 && (
              <div className="mt-10 border-t border-line pt-8">
                <SectionHeading title={MINECRAFT_CATEGORY} note="Plugins / engines / mods" />
                <ProjectGrid projects={minecraftProjects} />
              </div>
            )}
          </>
        ) : (
          <ProjectGrid projects={visible} />
        )}
      </section>
    </>
  );
}
