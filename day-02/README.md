# Day 02 — Professional Portfolio Website

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-22c55e)](#responsive-design)
[![Accessibility](https://img.shields.io/badge/Accessibility-Reduced_Motion-8b5cf6)](#accessibility)
[![Status](https://img.shields.io/badge/Status-Active-success)](#)

> A premium, responsive portfolio landing page built as part of a structured front-end development learning journey.

Day 02 elevates semantic HTML into a complete visual experience with modern CSS, adaptive layouts, polished navigation, project cards, glass-style surfaces, gradients, motion, and keyboard-friendly interactions.

---

## Table of Contents

- [Overview](#overview)
- [Live Preview](#live-preview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Styling Variants](#styling-variants)
- [Responsive Design](#responsive-design)
- [Accessibility](#accessibility)
- [Customization](#customization)
- [Known Assets](#known-assets)
- [Roadmap](#roadmap)
- [Author](#author)
- [License](#license)

---

## Overview

This project demonstrates a production-oriented static portfolio interface using only HTML and CSS. It covers the essential foundations of modern web development:

- Semantic page structure
- Visual hierarchy and spacing systems
- Reusable CSS custom properties
- Responsive grid and flex layouts
- Interactive hover and navigation states
- Scroll behavior and entry animations
- Reduced-motion support
- Keyboard focus indicators

The current entry file is **`index.html`** and the active stylesheet is **`day-02.css`**.

---

## Live Preview

Open `index.html` directly in a browser or launch the project with a Live Server extension.

```text
day-02/
└── index.html
```

No installation, package manager, framework, or build pipeline is required.

### Desktop Preview

<p align="center">
  <img src="./preview-desktop.png" alt="Day 02 portfolio website desktop preview" width="900">
</p>

### Mobile Preview

<p align="center">
  <img src="./preview-mobile.png" alt="Day 02 portfolio website mobile preview" width="390">
</p>

---

## Key Features

### Interface

- Sticky, blur-backed header
- Animated brand title
- Anchor navigation for Home, About, Projects, and Contact
- Responsive project card grid
- Dedicated skills and interests panel
- Structured contact footer
- Gradient accents and modern typography

### Visual Experience

- Inter font from Google Fonts
- CSS custom properties for consistent theming
- Custom selection and scrollbar styles
- Layered card shadows
- Smooth entrance and hover animations
- Premium glass and gradient effects
- Automatic overflow protection

### Content Sections

| Section | Purpose |
|---|---|
| Header | Personal identity and primary navigation |
| About | Professional introduction and learning background |
| Projects | Portfolio project showcase |
| Skills | Technical skills and personal interests |
| Footer | Contact information and copyright |

---

## Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Semantic structure and accessible navigation |
| CSS3 | Layout, visual design, responsiveness, and effects |
| Google Fonts | Inter typeface |
| CSS Grid | Two-column project layout |
| Flexbox | Header and navigation alignment |
| CSS Variables | Centralized theme configuration |
| Media Queries | Tablet and mobile adaptations |

---

## Project Structure

```text
day-02/
├── index.html       # Semantic page structure and portfolio content
├── day-02.css       # Active stylesheet
├── advanced.css     # Advanced visual styling variant
├── ai.css           # Experimental AI-inspired styling variant
├── extreme.css      # Experimental premium styling variant
├── preview-desktop.png # Full-page desktop screenshot
├── preview-mobile.png  # Full-page mobile screenshot
└── README.md        # Project documentation
```

> `day-02.css` is the stylesheet currently loaded by `index.html`.

---

## Getting Started

### Prerequisites

- A modern browser
- Optional: VS Code Live Server extension

### Option 1 — Open Directly

1. Download or clone the repository.
2. Navigate to `day-02/`.
3. Open `index.html` in your browser.

### Option 2 — VS Code Live Server

1. Open the `day-02` folder in VS Code.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

---

## Styling Variants

Four CSS implementations are included:

| File | Purpose |
|---|---|
| `day-02.css` | Active, balanced portfolio theme |
| `advanced.css` | Advanced visual and interaction direction |
| `ai.css` | Neo-cyber, high-contrast visual experiment |
| `extreme.css` | Premium glassmorphism and immersive effects |

To switch the active theme, update the stylesheet reference in `index.html`:

```html
<link rel="stylesheet" href="advanced.css">
```

Available theme references:

- `day-02.css`
- `advanced.css`
- `ai.css`
- `extreme.css`

---

## Responsive Design

The active stylesheet adapts layouts for desktop, tablet, and mobile screens.

| Screen Size | Behavior |
|---|---|
| `> 900px` | Full-width header and two-column project grid |
| `≤ 900px` | Reduced spacing and navigation gap |
| `≤ 650px` | Stacked header, single-column projects, compact cards |
| `≤ 380px` | Extra-small typography and tighter spacing |

Core responsive techniques include:

- `clamp()` for fluid typography
- Percentage and viewport-based sizing
- CSS Grid with a single-column mobile fallback
- Flexible header and navigation alignment
- `overflow-x: hidden` for layout stability

---

## Accessibility

The implementation includes:

- Semantic HTML elements
- Visible `:focus-visible` outlines
- Smooth in-page anchor navigation
- Descriptive image alternative text
- `prefers-reduced-motion` support
- High-contrast default text and navigation states

For improved production accessibility, add:

- A skip-to-content link
- Page-level heading order review
- Real project images
- A functional contact link
- Meaningful link labels

---

## Customization

### Change the Theme

Update the color and visual variables at the top of `day-02.css`:

```css
:root {
    --primary: #6366f1;
    --secondary: #06b6d4;
    --accent: #a855f7;
    --radius: 20px;
}
```

### Update Portfolio Content

Edit personal details, navigation labels, project descriptions, skills, and contact information in `index.html`.

### Add Project Cards

Place a new card inside `#projects`:

```html
<article>
    <h3>Project Title</h3>
    <p>Project description.</p>
    <img src="project.jpg" alt="Project preview">
</article>
```

---

## Known Assets

The HTML references the following image files:

- `project.jpg`
- `calculator.jpg`

Those files are not currently present in the `day-02` folder. Add them before deployment or replace the image sources with valid paths.

---

## Roadmap

- [ ] Add real portfolio image assets
- [ ] Replace placeholder personal information
- [ ] Add a professional project portfolio
- [ ] Implement functional email and social links
- [ ] Add JavaScript interactions
- [ ] Add project source and live-demo links
- [ ] Improve SEO metadata
- [ ] Add Open Graph social preview metadata
- [ ] Validate HTML and CSS
- [ ] Deploy to GitHub Pages or Netlify

---

## Author

**Afnan Ahmed**

- Email: [afnanraisahmed@gmail.com](mailto:afnanraisahmed@gmail.com)
- Learning Portfolio: `Learning-Folder`

---

## License

This project is released for personal learning and educational use.
