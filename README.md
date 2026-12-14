# Sentence Fixer — Become a Sentence Detective!

An interactive, kid-friendly English learning adventure game built with **HTML, CSS, Vanilla JavaScript, and Vite**. Children play as **Detective Pip's** partner across **3 worlds** and **15 levels** to fix broken sentences using capital letters, full stops (`.`), question marks (`?`), exclamation marks (`!`), apostrophes, commas, and basic grammar.

## Features

- **3 Distinct Worlds & 15 Levels** (with Boss Challenges on Levels 5, 10, and 15):
  - **World 1 – Beginner Detective Village** (Levels 1–5)
  - **World 2 – Mystery Adventure Forest** (Levels 6–10)
  - **World 3 – Master Detective Castle** (Levels 11–15)
- **4 Interactive Gameplay Mechanics**:
  - Click & Select (spot and fix multiple mistakes in any order)
  - Drag & Drop (pointer + touch friendly)
  - Choose Punctuation (`.`, `?`, `!`)
  - Rewrite the Sentence (multi-mistake validation with remaining-mistake hints)
- **Animated Mascot Assistant**: Detective Pip with 5 dynamic expressions (`happy`, `thinking`, `surprised`, `encouraging`, `excited`).
- **Built-in Web Audio Engine**: Synthesized cheerful background music and sound effects with persistent SFX/Music toggles.
- **Persistent Progress**: Saves unlocked levels, stars (`0–45`), and best scores in `localStorage`.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Vercel automatically detects **Vite** (configured in `vercel.json`):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
