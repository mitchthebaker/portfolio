import SectionHeader from '../components/SectionHeader.tsx';
import Sprite from '../components/Sprite.tsx';
import { sectionIndex } from '../lib/sections.ts';
import { projects } from '../content.ts';

const linkLabel = (url: string) => (url.includes('github.com') ? 'View source' : 'Visit site');

export default function Projects() {
  if (projects.length === 0) return null;

  return (
    <section className="section" id="projects" tabIndex={-1} aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        index={sectionIndex('projects')}
        title="Projects"
        icon="floppy"
        aside={projects.length === 1 ? '1 project' : `${projects.length} projects`}
      />
      <ul className="stack-list">
        {projects.map((project) => (
          <li className="card card--lift project reveal" key={project.name}>
            {project.image && (
              <img
                className="screen project__shot"
                src={project.image}
                alt={`Screenshot of ${project.name}`}
                loading="lazy"
                decoding="async"
                width={960}
                height={600}
              />
            )}
            <div className="project__body">
              <h3 className="project__name">{project.name}</h3>
              <p className="project__description">{project.description}</p>
              <ul className="chips" aria-label="Built with">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="project__foot">
                <span className="muted">{project.year}</span>
                {project.url && (
                  <a className="btn btn--small" href={project.url}>
                    {linkLabel(project.url)}
                    <Sprite name="arrow" scale={2} />
                    <span className="visually-hidden">: {project.name}</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
