# React Studio — Interactive Component Playground

A React + Vite learning workspace built around Day 24 (state and events) and Day 25 (lists, keys, and conditional UI). It includes all 11 interactive studios: Dashboard, Counter, Tabs, Dropdowns, Quantity Selector, Lists & Filters, UI States, Forms, Modals, Notifications, and Theme Studio.

## Requirements
- Node.js 18.0 or newer
- npm 9 or newer

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
src/
  components/       Shared UI (Modal, error boundary, cards, toast, section title)
  data/             Navigation and initial demo data
  studios/          One module per interactive studio
  utils/            Safe storage helpers and user-data normalization
  App.jsx           Application shell, navigation, global theme and notifications
  main.jsx          React entry point
  styles.css        Design tokens, component styling and responsive rules
```

## Learning concepts
- `useState`, event handlers, functional updates, and immutable state
- Controlled inputs and form submission
- `map()`, stable keys, `filter()`, sorting, and conditional rendering
- Loading, empty, error, success, and no-results UI states

## Persistence and accessibility
Theme, accent, activity, progress, counter, history, and user data use guarded localStorage helpers. The app supports keyboard-visible focus, reduced-motion preferences, semantic navigation, and accessible dialog behavior. No backend or account is required.
