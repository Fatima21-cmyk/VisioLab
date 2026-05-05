# Science Lab Assistant — React + Vite + Supabase

Interactive virtual science laboratory with login, progress tracking, and animated experiments.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Setup Supabase database
- Go to your Supabase project → SQL Editor → New Query
- Paste and run the contents of `supabase_setup.sql`

### 3. Run development server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### 4. Build for production
```bash
npm run build
```

---

## Project Structure

```
science-lab/
├── index.html
├── vite.config.js
├── package.json
├── supabase_setup.sql        ← Run in Supabase SQL Editor first
│
└── src/
    ├── main.jsx              ← Entry point
    ├── App.jsx               ← Auth routing
    ├── index.css             ← Global styles + CSS variables
    │
    ├── lib/
    │   └── supabase.js       ← Supabase client
    │
    ├── hooks/
    │   ├── useAuth.js        ← Login / signup / signout
    │   └── useProgress.js    ← Student progress tracking
    │
    ├── pages/
    │   ├── AuthPage.jsx      ← Login + Signup page
    │   └── Dashboard.jsx     ← Main app after login
    │
    └── components/
        ├── layout/
        │   └── Navbar.jsx    ← Top navigation + search + user menu
        └── experiments/
            ├── ChemDemo.jsx        ← 4 chemical reactions
            ├── CellMorphology.jsx  ← 3D cell + Wikipedia image
            └── Photosynthesis.jsx  ← Chloroplast animation
```

---

## Features

- **Auth** — Email/password login and signup via Supabase Auth
- **Progress tracking** — Each experiment marked complete, saved to Supabase
- **4 Chemical reactions** — Chemical Chameleon, Iodine Clock, Elephant Toothpaste, Bleach Flower
- **3D Cell viewer** — Animal & plant cell canvas + live Wikipedia image
- **Photosynthesis** — Animated chloroplast with light/water/CO₂ sliders
- **Search** — Global search bar in navbar

---

## Tech Stack

| | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Animations | Canvas 2D API + SVG + CSS |
| Fonts | Space Grotesk + DM Mono |
