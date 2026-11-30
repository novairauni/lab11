# Lab 11 — Developer Profiles

**Course:** CS-301L Full Stack Web Development (Lab)  
**Project:** `lab11-profiles`  
**Stack:** JavaScript, React, JSX, Vite, CSS Modules  
**Purpose:** Demonstrate React fundamentals, functional components, props, JSX expressions, scoped styling and responsive layout. No state or API calls are used, as required.

## Before submission

1. Open `src/components/AboutMe.jsx` and replace `Your Name` with your own name.
2. Confirm the department and semester values are correct for you.
3. Run the application and capture the genuine screenshots listed in `screenshots/SCREENSHOT-CHECKLIST.md`.
4. Install the React Developer Tools browser extension and capture its Components tab.

## Requirements implemented

- Vite + React JavaScript project named `lab11-profiles`; document title is **Developer Profiles**.
- About Me demonstrates variables in JSX, a function call, a calculation, date generated outside the component, time-based ternary, logical AND conditional, `map()` with keys, Fragment, `className`, JSX comment and an inline style object with camelCase properties.
- Functional components: `Header`, `Footer`, `ProfileCard`, `SkillList`, `ProfileList`; additional focused components are `AboutMe` and `SkillBadge`.
- Five profile objects in `src/data/profiles.js`; stable `id` keys; destructured props; defaults for `isAvailable` and `skills`; one profile intentionally omits `skills`; empty skills message; `children` example; `onContact` callback and alert.
- Global reset/font/background in `src/index.css`; CSS Modules for Header, ProfileCard and ProfileList; conditional availability classes; hover and focus pseudo-classes; reusable inline-styled SkillBadge; level bar width uses `${level}%`.
- Responsive CSS Grid uses `repeat(auto-fit, minmax(...))`; mobile media queries are included.
- `.gitignore` excludes `node_modules/` and `dist/`.

## Run locally

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite (normally `http://localhost:5173/`). Stop the server with `Ctrl + C`.

## Production build and preview

```bash
npm run build
npm run preview
```

Open the preview URL printed by Vite (normally `http://localhost:4173/`). Keep the preview terminal running while taking the screenshot. Stop it with `Ctrl + C`.

Optional static checks:

```bash
npm run lint
```

## Component tree

```text
App
├── Header
├── AboutMe
└── ProfileList
    └── ProfileCard (one per developer; 5 total)
        └── SkillList
            └── SkillBadge (one per skill)
└── Footer
```

`ProfileList` maps the profiles array and supplies `key={profile.id}`. The first card receives a child paragraph (`Mentor of the month`). `App` passes the same `onContact` function to each card through `ProfileList`.

## Reflection questions

### 1. What is JSX, and why can the browser not run it directly?
JSX is a JavaScript syntax extension that lets us describe UI with HTML-like tags. Browsers do not understand JSX syntax directly, so Vite transforms it into JavaScript during development and build.

### 2. Why must a component start with a capital letter, and why can it return only one root element?
Capital letters tell JSX that a tag refers to a custom React component rather than a built-in HTML element. A component must return one root value; a Fragment (`<>...</>`) groups multiple elements without adding an extra DOM node.

### 3. What is the difference between a prop and a normal variable? Why must a component never change its props?
A prop is input passed by a parent component, while a normal variable is declared inside a function or module. Props are read-only because changing them breaks predictable one-way data flow; a parent should pass new values instead.

### 4. Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?
A key helps React identify which list item was added, removed or changed. An array index can point to a different item after reordering, so a stable unique ID is a better key.

### 5. When would you choose a CSS Module, and when an inline style?
A CSS Module is best for reusable component styling, responsive rules, pseudo-classes and scoped class names. Inline styles are useful for small dynamic values calculated from props, such as a skill badge colour or progress-bar width.

## React DevTools and browser checks

1. Install **React Developer Tools** in Chrome or Edge from the browser extension store.
2. Open the running page, press `F12`, and select the **Components** tab. Expand the tree and capture it.
3. Select a profile card in Components to inspect its props (`name`, `role`, `level`, `isAvailable`, `skills`, `email`).
4. In **Elements**, inspect a profile card and observe a generated CSS Module class (its name is not a plain global class).
5. Click a **Contact** button. The browser alert should say `Contacting <developer name>`.
6. Use device toolbar (`Ctrl + Shift + M`) to capture a narrow mobile viewport, then switch back to desktop width.

## Git submission

From the root of your existing repository, copy this project folder into `lab11/` (or rename this folder to `lab11`), then run:

```bash
git add lab11
git commit -m "Lab 11 - React basics"
git push
```

Do not add `node_modules/` or `dist/`. They are ignored by `.gitignore`.
