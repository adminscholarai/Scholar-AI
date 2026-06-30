# QA Checklist

Verified in local browser preview:

- Landing page loads with no console errors.
- Account creation works.
- Onboarding opens and creates a personalized dashboard.
- Navigation is consistent across pages.
- Learn page starts an explanation.
- Source attribution appears on explanations.
- Another Explanation changes the teaching approach.
- Save Note persists a note.
- Knowledge Check generates exactly 3 MCQs.
- Knowledge Check result updates dashboard, progress, daily minutes, XP, and insights.
- Practice generates and completes a worksheet.
- Notes page displays saved notes.
- Progress page displays only stored activity.
- Settings can update preferences and unlock local admin access.
- Student navigation hides admin pages until role is granted.
- Admin Control Center loads curriculum, resources, students, and analytics tabs.
- Mobile viewport smoke check passed at 390px width with no horizontal overflow.

Remaining production validations after backend integration:

- Real Google OAuth.
- Server-side password hashing and reset flow.
- Gemini API calls and streaming.
- Backend PDF/DOCX text extraction.
- Database migrations and access-control tests.
- Hosted deployment smoke test.
