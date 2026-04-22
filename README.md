# Fatma Mohammed — Portfolio

A professional, scalable portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.
Features a modern **blue palette** with full **dark / light mode** toggle.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

To build for production:
```bash
npm run build
npm start
```

---

## ✏️ How to Edit Your Data

**All your personal content lives in one file:**

```
data.ts   ← Edit EVERYTHING here
```

### Change your name, email, socials
```ts
// data.ts → PERSON object
export const PERSON = {
  firstName:  'Fatma',
  lastName:   'Mohammed',
  email:      'fatema555ge@gmail.com',
  github:     'https://github.com/yourhandle',
  linkedin:   'https://linkedin.com/in/yourhandle',
  // ...
}
```

### Add / edit projects
```ts
// data.ts → PROJECTS array
export const PROJECTS = [
  {
    title:    'My New Project',
    subtitle: 'Short subtitle',
    desc:     'What it does...',
    stack:    ['React', 'Node.js'],
    badge:    'Production',   // AI-Powered | Production | Live Product | Open Source | Portfolio | Client
    github:   'https://github.com/...',
    live:     'https://...',
    featured: true,           // true = large card, false = small card
  },
  // ...
]
```

### Add / edit experience
```ts
// data.ts → EXPERIENCES array
export const EXPERIENCES = [
  {
    role:        'Senior Engineer',
    company:     'Company Name',
    period:      'Jan 2023 — Present',
    type:        'Freelance',   // Freelance | Contract | Full-time
    color:       '#3B82F6',     // dot color on the timeline
    achievements: ['Did X', 'Did Y'],
    stack:       ['React', 'Node.js'],
  },
]
```

### Add / edit courses
```ts
// data.ts → COURSES array
export const COURSES = [
  {
    title:    'My Course Title',
    platform: 'Udemy',
    students: '500+',
    rating:   '4.8',
    duration: '20 hours',
    url:      'https://udemy.com/...',
  },
]
```

---

## 📁 Project Structure

```
fatma-portfolio/
├── data.ts                  ← ✏️  ALL YOUR CONTENT LIVES HERE
│
├── components/
│   ├── Navbar.tsx           — sticky nav + dark/light toggle button
│   ├── Hero.tsx             — typewriter + animated code card
│   ├── About.tsx            — bio + trait cards
│   ├── Skills.tsx           — skill groups + AI tools spotlight
│   ├── Projects.tsx         — featured + other project cards
│   ├── Experience.tsx       — vertical timeline
│   ├── Teaching.tsx         — course cards + mentorship CTA
│   ├── Contact.tsx          — email copy + contact form
│   ├── Footer.tsx           — initials + copyright
│   └── SectionLabel.tsx     — reusable section header
│
├── pages/
│   ├── _app.tsx             — global layout + theme init
│   └── index.tsx            — assembles all sections
│
├── styles/
│   └── globals.css          — CSS variables (blue palette), base styles
│
├── tailwind.config.js       — Tailwind theme (colors, fonts, animations)
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🎨 Changing Colors

All colors are CSS variables in `styles/globals.css`:

```css
/* Dark mode */
html {
  --accent:   #3B82F6;   /* main blue */
  --accent2:  #60A5FA;   /* lighter blue */
  --cyan:     #22D3EE;   /* cyan highlight */
  --bg:       #060B18;   /* page background */
}

/* Light mode */
html.light {
  --accent:   #2563EB;
  --bg:       #F0F6FF;
}
```

---

## 🌙 Dark / Light Mode

The theme toggle button is in the **Navbar** (top right, sun/moon icon).
- Preference is saved to `localStorage` — persists on reload.
- Toggled by adding/removing the `light` class on `<html>`.

---

## 🔧 Tech Stack

| Layer       | Tech                          |
|-------------|-------------------------------|
| Framework   | Next.js 14 + TypeScript       |
| Styling     | Tailwind CSS + CSS Variables  |
| Fonts       | Syne · DM Sans · JetBrains Mono |
| Icons       | Lucide React                  |
| Animations  | CSS keyframes (Tailwind)      |
| Deploy      | Vercel (recommended)          |

---

## ☁️ Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or push to GitHub and connect at [vercel.com](https://vercel.com).
