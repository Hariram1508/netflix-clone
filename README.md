# Netflix Clone

A responsive, frontend-only Netflix-style streaming UI built with **React**, **Tailwind CSS**, and **JavaScript**, with a modern light theme, smooth animations, client-side routing, and mock data.

## Features

- Light, modern design with Netflix-red accents
- Responsive layout for mobile, tablet, and desktop
- Animated hero section and fade-in transitions
- Horizontal scrolling movie rows with snap scrolling
- Hover effects on movie cards
- Browse page with genre filters and live title search
- Title detail page with "similar titles" row
- Mobile hamburger menu
- Respects `prefers-reduced-motion`
- No backend and no API keys required (mock data in `src/data.js`)

## Tech Stack

- React 18 and Vite
- React Router v6
- Tailwind CSS v3

## Project Structure

```
netflix-clone/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── MovieRow.jsx
│   │   └── MovieCard.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Browse.jsx
│   │   └── Details.jsx
│   ├── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── vercel.json
└── README.md
```

## Getting Started

**Requirements:** Node.js 18 or later and npm.

```bash
cd netflix-clone
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To create a production build:

```bash
npm run build
npm run preview
```

## Customizing

- **Titles and images:** edit `src/data.js`. Each movie uses `colors` for its gradient poster. To use real posters, add an `image` URL field and render it in `MovieCard.jsx`.
- **Brand color:** change `brand` in `tailwind.config.js`.
- **Animations:** the `fadeUp` keyframe lives in `tailwind.config.js`.

## Deploy to GitHub

1. Create a new repository on GitHub (for example, `netflix-clone`). Do not add a README or .gitignore there, since this project already includes them.
2. In the project folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Netflix clone"
git branch -M main
git remote add origin https://github.com/<your-username>/netflix-clone.git
git push -u origin main
```

## Deploy to Vercel

**Option A: Vercel dashboard (recommended)**

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project** and import the `netflix-clone` repository.
3. Vercel detects Vite automatically. Confirm these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Your site will be live at a `*.vercel.app` URL within about a minute.

`vercel.json` contains a rewrite rule so that deep links such as `/title/3` work after a refresh.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

Every push to `main` on GitHub triggers an automatic redeploy.

## License

For learning and portfolio use. Netflix is a trademark of Netflix, Inc. This project is not affiliated with Netflix.
