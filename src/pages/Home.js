import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button/Button';
import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';
import { HeroImage } from '../components/HeroImage/HeroImage';

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="page-container">
      <HeroImage className="hero" backgroundColor="transparent">
        <div className="hero-content">
          <span className="eyebrow">HELLO, I'M</span>

          <h1>Oluwadamilola Akintokun.</h1>

          <h2>Full Stack Web Development Student</h2>

          <Text
            text="I am an Information Technology student at RRC Polytech with a passion for building functional, accessible, and user-friendly web applications. My experience includes front-end development, back-end development, databases, reusable components, and modern software development practices."
            backgroundColor="transparent"
            color="#475569"
            fontSize="18px"
          />

          <div className="hero-actions">
            <Button
              text="Explore My Work"
              backgroundColor="#2563eb"
              onClick={() => navigate('/work')}
            />

            <a
              className="outline-button"
              href="https://github.com/oakintokun"
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub
            </a>
          </div>

          <p className="location">Based in Winnipeg, Manitoba, Canada</p>
        </div>
      </HeroImage>

      <section className="section">
        <span className="eyebrow">ABOUT ME</span>
        <h2>Turning ideas into digital solutions.</h2>

        <p className="section-description">
          Throughout my studies, I have developed projects that demonstrate my understanding of
          software development, problem-solving, and modern web technologies.
        </p>

        <div className="card-grid">
          <Card
            title="Front-End Development"
            description="Building responsive and interactive interfaces using React, JavaScript, TypeScript, HTML, and CSS."
            backgroundColor="#ffffff"
          />

          <Card
            title="Back-End Development"
            description="Developing database-driven applications using Ruby on Rails, PHP, Python, and SQL."
            backgroundColor="#ffffff"
          />

          <Card
            title="DevOps & Code Quality"
            description="Working with Docker, Storybook, automated testing, GitHub Actions, ESLint, and Prettier."
            backgroundColor="#ffffff"
          />
        </div>
      </section>

      <section className="section">
        <span className="eyebrow">MY WORK</span>
        <h2>Featured Projects</h2>

        <div className="card-grid">
          <Card
            title="DKosmetics E-Commerce"
            description="A Ruby on Rails e-commerce project for a beauty and cosmetics business."
            backgroundColor="#ffffff"
          />

          <Card
            title="Glow Studio CMS"
            description="A PHP-based content management system for a beauty studio."
            backgroundColor="#ffffff"
          />

          <Card
            title="DKosmetics Website"
            description="A front-end website showcasing beauty products and cosmetics through a user-friendly interface."
            backgroundColor="#ffffff"
          />
        </div>

        <div className="section-actions">
          <Button text="View All Projects" onClick={() => navigate('/work')} />
        </div>
      </section>
    </main>
  );
}
