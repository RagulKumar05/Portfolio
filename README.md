# Ragul Kumar H — Interactive 3D Developer Portfolio

A minimal, responsive, interactive 3D static developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks or build step required).

## Project Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile.jpg
│   └── resume/
│       └── Ragul_Kumar_Resume.pdf
├── vercel.json
├── .gitignore
└── README.md
```

## Features

- **Interactive 3D Section Transitions:** Each navigation item transitions into its own dedicated full-screen 3D space with zoom-in, depth (`translate3d` / `perspective`), and fade transitions over a consistent sky-blue 3D spatial backdrop.
- **URL Routing & Browser History:** Every section is independently addressable via URL (`#/`, `#/about`, `#/skills`, `#/projects`, `#/education`, `#/professional-development`, `#/contact`, plus clean paths `/about`, `/skills`, `/projects`, `/education`, `/professional-development`, `/contact` on Vercel via `vercel.json`) with full browser Back and Forward button support.
- **Persistent Navigation & Home/Back Controls:** Sticky top navigation bar plus clear `Back` and `Home` controls inside every non-Home space, along with mobile hamburger navigation.
- **Distinct Section Environments:**
  - **Home (`#/`)**: 3D spatial hub with profile frame, summary, CTAs, social links, and quick-jump space dock
  - **About Me (`#/about`)**: Split 3D panel with professional summary, education overview, and languages
  - **Skills (`#/skills`)**: Interactive category-filtered 3D skills matrix
  - **Projects (`#/projects`)**: Interactive 3D project deck for REWISE, SolarFlareAI, and Helmet Violation Detection System
  - **Education (`#/education`)**: 3D academic pathway cards
  - **Professional Development (`#/professional-development`)**: Fellowship, workshop, and languages showcase
  - **Contact (`#/contact`)**: Clickable Email (with copy button), LinkedIn, GitHub, and footer attribution
- **Resume Integration:** Original PDF at `assets/resume/Ragul_Kumar_Resume.pdf` downloadable from both the sticky navigation bar and the Home screen.

## Profile Photo

Your profile photograph is stored at `assets/images/profile.jpg`. Replace it anytime while keeping the filename `profile.jpg`.

## Local Preview

```bash
python3 -m http.server 8473
```

Then open `http://localhost:8473` in your browser.

## Deploying to Vercel via GitHub

1. Push the `portfolio` folder to a GitHub repository (make sure `assets/resume/Ragul_Kumar_Resume.pdf`, `assets/images/profile.jpg`, and `vercel.json` are included).
2. In [Vercel](https://vercel.com), click **Add New... -> Project** and import your GitHub repository.
3. Keep **Framework Preset** as **Other** with empty Build Command and Output Directory.
4. Click **Deploy**, then test all 3D routes, browser Back/Forward navigation, mobile responsiveness, and both **Download Resume** buttons.
