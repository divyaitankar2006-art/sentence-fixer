# Sentence Fixer — Become a Sentence Detective!

An interactive, kid-friendly English learning adventure game built with **HTML, CSS, Vanilla JavaScript, and Vite**. Children play as **Detective Pip's** partner across **4 3D-styled worlds** and **20 unlocked levels** to fix broken sentences using capital letters, full stops (`.`), question marks (`?`), exclamation marks (`!`), apostrophes, commas, word order, and basic grammar.

## Features

- **4 3D-Styled Worlds & 20 Levels (All Unlocked from the Start)**:
  - **World 1 – Beginner Detectives (Levels 1–5)**: 3D Cartoon Village (`Capital Letter Challenge`, `Full Stop Adventure`, `Question Mark Mystery`, `Exclamation Mark Island`, `Basic Punctuation Challenge`)
  - **World 2 – Sentence Explorers (Levels 6–10)**: 3D Magical Forest (`Proper Noun Detective`, `Missing Punctuation`, `Sentence Scramble`, `Grammar Detective`, `Multiple Mistake Challenge`)
  - **World 3 – Grammar Masters (Levels 11–15)**: 3D Fantasy City (`Apostrophe Adventure`, `Comma Challenge`, `Sentence Builder`, `Mixed Grammar Mystery`, `Advanced Sentence Correction`)
  - **World 4 – Ultimate Detectives (Levels 16–20)**: 3D Detective Castle (`Tricky Capitalisation`, `Punctuation Puzzle`, `Find All Mistakes`, `Ultimate Sentence Challenge`, `GRAND SENTENCE DETECTIVE CHALLENGE`)
- **5 Interactive Gameplay Mechanics**:
  - Click & Select (spot and fix multiple mistakes in any order)
  - Drag & Drop (pointer + touch friendly)
  - Choose Punctuation (`.`, `?`, `!`)
  - Arrange Jumbled Words (Sentence Scramble & Sentence Builder)
  - Rewrite the Sentence (multi-mistake validation with remaining-mistake feedback)
- **Animated Mascot Assistant**: Detective Pip with 5 dynamic expressions (`happy`, `thinking`, `surprised`, `encouraging`, `excited`).
- **Sound Effects Engine**: Synthesized Web Audio SFX (clicks, chimes, star pops, celebrations) with a persistent Sound ON/OFF toggle and no background music.
- **Persistent Progress**: Saves stars (`0–60`), completed levels, and best scores in `localStorage`.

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
