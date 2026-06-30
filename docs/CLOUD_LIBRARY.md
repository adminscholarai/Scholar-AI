# ScholarAI Cloud PDF Library

This dashboard now supports the admin workflow for publishing books, PDFs, worksheets, and chapter resources by class, subject, and chapter.

## What works in the static preview

- Admins can add a school-wide catalog item with metadata.
- Admins can save resources as Draft or Published.
- Admins can paste public cloud PDF links individually or in bulk.
- Students only see Published admin resources for their class.
- Students can still keep private uploads in their own library.

## What is needed for real internet-wide access

A browser-only static app cannot store large PDFs for every student on the internet. For production, connect:

1. Authentication with roles, so only admins can upload.
2. A shared database table for resource metadata.
3. Cloud object storage for the PDF files.
4. Read rules that allow students to view published resources for their class.
5. Upload rules that allow only admins to add, replace, hide, or delete resources.

Gemini API is not required for PDF storage. Use Gemini for AI explanations after the resource catalog is available. Keep Gemini and storage service keys on the backend, never directly in public JavaScript.

## Recommended simple stack

Supabase is the fastest path for this version:

- Supabase Auth for student/admin login.
- Supabase Postgres table named `library_resources`.
- Supabase Storage bucket named `scholarai-public-library`.
- Row Level Security policies from `supabase-library.sql`.

## Resource metadata shape

```json
{
  "title": "NCERT Science Chapter 10 - Light",
  "class_level": "10",
  "subject": "Science",
  "chapter": "Light",
  "topic": "Refraction",
  "kind": "Textbook",
  "source_name": "NCERT",
  "format": "PDF",
  "storage_path": "10/science/light/ncert-light.pdf",
  "public_url": "https://.../ncert-light.pdf",
  "visibility": "public"
}
```

## Admin upload flow

1. Admin selects class, subject, chapter, resource type, and visibility.
2. Frontend requests a signed upload URL from the backend.
3. Browser uploads the PDF directly to storage.
4. Backend writes metadata to `library_resources`.
5. Students query only `visibility = 'public'` resources matching their class.

## Bulk upload

For many PDFs, upload the files to cloud storage first, then paste rows into the dashboard in this format:

```text
10 | Science | Light | NCERT Light Chapter | https://example.com/light.pdf | Textbook
10 | Mathematics | Triangles | Similarity Worksheet | https://example.com/triangles.pdf | Worksheet
```

The static preview stores these in the browser for evaluation. Production should write them to the shared database.
