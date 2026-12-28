# Recruiter-first portfolio redesign

This redesign preserves the existing React/FastAPI repository and its deployment workflow. It replaces the OS-style public landing page with an accessible, responsive portfolio, a curated project case study, verified academic and leadership information, and contact/résumé links.

- Public copy identifies Harshil as an engineering student, not an experienced AI engineer.
- Bug2Brief is the only completed project showcased. Its AI-assisted authorship and Harshil's direction, testing and debugging role are disclosed.
- Unfinished projects are not promoted or deleted. The public résumé omits private academic/contact details and avoids unverified rankings.
- All critical public content is bundled from the validated backend JSON with `python frontend/scripts/sync-public-content.py`. The frontend uses this snapshot immediately and only accepts CMS responses from the updated portfolio identity (`harshil-jain`). Contact falls back to an email draft when the service is unavailable.
- Existing admin features and legacy URLs remain intact; the new static public résumé and branding assets can be served directly by the frontend.
- Deploy frontend and backend together where practical. Check environment variables and deployment credentials in the existing hosting provider; do not commit secrets.

## Verification

From the repository root:

```sh
npm --prefix frontend ci --legacy-peer-deps
npm --prefix frontend run build
python -m pip install playwright
python -m playwright install chromium
python frontend/scripts/test-portfolio.py
```

The browser smoke test serves the built SPA locally, blocks the production API, and verifies navigation, theme switching, responsive layouts (1440, 390, 320 px), project filtering, case study, search, résumé PDF, detail pages and email fallback. Set `CHROMIUM_EXECUTABLE` to use an existing Chromium binary. Screenshots are saved in the temporary directory.
