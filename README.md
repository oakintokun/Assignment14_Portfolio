# Assignment 14 - Component Library Portfolio

**Developer:** Oluwadamilola Akintokun  
**Institution:** RRC Polytech  
**Program:** Information Technology - Full Stack Web Development  
**Assignment:** Component Library Portfolio

## Project Overview

This project is a professional developer portfolio built using Create React App and reusable React components developed in previous assignments.

The portfolio showcases my academic projects, technical skills, development resources, and preferred developer environment. It demonstrates component reusability, responsive web design, automated testing, code quality management, containerization, and continuous integration and delivery.

## Portfolio Sections

| Page            | Description                                                                             |
| --------------- | --------------------------------------------------------------------------------------- |
| Home            | Personal introduction, professional background, and featured projects.                  |
| Work            | Academic projects with descriptions, images, technologies, and GitHub repository links. |
| Skills          | Programming languages, frameworks, databases, and development tools.                    |
| Resources       | Useful technical documentation and development resources.                               |
| Developer Setup | Preferred code editor, terminal, font, extensions, and development environment.         |

## Website Features

- Multi-page navigation using React Router.
- Reusable React component library.
- Responsive website layout.
- Project search functionality.
- Project category filtering.
- Grid and list display options.
- External project and resource links.
- Automated component and application testing.
- Dockerized production environment.
- Automated CI/CD pipeline.

## Technologies Used

- React
- Create React App
- JavaScript
- TypeScript
- React Router
- Styled Components
- CSS
- Storybook
- Docker
- Jest
- React Testing Library
- ESLint
- Prettier
- Husky
- lint-staged
- Git and GitHub
- GitHub Actions

## Prerequisites

Before running the project, ensure the following tools are installed:

- Git
- Docker Desktop
- Node.js 24 and npm (required for local development)

Docker Desktop must be running before executing Docker commands.

## Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/oakintokun/Assignment14_Portfolio.git akintokun_oluwadamilola_final_site
```

Navigate to the project directory:

```bash
cd akintokun_oluwadamilola_final_site
```

## Running the Application with Docker

Docker is the recommended method for running the production version of this portfolio.

### Step 1: Build the Docker Image

From the project root directory, run:

```bash
docker build -t assignment14-portfolio .
```

The Dockerfile installs project dependencies, creates an optimized React production build, and configures a static production server.

### Step 2: Run the Docker Container

```bash
docker run -d --name akintokun_oluwadamilola_coding_assignment14 -p 5575:5575 assignment14-portfolio
```

Container configuration:

| Property       | Value                                       |
| -------------- | ------------------------------------------- |
| Image name     | assignment14-portfolio                      |
| Container name | akintokun_oluwadamilola_coding_assignment14 |
| Host port      | 5575                                        |
| Container port | 5575                                        |
| Environment    | Production                                  |

### Step 3: Access the Portfolio

Open either of the following addresses in a web browser:

- http://localhost:5575
- http://127.0.0.1:5575

### Step 4: Verify the Container

```bash
docker ps
```

The container should appear in the list of running containers with port 5575 published.

### Alternative Port Configuration

The assignment demonstration specifies port 5575, while the README grading criterion references port 8083.

The primary configuration uses port 5575. To access the same production application through port 8083, run:

```bash
docker run -d --name assignment14_alternate -p 8083:5575 assignment14-portfolio
```

Open either:

- http://localhost:8083
- http://127.0.0.1:8083

The alternative configuration maps host port 8083 to the application's internal container port 5575.

### Stop the Container

```bash
docker stop akintokun_oluwadamilola_coding_assignment14
```

### Remove the Container

```bash
docker rm akintokun_oluwadamilola_coding_assignment14
```

If the alternative container was created, remove it using:

```bash
docker rm -f assignment14_alternate
```

### Rebuild After Making Changes

Stop and remove the existing container, rebuild the Docker image, and run the container again using the commands above.

## Local Development

Local development requires Node.js and npm.

Install project dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open http://localhost:3000.

The development server automatically reloads when source files are modified.

## Reusable Component Library

The portfolio integrates 13 reusable components developed in previous assignments.

| Component   | Purpose                                         |
| ----------- | ----------------------------------------------- |
| Button      | User actions and interactive controls.          |
| Card        | Project and informational content.              |
| Text        | Reusable text presentation.                     |
| Dropdown    | Project category selection.                     |
| Label       | Accessible form labels.                         |
| Img         | Project image presentation.                     |
| HeroImage   | Home page introduction section.                 |
| RadioButton | Grid and list display selection.                |
| Table       | Structured developer configuration information. |
| TableHeader | Table header structure.                         |
| TableRow    | Reusable table rows.                            |
| TableCell   | Individual table data cells.                    |
| TableFooter | Table footer structure.                         |

Components are organized into individual directories containing component implementations, TypeScript interfaces, Storybook stories, and automated tests.

## Storybook

Storybook provides an isolated environment for developing, documenting, and demonstrating reusable components.

Start Storybook:

```bash
npm run storybook
```

Open http://localhost:6006.

Generate a production Storybook build:

```bash
npm run build-storybook
```

The generated files are stored in the `storybook-static` directory.

## Unit Testing

The project uses Jest and React Testing Library to test reusable components and application functionality.

Run all automated tests:

```bash
npm test -- --watchAll=false
```

The current test suite contains:

- 14 test suites.
- 31 automated tests.
- Tests for all 13 reusable components.
- Application rendering and navigation tests.

## Code Quality

### ESLint

ESLint identifies potential code quality issues and programming errors.

```bash
npm run lint
```

### Prettier

Prettier maintains consistent formatting throughout the project.

Format project files:

```bash
npm run format
```

Verify formatting:

```bash
npm run format:check
```

### Husky and lint-staged

Husky provides a Git pre-commit hook that executes lint-staged before commits.

lint-staged runs configured linting and formatting commands against staged files, helping maintain consistent code quality.

## Continuous Integration and Delivery

GitHub Actions automates the project's CI/CD pipeline.

The workflow is located at:

`.github/workflows/ci.yml`

The workflow runs automatically on pushes and pull requests.

### Continuous Integration

The pipeline performs the following operations:

1. Checks out the repository.
2. Configures Node.js.
3. Installs project dependencies.
4. Runs ESLint.
5. Checks Prettier formatting.
6. Executes automated unit tests.
7. Builds the React production application.
8. Builds Storybook.

### Docker Production Verification

The pipeline also:

1. Builds the Docker production image.
2. Starts the required Docker container.
3. Waits for the production website to become available.
4. Verifies HTTP responses from all five portfolio routes.
5. Displays Docker logs if a failure occurs.
6. Removes the test container after verification.

### Continuous Delivery

After successful verification on a push to the main branch, the workflow exports the Docker production image and uploads it as a downloadable GitHub Actions artifact.

The artifact is named:

`assignment14-docker-production`

The artifact contains:

`assignment14-portfolio.tar.gz`

To use the delivered image, download and extract the GitHub Actions artifact ZIP file, then run:

```bash
docker load -i assignment14-portfolio.tar.gz
```

Start the container using the Docker run command provided earlier.

Workflow results and artifacts are available at:

https://github.com/oakintokun/Assignment14_Portfolio/actions

## Production Build

To generate an optimized React production build locally:

```bash
npm run build
```

The generated production files are stored in the `build` directory.

The Dockerfile serves these optimized files rather than running the React development server.

## Project Structure

```text
akintokun_oluwadamilola_final_site/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .husky/
├── .storybook/
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── data/
│   ├── layout/
│   ├── pages/
│   ├── App.js
│   ├── App.css
│   └── App.test.js
├── .dockerignore
├── .gitignore
├── .prettierrc
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## GitHub Repository

https://github.com/oakintokun/Assignment14_Portfolio

## Developer

Oluwadamilola Akintokun

Information Technology - Full Stack Web Development

RRC Polytech

GitHub: https://github.com/oakintokun
