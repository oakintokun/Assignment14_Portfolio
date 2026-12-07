import { Card } from '../Card/Card';
import { Img } from '../Img/Img';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <Img
          src={project.image}
          alt={`${project.title} application screenshot`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />

        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-content">
        <Card title={project.title} description={project.description} backgroundColor="#ffffff" />

        <div className="tech-list">
          {project.technologies.map((technology) => (
            <span className="tech-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
          View GitHub Repository &rarr;
        </a>
      </div>
    </article>
  );
}
