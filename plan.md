# Personal Portfolio Implementation Plan

Build a modern, responsive personal portfolio website using React, Tailwind CSS, and Lucide icons. The portfolio will showcase projects, skills, and experience with a clean, professional aesthetic.

## Scope Summary
- **Hero Section**: Engaging introduction with name, role, and call-to-action.
- **About Section**: Professional summary and key skills.
- **Projects Section**: Grid of portfolio items with descriptions, tech stacks, and links.
- **Experience/Education**: Timeline or list of professional background.
- **Contact Section**: Form and social media links.
- **Navigation**: Sticky header with smooth scroll links.
- **Footer**: Copyright and social icons.

## Non-Goals
- Server-side form handling (will use client-only logic or placeholders).
- Real-time database integration (all data will be hardcoded in a local constant file).

## Assumptions & Open Questions
- **Assumption**: A dark/light mode toggle is preferred for modern portfolios.
- **Assumption**: Generic placeholder data will be used for "About Me", "Projects", etc., which the user can easily edit.

## Affected Areas
- **Frontend**: New components for each section, layout management, and responsive styling.
- **Assets**: Use of Lucide-react icons for visual elements.

## Phases & Deliverables

### Phase 1: Foundation & Layout
- Create a data file `src/data/portfolio.ts` to hold all content.
- Update `App.tsx` with a main layout container.
- Implement a responsive `Navbar` component.
- **Owner**: frontend_engineer

### Phase 2: Hero & About Sections
- Build the `Hero` component with a striking visual layout.
- Build the `About` component with skill badges.
- **Owner**: frontend_engineer

### Phase 3: Projects & Experience
- Build a `ProjectCard` component and a `Projects` grid.
- Build an `Experience` timeline component.
- **Owner**: frontend_engineer

### Phase 4: Contact, Footer & Polishing
- Build a `Contact` section with a functional-looking form UI.
- Implement the `Footer`.
- Add smooth scroll behavior and fine-tune Tailwind transitions/animations.
- **Owner**: frontend_engineer

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the entire portfolio structure and UI.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Create a complete personal portfolio. 
- **Files:**
  - `src/data/portfolio.ts` (Data constants)
  - `src/components/Navbar.tsx`
  - `src/components/Hero.tsx`
  - `src/components/About.tsx`
  - `src/components/Projects.tsx`
  - `src/components/Experience.tsx`
  - `src/components/Contact.tsx`
  - `src/components/Footer.tsx`
  - `src/App.tsx` (Integration)
- **Depends on:** none
- **Acceptance criteria:**
  - Responsive layout (mobile/desktop).
  - All sections present: Hero, About, Projects, Experience, Contact, Footer.
  - Smooth scrolling between sections.
  - Clean, modern UI using Tailwind OKLCH variables.
  - No build errors.

**Do not dispatch:**
- quick_fix_engineer (not needed for the initial build)
- supabase_engineer (out of scope)
