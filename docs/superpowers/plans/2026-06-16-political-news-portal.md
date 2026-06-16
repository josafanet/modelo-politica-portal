# Political News Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a faithful React/Vite campaign news portal for the fictional conservative candidate Eduardo Martins 2210, with no red in the visual palette.

**Architecture:** A static React single-page portal composed from focused presentational components and a single campaign data module. Styling lives in one CSS file to closely control the reference-like layout, palette, spacing, and responsive behavior.

**Tech Stack:** React, Vite, Vitest, React DOM server rendering for tests, CSS.

---

### Task 1: Project Scaffold And Test Harness

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.js`
- Create: `src/main.jsx`
- Create: `src/App.test.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/App.test.jsx` with assertions for the identity, reference-like sections, and no-red stylesheet policy.

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm run test -- --run`

Expected: FAIL because dependencies and/or `src/App.jsx` do not exist yet.

- [ ] **Step 3: Create package and Vite entry files**

Create the package scripts, Vite config, root HTML, and React entry point.

- [ ] **Step 4: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

### Task 2: Campaign Data And Components

**Files:**
- Create: `src/data/campaign.js`
- Create: `src/App.jsx`
- Create: `src/components/Header.jsx`
- Create: `src/components/NavBar.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/CTAButtons.jsx`
- Create: `src/components/Sidebar.jsx`
- Create: `src/components/NewsSection.jsx`
- Create: `src/components/PhotoGrid.jsx`
- Create: `src/components/Footer.jsx`

- [ ] **Step 1: Add campaign data**

Add fictional identity, navigation, CTA, event, news, support, and photo data.

- [ ] **Step 2: Add presentational components**

Create each component with semantic HTML and class names matching the CSS architecture.

- [ ] **Step 3: Compose the app**

Render header, navigation, hero, CTA row, main portal columns, and footer.

- [ ] **Step 4: Run tests**

Run: `npm run test -- --run`

Expected: PASS for content and no-red checks.

### Task 3: Reference-Faithful Styling

**Files:**
- Create: `src/styles.css`

- [ ] **Step 1: Implement desktop layout**

Add the dark blue header/footer, light boxed nav, large hero, CTA row, three-column portal body, cards, news, banner, and gallery grid.

- [ ] **Step 2: Implement mobile layout**

Stack the content, preserve nav access with horizontal scroll, and keep text readable without overlap.

- [ ] **Step 3: Re-run tests**

Run: `npm run test -- --run`

Expected: PASS, including forbidden red checks.

### Task 4: Build And Visual Verification

**Files:**
- Verify: all project files.

- [ ] **Step 1: Build production assets**

Run: `npm run build`

Expected: PASS and `dist/` generated.

- [ ] **Step 2: Start local preview**

Run: `npm run dev -- --host 127.0.0.1`

Expected: Vite serves the app locally.

- [ ] **Step 3: Inspect in browser**

Open the local URL and verify the page visually follows the supplied reference: header, nav, hero, CTA row, sidebars, news grid, photo grid, footer, and no red accents.

## Self-Review

- Spec coverage: the plan includes React/Vite scaffold, fictional campaign content, reference-faithful layout, no-red enforcement, testing, build, and visual verification.
- Placeholder scan: no TBD/TODO/fill-later language remains.
- Type consistency: component and data module names match the proposed architecture.
