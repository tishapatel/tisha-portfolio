# Tisha Patel — Vanilla & Espresso Portfolio

A starter React + Vite portfolio modeled after the vanilla-and-espresso design concept. Includes a responsive homepage, decorative code card, sample project visuals, About, resume-based skills, and Contact.

## Run locally

1. Install the current LTS version of Node.js from https://nodejs.org/
2. Unzip this folder.
3. Open the `tisha-portfolio` folder in VS Code.
4. Go to **Terminal → New Terminal**.
5. Run:

```bash
npm install
npm run dev
```

6. Open the local URL displayed in the terminal (usually `http://localhost:5173/`).

Stop the development server with Ctrl+C.

## Personalize before publishing

- Real email, LinkedIn and GitHub URLs from the uploaded resume are already filled in.
- The uploaded resume is included at `public/resume.pdf` and the Resume button opens it.
- `src/App.jsx`: Edit headings, descriptions, and the project URLs if you are allowed to share code.
- The Romance Language Identification and Web Chat Server preview graphics are illustrations, not actual screenshots. Both project cards link to on-page project details; add public repository links only with permission.
- Only share repository links if you own the code or have permission to share it.
- The site uses Tisha Patel’s name rather than an unregistered domain label.

## Production build

```bash
npm run build
npm run preview
```

## Deploy

Push this folder to a GitHub repository, then import the repository from https://vercel.com/new . Vercel detects Vite and uses `npm run build` to produce the `dist` folder.

## Design colours

- Ivory `#FAF9F6`
- Warm beige `#F3EDE6`
- Light taupe `#E9DFD3`
- Espresso `#513C30`
- Dark text `#292524`
