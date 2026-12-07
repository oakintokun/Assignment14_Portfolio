import { useState } from 'react';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard/ProjectCard';
import { Button } from '../components/Button/Button';

const categories = ['All', 'Front-End', 'Full-Stack', 'DevOps'];

export default function Work() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;

    const searchableText = [project.title, project.description, ...project.technologies]
      .join(' ')
      .toLowerCase();

    const matchesSearch = searchableText.includes(search.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">MY PORTFOLIO</span>

        <h1>Selected Work</h1>

        <p>
          Explore the projects I have developed throughout my Information Technology program at RRC
          Polytech.
        </p>
      </section>

      <div className="project-controls">
        <input
          type="search"
          className="project-search"
          placeholder="Search projects or technologies..."
          aria-label="Search projects"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="filter-buttons">
          {categories.map((item) => (
            <Button
              key={item}
              text={item}
              backgroundColor={category === item ? '#2563eb' : '#475569'}
              onClick={() => setCategory(item)}
            />
          ))}
        </div>
      </div>

      <p className="results-count" aria-live="polite">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <h2>No projects found</h2>
          <p>Try another search or select a different category.</p>

          <Button
            text="Reset Filters"
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
          />
        </div>
      )}
    </main>
  );
}
