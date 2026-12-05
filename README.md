# Typerekha

A free, local-first practice workspace for typing, language input, mouse control and school/exam preparation. Built for learners worldwide, with practical routes for Indian typing and recruitment-exam preparation.

## What visitors can do

- Take timed typing tests and review WPM, CPM and accuracy.
- Practise without a timer using words, sentences, paragraphs, numbers, punctuation or custom text.
- Follow typing lessons and use focused typing games.
- Practise English, Hindi and other Unicode language input workflows.
- Build pointer control through mouse practice.
- Solve class-wise exam-practice questions, check answers and read explanations.
- Review local result history and export a JSON backup.
- Read keyboard setup, typing-speed, accessibility and help guides.

## Product principles

- No mandatory registration for core tools.
- Typing text is processed in the browser during ordinary practice.
- Session summaries and preferences are stored in local browser storage on the device.
- This release does not provide cloud profiles or cross-device history synchronisation.
- Exam pages are independent learning simulations, not official examination software.
- Hindi and other language input depends on the keyboard or IME configured on the visitor's device.
- Practice measurements are learning aids, not certified examination scores.

## Routes, SEO and navigation

The `site-routes.json` registry is the source of truth for public routes, titles and descriptions. The build-time sitemap generator uses this registry for the XML sitemap. The `/sitemap` page provides a human-readable directory of the same routes. Route-level metadata is updated during navigation.

The desktop navigation keeps its existing pill links. The Menu button opens a full-height, layered GSAP reveal with staggered links and resources. It supports Escape to close and respects the reduced-motion preference.

## Stack

- React + TypeScript + Vite
- React Router
- GSAP for motion
- Cloudflare Pages
- Client-side typing engine and local session history

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```


## Expanded exam and challenge campaigns

- Classwise practice offers class 1–12 selection, class-specific subject lists, guided chapter/topic choices and saved learner-authored multiple-choice questions.
- During a live exam, a wider side workspace provides a drawing board and persistent written notes for formulas and working.
- The typing game zone includes 20 distinct mechanics with 50 progressive levels each.
- The mouse game zone includes 10 pointer-control mechanics with 50 progressive levels each.
- Each campaign saves its own progress locally. The shared Reset run control clears campaign progress as well as the shared run level.
- These are original practice activities. Chapter indexes are guided topic maps and should be checked against the learner's current school-board textbook edition.

## Production deployment

Production site: https://typerekha.pages.dev
