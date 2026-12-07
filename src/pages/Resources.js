import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';

const resources = [
  {
    title: 'MDN Web Docs',
    icon: 'MDN',
    color: '#111827',
    description:
      'A comprehensive reference for HTML, CSS, JavaScript, web accessibility, and modern web development standards.',
    link: 'https://developer.mozilla.org/',
  },
  {
    title: 'React Documentation',
    icon: 'React',
    color: '#087ea4',
    description:
      'Official documentation for building reusable components, managing state, and developing interactive React applications.',
    link: 'https://react.dev/',
  },
  {
    title: 'Ruby on Rails Guides',
    icon: 'Rails',
    color: '#cc0000',
    description:
      'Official guides for developing database-driven web applications using Ruby on Rails and the MVC architecture.',
    link: 'https://guides.rubyonrails.org/',
  },
  {
    title: 'Storybook',
    icon: 'SB',
    color: '#ff4785',
    description:
      'A development environment for building, documenting, and testing reusable user interface components independently.',
    link: 'https://storybook.js.org/docs',
  },
  {
    title: 'Docker Documentation',
    icon: 'Docker',
    color: '#2496ed',
    description:
      'Technical documentation for creating containers, building Docker images, and deploying applications consistently.',
    link: 'https://docs.docker.com/',
  },
  {
    title: 'GitHub Actions',
    icon: 'GH',
    color: '#24292f',
    description:
      'Documentation for automating software development workflows, continuous integration, testing, and deployment.',
    link: 'https://docs.github.com/en/actions',
  },
  {
    title: 'TypeScript Documentation',
    icon: 'TS',
    color: '#3178c6',
    description:
      'A reference for static typing, interfaces, and writing maintainable JavaScript applications with TypeScript.',
    link: 'https://www.typescriptlang.org/docs/',
  },
  {
    title: 'PHP Documentation',
    icon: 'PHP',
    color: '#777bb4',
    description:
      'Official reference material for PHP programming, server-side development, and database interactions.',
    link: 'https://www.php.net/docs.php',
  },
  {
    title: 'PostgreSQL Documentation',
    icon: 'SQL',
    color: '#336791',
    description:
      'A technical reference for relational databases, SQL queries, database management, and data integrity.',
    link: 'https://www.postgresql.org/docs/',
  },
];

export default function Resources() {
  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">LEARNING & DEVELOPMENT</span>

        <h1>Developer Resources</h1>

        <Text
          text="A collection of technical documentation and learning resources that support my development as a full stack web developer."
          backgroundColor="transparent"
          color="#475569"
          fontSize="18px"
        />
      </section>

      <div className="resources-grid">
        {resources.map((resource) => (
          <section className="resource-card" key={resource.title}>
            <div
              className="resource-icon"
              style={{ backgroundColor: resource.color }}
              aria-hidden="true"
            >
              {resource.icon}
            </div>

            <Card
              title={resource.title}
              description={resource.description}
              backgroundColor="#ffffff"
            />

            <a
              className="resource-link"
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Documentation ↗
            </a>
          </section>
        ))}
      </div>
    </main>
  );
}
