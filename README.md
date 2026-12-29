<div align="center">

# Harshil/OS

### A recruiter-first engineering portfolio · Version 2.0.1

Personal portfolio of **Harshil Jain** — B.Tech ECE, LNMIIT Jaipur (Class of 2028), developing skills in AI engineering and software development.

[**Visit the live portfolio**](https://harshiljain.online) · [View résumé & research CV](https://www.harshiljain.online/resume) · [Release v2.0.1](https://github.com/harshiljain2911/Harshil-OS/releases/tag/v2.0.1)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)
![Version](https://img.shields.io/badge/version-2.0.1-0d9488)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

</div>

[![Harshil/OS v2.0.1 homepage in dark mode](screenshots/v2.0.1/home-dark.jpg)](https://harshiljain.online)

## What's new in v2.0

Released December 28, 2026, v2 replaces the original operating-system-inspired public interface with a minimal, responsive experience designed for internship and research applications.

- **Clear introduction:** graduation year, current focus, internship availability and quick links.
- **Light and dark themes:** a consistent, teal-accented design across the public portfolio.
- **Honest project presentation:** a dedicated Bug2Brief case study documenting its purpose, architecture, my role in AI-assisted development, testing and debugging, and its prototype status.
- **Education, leadership and learning:** separate pages for academic background, experience, and skills being practised or planned.
- **Two downloadable documents:** a one-page software/AI résumé and a research-focused CV.
- **Resilient public pages:** a validated content snapshot and email fallback keep the essential portfolio useful when the backend is unavailable.

**v2.0.1** restores the original abstract engineering illustration on the homepage and places the professional portrait on About and Contact instead.

## Current screenshots

Captured directly from the deployed website on December 29, 2026.

| Homepage — light theme | About — portrait and profile |
| :--- | :--- |
| [![Light theme](screenshots/v2.0.1/home-light.jpg)](https://www.harshiljain.online/) | [![About page](screenshots/v2.0.1/about.jpg)](https://www.harshiljain.online/about) |
| **Bug2Brief case study** | **Résumé and research CV** |
| [![Bug2Brief project case study](screenshots/v2.0.1/bug2brief-case-study.jpg)](https://www.harshiljain.online/projects/bug2brief) | [![Résumé and research CV](screenshots/v2.0.1/resume.jpg)](https://www.harshiljain.online/resume) |

The original v1 screenshots remain in [`screenshots/`](screenshots) for historical reference. They are not representative of the current public UI.

## Architecture

The repository retains the full-stack foundation from v1 while v2 focuses on the public visitor experience.

```
React frontend (Vercel)
  ├─ public portfolio pages and documents
  ├─ validated fallback content snapshot
  └─ optional API requests
           │
           ▼
FastAPI backend
  ├─ Pydantic-validated JSON content
  ├─ admin/content APIs
  ├─ optional grounded AI assistant and provider fallback
  └─ optional contact delivery and GitHub integration
```

| Layer | Technology |
| :--- | :--- |
| Frontend | React 19, React Router, Tailwind CSS, Framer Motion, TanStack Query, CRACO |
| Backend | FastAPI, Pydantic, Uvicorn, HTTPX |
| Optional integrations | AI providers, Resend, GitHub REST API, MongoDB |
| Public deployment | Vercel · [harshiljain.online](https://harshiljain.online) |

The public pages and résumé PDFs are deployed. Backend-dependent features require a configured and available service; they are not prerequisites for browsing the portfolio. No provider keys are required for the fallback public experience.

## Run locally

Clone the repository:

```bash
git clone https://github.com/harshiljain2911/Harshil-OS.git
cd Harshil-OS
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Open `http://localhost:3000`. For a production build, run `npm run build`.

### Optional backend

From the repository root:

```bash
cd backend
python -m venv .venv
# macOS/Linux: source .venv/bin/activate
# Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn server:app --host 127.0.0.1 --port 8899
```

Configure real values only for the services you intend to use. To point the frontend to your local backend, copy [`frontend/.env.example`](frontend/.env.example) to `frontend/.env` and use `REACT_APP_BACKEND_URL=http://localhost:8899`. Keep all private keys and credentials out of Git.

## Repository layout

```
Harshil-OS/
├── frontend/         # Public React app, components, assets and optional admin UI
├── backend/          # FastAPI, content models, routers and integrations
├── docs/             # Technical documentation
├── screenshots/
│   └── v2.0.1/       # Current deployed interface
├── tests/            # Verification scripts and tests
├── CHANGELOG.md
└── README.md
```

## Documentation and releases

- [Changelog](CHANGELOG.md) · [Latest release](https://github.com/harshiljain2911/Harshil-OS/releases/tag/v2.0.1)
- [Architecture](docs/Architecture.md) · [Deployment](docs/Deployment.md)
- [Content guide](docs/Content-Guide.md) · [Admin guide](docs/Admin-Guide.md) · [AI assistant](docs/AI-Assistant.md)
- [Previous README and original screenshots](https://github.com/harshiljain2911/Harshil-OS/blob/0e5433744fe2d194771092f0c0f144e5bd654155/README.md)

The v2 release was verified with a production frontend build, content validation, and desktop/mobile smoke tests, as recorded in the changelog.

## Credits

Personal portfolio of **Harshil Jain**. The initial implementation and subsequent redesign were developed with AI assistance; the repository documents the software and its evolution rather than claiming independent mastery of every technology.

[MIT License](LICENSE) · [Portfolio](https://harshiljain.online) · [LinkedIn](https://www.linkedin.com/in/harshil-jain-543940317/)
