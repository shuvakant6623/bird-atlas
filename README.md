# Bird Atlas

**Discover, explore, and learn about birds.**

Bird Atlas is a modern, responsive bird discovery application built with React, TypeScript, and Electron. It provides a searchable catalogue of bird species, detailed species profiles, habitat and conservation filters, and a native Linux desktop experience.

## Features

### Bird Discovery

- Browse a catalogue of bird species.
- View individual species profiles.
- Explore scientific names, families, descriptions, habitats, and native ranges.
- Navigate between the catalogue and species detail pages.

### Search and Organization

- Search birds by name and available species information.
- Filter species by habitat.
- Filter by IUCN conservation category.
- Sort by common name, scientific name, and conservation category.

### User Interface

- Responsive layout for desktop and mobile screens.
- Reusable React components.
- Consistent visual design system.
- Desktop navigation and mobile navigation.

### Desktop Application

- Native Electron application for Linux.
- Native application menu.
- Keyboard shortcuts for zoom and fullscreen.
- Application icon and AppImage packaging.
- Browser-based and desktop routing support.

## Technology Stack

| Technology       | Purpose                         |
| ---------------- | ------------------------------- |
| React 19         | User interface                  |
| TypeScript       | Type safety                     |
| Vite             | Development server and bundling |
| React Router     | Application routing             |
| Electron         | Desktop application             |
| Lucide React     | Icons                           |
| Oxlint           | Code quality                    |
| Prettier         | Code formatting                 |
| electron-builder | Desktop application packaging   |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/shuvakant6623/bird-atlas.git
cd bird-atlas
```

### Install dependencies

```bash
npm install
```

### Start the web application

```bash
npm run dev
```

Open the local URL printed by Vite in your browser.

## Desktop Development

Bird Atlas also supports running as a native Electron application.

Start the desktop development environment:

```bash
npm run electron:dev
```

This starts the Vite development server and launches Electron.

## Build the Application

### Web production build

```bash
npm run build
```

The production web files are generated in:

```text
dist/
```

### Linux AppImage build

```bash
npm run electron:build
```

The Electron application is packaged as a Linux AppImage.

Launch the generated application:

```bash
chmod +x "./dist/Bird Atlas-0.0.0.AppImage"
"./dist/Bird Atlas-0.0.0.AppImage"
```

The generated filename may change if the application version changes.

## Available Commands

| Command                  | Description                              |
| ------------------------ | ---------------------------------------- |
| `npm run dev`            | Start the Vite development server        |
| `npm run build`          | Type-check and build the web application |
| `npm run preview`        | Preview the production web build         |
| `npm run lint`           | Run Oxlint                               |
| `npm run format`         | Format project files                     |
| `npm run format:check`   | Check formatting                         |
| `npm run electron:dev`   | Run the Electron development application |
| `npm run electron:build` | Build the Linux AppImage                 |

## Project Structure

```text
bird-atlas/
├── build/
│   └── icon.png
├── electron/
│   ├── main.cjs
│   └── preload.cjs
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   └── layout/
│   ├── features/
│   │   └── birds/
│   │       ├── components/
│   │       ├── data/
│   │       ├── pages/
│   │       └── types/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

### Architecture

The application uses a feature-oriented structure.

- `components/layout/` contains shared application layout and navigation components.
- `features/birds/components/` contains reusable bird catalogue components.
- `features/birds/data/` contains the bird dataset.
- `features/birds/pages/` contains catalogue and species detail pages.
- `features/birds/types/` contains bird domain types.
- `styles/` contains shared design tokens.
- `electron/` contains Electron's main and preload processes.

## Current Bird Dataset

The initial catalogue includes:

- Indian Peafowl
- Indian Roller
- Asian Koel
- Rose-ringed Parakeet
- Purple Sunbird

The dataset and available information will expand as the project develops.

## Development Workflow

The project follows an incremental development workflow:

1. Identify a feature or improvement.
2. Implement the change.
3. Run linting and formatting checks.
4. Build the production application.
5. Test the web and desktop experiences.
6. Commit changes using Conventional Commits.

## Roadmap

- [x] Initialize React and TypeScript.
- [x] Establish design tokens.
- [x] Build responsive application layout.
- [x] Implement bird catalogue.
- [x] Implement reusable bird cards and grid.
- [x] Add species search.
- [x] Add habitat and conservation filters.
- [x] Add species sorting.
- [x] Implement species detail pages.
- [x] Integrate Electron desktop application.
- [x] Add native desktop menus and keyboard shortcuts.
- [x] Add desktop application icon.
- [x] Configure Linux AppImage packaging.
- [ ] Expand the bird dataset and verified species information.
- [ ] Add automated tests.
- [ ] Establish continuous integration.

## Contributing

Contributions and suggestions are welcome.

For significant changes, please open an issue first to discuss the proposed improvement.

## License

Bird Atlas is licensed under the MIT License.

Copyright (c) 2026 Team AquaWings.

---

**Bird Atlas — Explore the diversity of birds.**
