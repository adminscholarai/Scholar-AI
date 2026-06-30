# ScholarAI v1.0

ScholarAI is a deployable static implementation of the requested CBSE learning platform. It includes landing, authentication flows, onboarding, student dashboard customization, AI tutor workflow, explanation modes, knowledge checks, notes, practice worksheets, library uploads, PDF preview, bookmarks, progress, achievements, friends, friends-only leaderboard, profile, settings, and an administrator control center.

Open index.html in a browser to run it locally. All preview data is stored in browser localStorage. New accounts start empty and dashboard values are calculated only from actions taken in the app.

Production architecture

Frontend: responsive single-page web app.
Backend: replace localStorage with API modules for users, sessions, notes, worksheets, resources, friends, analytics, and admin operations.
Authentication: replace the local auth adapter with secure email/password and Google OAuth. Store password hashes only on the server.
Database: normalized tables for users, profiles, subjects, chapters, topics, study sessions, knowledge checks, notes, worksheets, resources, bookmarks, XP, achievements, friends, friend requests, and admin analytics.
AI: replace the local explanation scaffold with a Gemini service. Retrieval order should be administrator curriculum resources, administrator notes, student resources, then Gemini general knowledge. Every explanation should return source attribution.
Files: move PDF/DOCX/TXT processing to a backend worker that extracts text, indexes content, associates it with class/subject/chapter/topic, and stores files securely.
Security: enforce role-based permissions server-side. Student accounts must never be able to reach admin routes by changing client state.

Admin access in local preview

Use the sign-in screen option Create admin account. The reserved admin email is adminscholarai@gmail.com. Enter setup code SCHOLARAI-ADMIN and choose the admin password inside the app. The old Settings code remains as a local backup only. Production must replace this with server-side role assignment.


## Admin PDF Library Upgrade

The Control Center now includes a PDF Library tab where admins can publish school-wide books, chapter PDFs, worksheets, previous year papers, and teacher notes by class, subject, and chapter. Admins can save resources as drafts, publish them to students, add direct cloud PDF links, and bulk-import many chapter links at once.

Students see published admin resources in their Library as School library items, while their own uploads remain private.

For real internet-wide PDF access, connect a shared storage/database backend. See `docs/CLOUD_LIBRARY.md` and `docs/supabase-library.sql`. A Gemini API key is useful for AI explanations, but PDF sharing needs cloud storage such as Supabase Storage, Firebase Storage, S3, or Cloudflare R2.


## Gemini Backend

ScholarAI now includes a secure Gemini proxy for Netlify and Vercel. Add `GEMINI_API_KEY` as a private environment variable in the hosting dashboard. The key is intentionally not stored in this package.

Files added:

- `server/gemini-core.js`
- `api/gemini.js`
- `netlify/functions/gemini.js`
- `.env.example`


## Admin Account Setup

Reserved admin email: `adminscholarai@gmail.com`

From the sign-in screen, choose **Create admin account**, enter setup code `SCHOLARAI-ADMIN`, and choose the admin password in the app. Do not hard-code real Gmail passwords into public site files.
