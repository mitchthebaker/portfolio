import Section from '../components/Section.tsx';
import ArrowIcon from '../components/ArrowIcon.tsx';
import { projects, type Project } from '../content.ts';

function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <h3 className="project__name">
        {project.name}
        {project.url && <ArrowIcon className="project__arrow" />}
      </h3>
      <p className="project__description">{project.description}</p>
      <ul className="tags" aria-label="Built with">
        {project.tags.map((tag, i) => (
          <li className="tag" key={`${tag}-${i}`}>
            {tag}
          </li>
        ))}
      </ul>
    </>
  );

  return project.url ? (
    <a className="project project--link" href={project.url}>
      {body}
    </a>
  ) : (
    <div className="project">{body}</div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" index="02" title="Projects">
      <ul className="projects">
        {projects.map((project) => (
          <li className="reveal" key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
