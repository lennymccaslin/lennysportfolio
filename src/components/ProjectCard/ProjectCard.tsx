import type { Project } from "../../types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      <div className="project-card__preview" aria-hidden="true">
        {project.name}
      </div>
      <div className="project-card__content">
        <h3 className="project-card__title">{project.name}</h3>
        <div className="project-card__descriptions">
          {project.description.map((paragraph, index) => (
            <p className="project-card__description" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="project-card__links">
          <a
            className="project-card__link"
            href={project.githubUrl}
            aria-label={`${project.name} on GitHub`}
          >
            GitHub
          </a>
          <a
            className="project-card__link"
            href={project.liveUrl}
            aria-label={`${project.name} live site`}
          >
            Live site
          </a>
        </div>
      </div>
    </li>
  );
}
