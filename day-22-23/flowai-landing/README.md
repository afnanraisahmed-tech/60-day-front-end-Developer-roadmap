# FlowAI

A responsive SaaS landing page for a fictional AI-powered productivity platform. Built with React, Vite, CSS, and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Checks

```sh
npm run lint
npm run build
```

## Project structure

- `src/App.jsx` composes the landing-page sections.
- `src/components/` contains reusable sections, the workflow playground, dashboard tabs, accessible dialogs, and the scroll-reveal wrapper.
- `src/data/landingData.js` holds navigation, feature, workflow, dashboard, testimonial, pricing, FAQ, and footer content.
- `src/styles/variables.css` defines the color palette and design tokens.
- `src/styles/global.css` contains global and responsive base styles.
- `src/styles/sections.css` contains the page and component layouts.

The workflow playground and product demo use local sample data. The trial form validates input but does not send or store submissions; connect an authentication or signup service before accepting real registrations.
