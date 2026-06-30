# Deployment Guide

This folder is ready for static hosting. The simplest publish options are Netlify Drop, Vercel static project, Cloudflare Pages, or GitHub Pages.

Netlify Drop

1. Open https://app.netlify.com/drop in a browser.
2. Drag the scholarai folder onto the page.
3. Netlify will publish a live URL.
4. Add a custom domain in Site settings if needed.

Vercel

1. Create a new Vercel project.
2. Upload or import this folder.
3. Set the output directory to the project root because index.html is at the root.
4. Deploy.

GitHub Pages

1. Create a repository.
2. Commit the files in this folder.
3. Enable Pages from the repository settings.
4. Select the branch and root folder.

Production environment variables for the full backend version

GEMINI_API_KEY
DATABASE_URL
AUTH_SESSION_SECRET
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
STORAGE_BUCKET

Publishing note

I cannot publish to a live hosted URL from this environment without your hosting account authorization and network access. The files here are structured so the final upload step is straightforward once you choose the host.


## Public PDF Library

Publishing the static folder makes the website visible, but uploaded PDFs will not become shared across all students until a storage backend is connected. Use the Admin > Internet Setup checklist and the Supabase SQL file in this package to add a production library. Keep storage service keys and Gemini keys on the backend only.


## Gemini Setup

The included Netlify and Vercel functions call Gemini from the server side. In your hosting dashboard, add these environment variables:

```text
GEMINI_API_KEY=your_private_key
GEMINI_MODEL=gemini-3.5-flash
```

After setting the variable, redeploy the site. Do not commit real API keys to this folder or paste them into public JavaScript.


## Admin Auth Setup

The static preview reserves `adminscholarai@gmail.com` for the admin dashboard and lets you create the admin password locally. For production, create this admin user in your auth provider, verify the email through the provider, and assign the `admin` role on the server/database. Do not publish real passwords in JavaScript.
