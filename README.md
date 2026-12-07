# Assignment 14 – Component Library Portfolio

Oluwadamilola Akintokun  
RRC Polytech – Information Technology  
Full Stack Web Development

## Project Overview

This project is a professional developer portfolio built using Create React App and reusable React components developed in previous assignments. It showcases my technical skills, academic projects, development resources, and preferred developer setup.

## Portfolio Sections

- **Home:** Personal introduction and featured projects.
- **Work:** Project descriptions, technologies, images, and repository links.
- **Skills:** Programming languages, frameworks, and development tools.
- **Resources:** Useful development documentation and learning resources.
- **Developer Setup:** Preferred development environment, editor, terminal, and tools.

## Technologies Used

- React
- JavaScript and TypeScript
- React Router
- Styled Components
- CSS
- Storybook
- Docker
- Jest and React Testing Library
- ESLint
- Prettier
- Husky
- lint-staged
- GitHub Actions

## Running the Application with Docker

Ensure Docker Desktop is installed and running.

From the project root directory, build the Docker image:

```bash
docker build -t assignment14-portfolio .
```

Run the Docker container:

```bash
docker run -d --name akintokun_oluwadamilola_coding_assignment14 -p 5575:5575 assignment14-portfolio
```

Open the application in your browser:

http://localhost:5575

The application runs as an optimized production build.

### Stop the Container

```bash
docker stop akintokun_oluwadamilola_coding_assignment14
```

### Remove the Container

```bash
docker rm akintokun_oluwadamilola_coding_assignment14
```

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open http://localhost:3000.

## Storybook

Start Storybook to explore the reusable portfolio components:

```bash
npm run storybook
```

Open http://localhost:6006.

Build Storybook:

```bash
npm run build-storybook
```

## Unit Testing

Run the automated application tests:

```bash
npm test -- --watchAll=false
```

## Code Quality

Run ESLint:

```bash
npm run lint
```

Format project files:

```bash
npm run format
```

Verify formatting:

```bash
npm run format:check
```

Husky and lint-staged are configured to perform code quality checks before Git commits.

## Continuous Integration

GitHub Actions is configured to automatically install dependencies, run linting and formatting checks, execute unit tests, and build the React application and Storybook on pushes and pull requests.

## Production Build

```bash
npm run build
```

## GitHub Profile

https://github.com/oakintokun
