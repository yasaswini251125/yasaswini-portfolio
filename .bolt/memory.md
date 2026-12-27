# Project memory

## Product intent & audience

- Personal developer portfolio (single-page, React + Vite) built from the user's resume, targeting internship and job applications.
- Sections: Hero, About, Education (timeline), Skills, Projects, Certifications, Contact, Footer.
- Strict accuracy rule: only resume-sourced content; use explicit placeholders where data is missing — no invented details.

## Brand personality & voice

- Premium, modern software-developer aesthetic; professional tone suitable for recruiters/hiring managers.
- Impressive but concise self-introduction style.

## Visual design & UX direction

- Dark navy/black background with blue and purple accent palette.
- Typography: Inter or Poppins (clean sans-serif).
- Framer Motion transitions: fade-ins on scroll, animated hero intro, subtle hover effects on cards; deliberately restrained.
- Smooth scrolling; working anchor navigation including mobile nav; responsive across mobile/tablet/desktop.
- Components: project cards with screenshots/GitHub links, skills with icons, badge-style certification cards, timeline for education.
- Social links (LinkedIn, GitHub) appear consistently as clickable lucide icons in hero, contact section, and footer, opening in new tabs.

## Decisions, constraints & rationale

- Stack: React + Tailwind CSS + JavaScript; Framer Motion is the one permitted extra dependency.
- Contact form currently opens a prepared email draft; structured to accept EmailJS integration later.
- Resume download button provided (file sourced from resume asset).
- TypeScript easing typing tightened to satisfy build checks; production build and checks pass.
- Social profile URLs (LinkedIn and GitHub, user-supplied) now wired into hero, contact, and footer with `target="_blank"`.

## Open questions & assumptions

- Profile photo and resume content details (projects, certs, education) may need updating if the user provides newer material.
- EmailJS credentials/service not yet integrated; form is wired for it.
- Hero location previously placeholder — verify if still outstanding.