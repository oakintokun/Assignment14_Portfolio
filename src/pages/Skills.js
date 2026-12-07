import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Programming languages I have worked with throughout my studies.',
    skills: ['JavaScript', 'TypeScript', 'Ruby', 'Python', 'PHP', 'Java', 'SQL'],
  },
  {
    title: 'Front-End Development',
    description: 'Building responsive, interactive, and user-friendly web interfaces.',
    skills: ['HTML5', 'CSS3', 'React', 'Styled Components', 'AJAX', 'Responsive Design'],
  },
  {
    title: 'Back-End Development',
    description: 'Developing server-side applications and database-driven systems.',
    skills: ['Ruby on Rails', 'PHP', 'Flask', 'Dash', 'REST APIs', 'CRUD Operations'],
  },
  {
    title: 'Database Management',
    description: 'Designing, querying, and managing relational databases.',
    skills: ['SQL', 'PostgreSQL', 'MariaDB', 'Database Design', 'Data Modelling'],
  },
  {
    title: 'DevOps and Code Quality',
    description: 'Automating development workflows and maintaining code quality.',
    skills: ['Docker', 'GitHub Actions', 'CI/CD', 'ESLint', 'Prettier', 'Husky', 'Unit Testing'],
  },
  {
    title: 'Development Tools',
    description: 'Tools and environments used to develop and maintain applications.',
    skills: [
      'Visual Studio Code',
      'Git',
      'GitHub',
      'Storybook',
      'WSL',
      'Ubuntu',
      'PowerShell',
      'npm',
    ],
  },
];

export default function Skills() {
  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">TECHNICAL EXPERTISE</span>
        <h1>Skills & Technologies</h1>

        <Text
          text="Throughout my Information Technology program, I have gained practical experience with a variety of programming languages, frameworks, databases, and software development tools."
          backgroundColor="transparent"
          color="#475569"
          fontSize="18px"
        />
      </section>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <section className="skill-card" key={group.title}>
            <Card title={group.title} description={group.description} backgroundColor="#ffffff" />

            <div className="tech-list">
              {group.skills.map((skill) => (
                <span className="tech-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="section">
        <span className="eyebrow">PROFESSIONAL DEVELOPMENT</span>
        <h2>Beyond Technical Skills</h2>

        <div className="card-grid">
          <Card
            title="Problem-Solving"
            description="Analyzing technical challenges, debugging applications, and developing practical solutions."
            backgroundColor="#ffffff"
          />

          <Card
            title="Collaboration"
            description="Working effectively with team members, communicating ideas, and contributing to shared projects."
            backgroundColor="#ffffff"
          />

          <Card
            title="Adaptability"
            description="Learning new technologies and adjusting to changing project requirements and development practices."
            backgroundColor="#ffffff"
          />
        </div>
      </section>
    </main>
  );
}
