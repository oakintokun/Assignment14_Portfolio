import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';

const setupGroups = [
  {
    icon: 'VS',
    color: '#007acc',
    title: 'Visual Studio Code',
    description:
      'My primary code editor for developing, debugging, and maintaining web applications.',
    items: [
      'Integrated terminal',
      'IntelliSense and code completion',
      'Git integration',
      'Syntax highlighting',
      'Project file management',
    ],
  },
  {
    icon: '>_',
    color: '#111827',
    title: 'Terminal Setup',
    description:
      'I use PowerShell and WSL Ubuntu to manage development environments, execute commands, and run applications.',
    items: [
      'Windows PowerShell',
      'WSL Ubuntu',
      'Git commands',
      'npm and Node.js',
      'Ruby and Rails CLI',
      'Docker CLI',
    ],
  },
  {
    icon: 'Aa',
    color: '#7c3aed',
    title: 'Editor Font',
    description:
      'A readable monospace font helps maintain consistent formatting and improves code readability.',
    items: ['Consolas', 'Font size: 14px', 'Monospace formatting', 'Clear character spacing'],
  },
  {
    icon: 'EXT',
    color: '#059669',
    title: 'VS Code Extensions',
    description: 'Extensions that support productivity, formatting, and application development.',
    items: ['ESLint', 'Prettier', 'Docker', 'WSL', 'Ruby LSP'],
  },
  {
    icon: 'DEV',
    color: '#2563eb',
    title: 'Development Environment',
    description: 'Tools and technologies used to build and run my academic projects.',
    items: ['Windows', 'Ubuntu Linux', 'Node.js', 'Ruby on Rails', 'PostgreSQL', 'Docker Desktop'],
  },
  {
    icon: 'CI',
    color: '#ea580c',
    title: 'Code Quality and Automation',
    description:
      'Development practices that help maintain consistent, reliable, and testable applications.',
    items: [
      'ESLint for code analysis',
      'Prettier for formatting',
      'Husky for Git hooks',
      'Automated unit testing',
      'GitHub Actions for CI/CD',
      'Storybook for component development',
    ],
  },
];

export default function DeveloperSetup() {
  return (
    <main className="page-container">
      <section className="page-heading">
        <span className="eyebrow">MY WORKSPACE</span>

        <h1>Developer Setup</h1>

        <Text
          text="An overview of the development environment, tools, and configurations I use to build, test, and maintain web applications."
          backgroundColor="transparent"
          color="#475569"
          fontSize="18px"
        />
      </section>

      <div className="setup-grid">
        {setupGroups.map((group) => (
          <section className="setup-card" key={group.title}>
            <div
              className="resource-icon"
              style={{ backgroundColor: group.color }}
              aria-hidden="true"
            >
              {group.icon}
            </div>

            <Card title={group.title} description={group.description} backgroundColor="#ffffff" />

            <ul className="setup-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="section">
        <span className="eyebrow">CONFIGURATION</span>

        <h2>VS Code Editor Settings</h2>

        <p>
          My preferred editor configuration focuses on readability, consistency, and productivity.
        </p>

        <div className="code-preview">
          <div className="code-preview-header">settings.json</div>

          <pre>
            <code>
              {JSON.stringify(
                {
                  'editor.fontFamily': 'Consolas, monospace',
                  'editor.fontSize': 14,
                  'editor.tabSize': 2,
                  'editor.formatOnSave': true,
                  'editor.wordWrap': 'on',
                  'files.autoSave': 'afterDelay',
                },
                null,
                2
              )}
            </code>
          </pre>
        </div>
      </section>
    </main>
  );
}
