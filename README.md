# Abhijith M — Personal Portfolio

Personal portfolio website of **Abhijith M**, an AI and Machine Learning Engineer based in Malappuram, Kerala, India.

## Overview

A minimalist, editorial-style static portfolio website showcasing Abhijith M's background, areas of interest in artificial intelligence and software engineering, selected project concepts, education, and contact information.

## Features

- **Responsive Layout**: Adapts cleanly across desktop, tablet, and mobile viewports.
- **Light & Dark Theme**: Toggleable color scheme persisted in `localStorage` (`abhijith-theme`).
- **Sticky Navigation**: Translucent header with backdrop blur and scroll-triggered border state.
- **Dynamic Project Rendering**: Project entries populated from structured data in `js/main.js`.
- **Accessibility**: Semantic HTML landmarks, keyboard focus-visible outlines, ARIA labels, and `prefers-reduced-motion` support.
- **Zero Dependencies**: Pure HTML5, CSS3, and vanilla JavaScript with no external build tools or frameworks.

## Technology Stack

- **Markup**: HTML5
- **Styling**: CSS3 (Custom Properties, Grid, Flexbox, Media Queries)
- **Scripting**: Vanilla JavaScript (ES6+)

## Folder Structure

```text
abhijith-portfolio/
├── index.html
├── assets/
│   ├── images/
│   ├── certificates/
│   └── resume/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── README.md
└── .gitignore
```

## Local Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/abhijith-portfolio.git
   cd abhijith-portfolio
   ```

2. Open the site locally using any static file server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser (or open `index.html` directly).

## Deployment

Since this is a static website with no build step, it can be deployed directly to any static hosting provider:

- **GitHub Pages**:
  1. Go to repository **Settings → Pages**.
  2. Under **Build and deployment**, select **Deploy from a branch**.
  3. Choose the `main` branch and `/ (root)` folder, then click **Save**.
- **Vercel / Netlify / Cloudflare Pages**:
  1. Import the `abhijith-portfolio` GitHub repository.
  2. Leave the build command empty and set the publish/output directory to `.` (root).
  3. Deploy.

## Author

**Abhijith M**  
AI Engineer · Malappuram, Kerala, India
