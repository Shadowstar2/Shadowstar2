import { Link } from 'react-router-dom';
import ProjectGrid from './ProjectGrid';
import SectionHeading from './SectionHeading';
import { projectPages } from '../pages/projects/index';

const MINECRAFT_CATEGORY = 'Minecraft & Games';

export default function FeaturedProjects() {
  const projects = projectPages.map(({ meta }) => meta);
  const mainProjects = projects.filter(project => project.category !== MINECRAFT_CATEGORY);
  const minecraftProjects = projects.filter(project => project.category === MINECRAFT_CATEGORY);

  return (
    <>
      <section className="border-t border-line py-9">
        <SectionHeading
          title="Featured projects"
          action={
            <Link className="font-mono text-[10px] uppercase text-slate-400 hover:text-white" to="/projects">
              All projects →
            </Link>
          }
        />
        <ProjectGrid projects={mainProjects} />
      </section>
      {minecraftProjects.length > 0 && (
        <section className="border-t border-line py-9">
          <SectionHeading title={MINECRAFT_CATEGORY} note="Plugins / engines / mods" />
          <ProjectGrid projects={minecraftProjects} />
        </section>
      )}
    </>
  );
}
