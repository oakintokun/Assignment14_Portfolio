import { Card } from '../components/Card/Card';
import { Text } from '../components/Text/Text';
import { Table } from '../components/Table/Table';
import { TableHeader } from '../components/TableHeader/TableHeader';
import { TableRow } from '../components/TableRow/TableRow';
import { TableCell } from '../components/TableCell/TableCell';
import { TableFooter } from '../components/TableFooter/TableFooter';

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
      'GitHub Actions for continuous integration',
      'Storybook for component development',
    ],
  },
];

const editorSettings = {
  'editor.fontFamily': 'Consolas, monospace',
  'editor.fontSize': 14,
  'editor.tabSize': 2,
  'editor.formatOnSave': true,
  'editor.wordWrap': 'on',
  'files.autoSave': 'afterDelay',
};

const configuration = [
  {
    setting: 'Code Editor',
    preference: 'Visual Studio Code',
    purpose: 'Application development and debugging',
  },
  {
    setting: 'Primary Terminal',
    preference: 'PowerShell',
    purpose: 'Windows development and command execution',
  },
  {
    setting: 'Linux Environment',
    preference: 'WSL Ubuntu',
    purpose: 'Linux-based development workflows',
  },
  {
    setting: 'Editor Font',
    preference: 'Consolas',
    purpose: 'Readable monospace formatting',
  },
  {
    setting: 'Font Size',
    preference: '14px',
    purpose: 'Comfortable code readability',
  },
  {
    setting: 'Tab Size',
    preference: '2 spaces',
    purpose: 'Consistent code indentation',
  },
  {
    setting: 'Code Formatter',
    preference: 'Prettier',
    purpose: 'Consistent code formatting',
  },
  {
    setting: 'Version Control',
    preference: 'Git and GitHub',
    purpose: 'Source control and collaboration',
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

        <h2>Development Preferences</h2>

        <p>A summary of my preferred development tools and editor settings.</p>

        <div className="setup-table-wrapper">
          <Table backgroundColor="#ffffff">
            <caption className="setup-table-caption">Developer environment configuration</caption>

            <TableHeader backgroundColor="#1e293b">
              <TableRow backgroundColor="#1e293b">
                <th scope="col">Setting</th>
                <th scope="col">Preference</th>
                <th scope="col">Purpose</th>
              </TableRow>
            </TableHeader>

            <tbody>
              {configuration.map((item, index) => {
                const backgroundColor = index % 2 === 0 ? '#ffffff' : '#f8fafc';

                return (
                  <TableRow key={item.setting} backgroundColor={backgroundColor}>
                    <TableCell backgroundColor={backgroundColor}>{item.setting}</TableCell>

                    <TableCell backgroundColor={backgroundColor}>{item.preference}</TableCell>

                    <TableCell backgroundColor={backgroundColor}>{item.purpose}</TableCell>
                  </TableRow>
                );
              })}
            </tbody>

            <TableFooter backgroundColor="#e2e8f0">
              <TableRow backgroundColor="#e2e8f0">
                <td colSpan={3}>{configuration.length} development preferences</td>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      </section>

      <section className="section">
        <span className="eyebrow">EDITOR SETTINGS</span>

        <h2>VS Code Editor Settings</h2>

        <p>
          My preferred editor configuration focuses on readability, consistency, and productivity.
        </p>

        <div className="code-preview">
          <div className="code-preview-header">settings.json</div>

          <pre>
            <code>{JSON.stringify(editorSettings, null, 2)}</code>
          </pre>
        </div>
      </section>
    </main>
  );
}
