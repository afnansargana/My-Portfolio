# Project memory

## Product intent & audience

- Personal portfolio for Muhammad Afnan ("Afnan Sargana"), front-end web developer; audience: recruiters, clients, professional visitors.
- Skills: HTML, CSS, Tailwind, JavaScript, React, Redux Toolkit; BS CS student, semester 4, The Islamia University of Bahawalpur.
- Stack fixed: React + Vite + Tailwind + JavaScript, React Three Fiber + Three.js, Framer Motion, lucide-react; extra libraries only when necessary.

## Brand personality & voice

- "Vibe Coder" tagline element; developer-oriented personality with a cinematic, premium, "AI-era" feel — user repeatedly asks for a "wow" level of polish ("wah yr kia chz hai").
- User communicates in Roman Urdu/Hindi; responses are conversational and honest about technical limits.

## Visual design & UX direction

- Dark cinematic theme: frosted-glass navbar, glow accents, cyan lighting, floating geometry, reflective grid floor, mouse-follow effects.
- Direction change (current): replace the 3D walking character in the hero with the user's own photo as an interactive 3D-style photo card — mouse-driven tilt/rotation, layered depth, glow, floating/sway animation. Same photo also used as profile image in About section. Old 3D character to be removed.
- Photo-to-rigged-3D-human is not possible in this workflow; honest alternative offered: parallax/tilt depth effects simulating 3D.
- Photo asset has NOT yet been received — user asked to re-attach it (suspected failed upload). Build of photo card is blocked pending the image.
- Sections: Hero (interactive photo card replacing 3D), About (photo/profile + stats), Skills cards, Projects (managed), Education (glowing timeline), Contact form, Footer. Framer Motion scroll reveals, fully responsive with mobile menu.

## Decisions, constraints & rationale

- R3F v8 installed (React 18 compatible; latest R3F needs React 19).
- Projects fully CRUD-managed: "+ Add New Project" modal (title, description, screenshot upload, technologies, live URL, GitHub URL), Edit, Delete with confirmation; no page refresh.
- Persistence via browser localStorage; screenshots auto-compressed/resized on upload (no blob/object URLs); ~10–15 projects with images fit; capacity limits explained to user.
- No fake URLs: live/GitHub buttons show disabled "no link yet" state when missing; real URLs open in new tabs.
- Starter projects (NOVARA E-commerce, IUB Portal Clone, JavaScript Projects) are editable/deletable seeds.
- Content centralized in `src/data/content.ts`; the 3D component has a documented swap point — now intended for the photo-card replacement rather than a GLB.
- User expects working functionality, not visual-only buttons.

## Open questions & assumptions

- User's photo must be re-uploaded to chat before hero/About photo work can proceed.
- Whether localStorage capacity remains acceptable long-term or a backend (e.g. Supabase) will later be wanted for projects/images.
- Real project URLs/screenshots still to be supplied; social/contact links may need verification.
- Per `.bolt/prompt`: JSX/Tailwind/lucide-react only, `@/` alias; no extra UI packages beyond the approved 3D/animation libs.