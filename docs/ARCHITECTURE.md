# ScholarAI Architecture

## Product Boundary

ScholarAI v1 is a student-first CBSE learning platform for Classes 9-12. The student always chooses what to study. Recommendations are optional, and all progress is derived from stored activity.

## Current Deliverable

This deliverable is a static single-page app that runs immediately in a browser. It includes a local data adapter using browser storage so the product surface can be used and evaluated without backend setup.

## Production Modules

- Frontend app: responsive SPA, shared navigation, forms, dashboards, learning workflows, admin surface.
- Authentication service: email/password, Google OAuth, session persistence, password reset, secure logout.
- User/profile service: onboarding, settings, class, subjects, study goal, learning style.
- Learning service: study sessions, recent five-session memory, knowledge checks, source attribution.
- AI service: Gemini provider adapter plus retrieval context builder.
- Notes service: saved explanations organized by subject, chapter, and question.
- Practice service: worksheet generation, attempts, scoring, and progress updates.
- Resource service: upload, processing, text extraction, indexing, curriculum tagging, PDF reader support.
- Progress service: daily minutes, XP, achievements, weak/strong concepts, insights.
- Social service: friend requests, friends-only leaderboards.
- Admin service: curriculum, resources, student account status, aggregate analytics.

## Frontend Structure

- index.html: app shell entry.
- styles.css: complete responsive dark-theme design system.
- app.js: local implementation of routes, state, events, auth simulation, learning flows, admin tools, and persistence.
- assets/: brand mark and product visual.
- docs/: deployment and policy documents.

## Backend Replacement Strategy

Every browser-storage operation should become an API call in production. Keep the UI components and replace persistence boundaries first:

1. authAdapter: sign up, sign in, Google OAuth, reset password, logout, session refresh.
2. studentAdapter: onboarding, settings, dashboard widgets.
3. learningAdapter: sessions, knowledge checks, notes, insights.
4. resourceAdapter: uploads, processing status, resource search, PDF access.
5. adminAdapter: curriculum, resource management, student management, analytics.

## Role Security

The current static app hides admin navigation unless the local role is admin. Production must enforce role-based access server-side on every admin API and must never rely only on client navigation.
