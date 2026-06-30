# AI Architecture

## Provider

Version 1 uses Google Gemini through a modular provider interface.

## Request Flow

1. Student selects subject, chapter, topic, mode, and question.
2. Context builder retrieves material in priority order:
   - administrator-uploaded curriculum resources
   - administrator-uploaded notes
   - student-uploaded learning resources
   - Gemini general knowledge when context is insufficient
3. Prompt composer adds CBSE class, subject, chapter, selected explanation mode, source policy, and safety rules.
4. Gemini generates a structured educational explanation.
5. Response formatter returns headings, bullets, steps, equations/tables when useful, and source attribution.
6. Student chooses Understood or Another Explanation.
7. Another Explanation sends previous answer fingerprints and asks for a genuinely different teaching strategy.
8. Understood triggers exactly 3 conceptual MCQs.
9. Results update learning insights, progress, XP, recent sessions, and weak/strong concepts.

## Prompt Requirements

- Never claim textbook certainty if curriculum material is unavailable.
- State the primary source used.
- Keep responses educational and concise.
- Do not behave like a general chatbot.
- Do not force revision.
- Use the student's preferred style as the default, not a lock.

## Gemini Adapter Shape

explain({ studentProfile, subject, chapter, topic, question, mode, retrievedContext, previousAnswer })
generateKnowledgeCheck({ subject, chapter, topic, explanation })
generateWorksheet({ subject, chapter, difficulty, count, types, retrievedContext })
rankSearch({ query, notes, sessions, resources, worksheets })


## Secure Gemini Runtime

The website now calls a private backend endpoint at `/api/gemini`. Netlify routes this to `/.netlify/functions/gemini`; Vercel uses `api/gemini.js`.

Do not place a Gemini API key in `app.js`, `index.html`, or any public browser file. Add it to the hosting provider as an environment variable named `GEMINI_API_KEY`. Optional model override: `GEMINI_MODEL`.

If the backend is not configured or the request fails, the app falls back to its local explanation engine so the learning flow still works.
