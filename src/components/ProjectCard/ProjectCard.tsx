import type { Project } from "../../types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      {project.image ? (
        <img className="project-card__image" src={project.image} alt="" />
      ) : (
        <div className="project-card__preview" aria-hidden="true">
          {project.name}
        </div>
      )}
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
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 15 3a13.2 13.2 0 0 0-7 0C5.5 1.2 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7A3.4 3.4 0 0 0 8 18v4" />
            </svg>
            GitHub
          </a>
          <a
            className="project-card__link"
            href={project.liveUrl}
            aria-label={`${project.name} live site`}
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9" />
              <path d="M18 13v6H5V6h6" />
            </svg>
            Live site
          </a>
        </div>
      </div>
    </li>
  );
}
