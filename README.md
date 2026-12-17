# Akhil C J — Personal Portfolio

A responsive, single-page portfolio showcasing my software development work, technical skills, experience, education, and contact details.

**Live site:** [Open the portfolio](https://akhilcj22.github.io/portfolio/) <!-- Update this URL if the site is hosted elsewhere. -->

## Overview

The site is built with plain HTML, CSS, and JavaScript. It has no frontend framework or build step.

### Highlights

- **Profile and experience:** introduction, technical skills, work history, and education.
- **Project case studies:** interactive project details with image galleries, problem statements, features, and technology stacks.
- **Personalized appearance:** light/dark themes and selectable colour palettes.
- **Motion and navigation:** scroll progress, section-aware navigation, reveal effects, and an animated loading experience.
- **Contact options:** email, GitHub, and LinkedIn links.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Inter Tight and JetBrains Mono)

## Run locally

No package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/akhilcj22/portfolio.git
   cd portfolio
   ```

2. Start a local static server:
   ```bash
   python -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000).

You can also open `index.html` directly, but using a local server is recommended for consistent browser behaviour.

## Project structure

```text
.
├── assets/       # Portfolio illustrations and media
├── index.html    # Page content and metadata
├── style.css     # Layout, themes, responsive styles, and animations
└── script.js     # Navigation, theme controls, reveals, and project dialogs
```

## Quality checks

The GitHub Actions workflow runs on pushes and pull requests to `main`. It checks JavaScript syntax with Node.js and verifies that the core site files are present.

Run the JavaScript syntax check locally:

```bash
node --check script.js
```

## Customization

- Update page content and metadata in `index.html`.
- Adjust visual styles and theme tokens in `style.css`.
- Update interactive behaviour and project case studies in `script.js`.
- Keep referenced media inside `assets/` and verify paths before committing.

## Contact

- **GitHub:** [@akhilcj22](https://github.com/akhilcj22)
- **LinkedIn:** [akhilcj22](https://www.linkedin.com/in/akhilcj22)
- **Email:** [akhilcj2226@gmail.com](mailto:akhilcj2226@gmail.com)
