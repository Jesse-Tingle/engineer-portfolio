# Jesse Tingle — Software Engineering Portfolio

[![CI](https://github.com/Jesse-Tingle/engineer-portfolio/actions/workflows/ci.yml/badge.svg?branch=redesign)](https://github.com/Jesse-Tingle/engineer-portfolio/actions/workflows/ci.yml)

My personal software engineering portfolio, built with React, TypeScript, and Vite.

This portfolio showcases my full-stack development projects, technical skills,
and approach to building accessible, responsive, and maintainable web applications.

## Features

- Responsive layouts for mobile, tablet, and desktop devices
- Interactive geometric SVG illustration
- Data-driven project and technical skills sections
- Accessible navigation with keyboard support and focus management
- Skip-to-content navigation
- Reduced-motion support
- Clipboard integration with success and error feedback
- Optimized WebP images with lazy loading
- Automated component and integration testing
- Continuous integration with GitHub Actions

## Technology Stack

| Category               | Technologies                         |
| ---------------------- | ------------------------------------ |
| Languages              | TypeScript, HTML5, CSS3              |
| Frontend               | React                                |
| Styling                | CSS Modules, CSS Custom Properties   |
| Build Tool             | Vite                                 |
| Testing                | Vitest, React Testing Library, jsdom |
| Code Quality           | Oxlint, Prettier                     |
| Continuous Integration | GitHub Actions                       |
| Hosting                | Netlify                              |

## Featured Projects

### HomeKeeper

A full-stack home maintenance application that helps homeowners organize
properties, track household assets, monitor warranties, and maintain service records.

**Technologies:** React, JavaScript, Node.js, Express, PostgreSQL, JWT

[Source Code](https://github.com/Jesse-Tingle/HomeKeeper)

### Conway's Game of Life

An interactive cellular automaton simulation demonstrating algorithmic
problem-solving, immutable state management, and generation-based calculations.

**Technologies:** React, JavaScript, CSS, Immer

[Source Code](https://github.com/Jesse-Tingle/conways-game-of-life)

### Coach Me

A collaborative full-stack coaching platform supporting client management,
goal tracking, and progress monitoring.

**Technologies:** React, Redux, JavaScript, Node.js, Express, Knex.js, PostgreSQL

[Frontend](https://github.com/Jesse-Tingle/coach-me-fe) ·
[Backend](https://github.com/Jesse-Tingle/coach-me-be)

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Installation

Clone the repository.

```bash
git clone --branch redesign https://github.com/Jesse-Tingle/engineer-portfolio.git
```

Navigate to the project directory.

```bash
cd engineer-portfolio
```

Install dependencies.

```bash
npm ci
```

Start the development server.

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command                 | Description                              |
| ----------------------- | ---------------------------------------- |
| `npm run dev`           | Start the development server             |
| `npm run build`         | Type-check and build for production      |
| `npm run preview`       | Preview the production build             |
| `npm run lint`          | Run Oxlint                               |
| `npm run format`        | Format files using Prettier              |
| `npm run format:check`  | Check formatting without modifying files |
| `npm test`              | Run tests in watch mode                  |
| `npm run test:run`      | Run all tests once                       |
| `npm run test:coverage` | Run tests and generate coverage reports  |

## Project Structure

```text
src/
├── assets/          Static images and visual assets
├── components/      Reusable UI components
├── data/            Project, navigation, and skill information
├── sections/        Portfolio page sections
├── styles/          Global styles, resets, and design variables
├── test/            Shared testing configuration
├── App.tsx          Application composition
├── App.test.tsx     Application integration tests
└── main.tsx         Application entry point
```

Component tests are colocated with their corresponding components.

## Engineering Decisions

### Component Architecture

Reusable components separate presentation from application data.
Project information, navigation links, and technical skills are maintained
in dedicated TypeScript modules.

This allows portfolio content to be updated without duplicating component markup.

### Styling

CSS Modules provide component-level style isolation. Shared CSS custom
properties define the color palette, typography, spacing, and responsive
design values.

### Accessibility

Accessibility considerations include:

- Semantic HTML and descriptive landmarks
- Logical heading hierarchy
- Keyboard-accessible navigation
- Visible focus indicators
- Alternative text for meaningful images
- Screen reader feedback for clipboard interactions
- Support for reduced-motion preferences

The portfolio has also been manually tested using keyboard navigation
and macOS VoiceOver.

## Testing

The automated test suite uses Vitest and React Testing Library to verify
component behavior and interactions across the application.

Testing includes:

- Component rendering and accessibility
- Navigation interactions and keyboard focus management
- Responsive menu state transitions
- Clipboard success, failure, and recovery
- Time-dependent feedback using fake timers
- Conditional project rendering
- Application-level integration and navigation destinations

### Code Coverage

Generate a coverage report with:

```bash
npm run test:coverage
```

Open `coverage/index.html` to explore the generated HTML report.

The test suite enforces the following minimum coverage thresholds.

| Metric     | Minimum Coverage |
| ---------- | ---------------: |
| Statements |              90% |
| Branches   |              95% |
| Functions  |              90% |
| Lines      |              90% |

## Continuous Integration

GitHub Actions automatically runs the following checks on pull requests
and pushes targeting the `master` and `redesign` branches.

1. Clean dependency installation
2. Prettier formatting verification
3. Static analysis with Oxlint
4. TypeScript compilation and production build
5. Automated testing and coverage enforcement

Protected branches require successful quality checks before merging.
Changes are integrated through pull requests using squash merges.

## Contact

**Jesse Tingle**  
Full-Stack Software Engineer · Indiana, USA

- [GitHub](https://github.com/Jesse-Tingle)
- [LinkedIn](https://www.linkedin.com/in/jesse-tingle/)
- [Email](mailto:jtingle0@gmail.com)

## License

See [LICENSE](./LICENSE) for details.
