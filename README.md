# 🤖 AI Resume Analyzer

> An intelligent resume analysis tool powered by [Puter.js](https://puter.com) AI — analyzes your PDF resume against any job description and delivers detailed ATS scoring, tone feedback, and improvement tips in seconds.

![Tech Stack](https://img.shields.io/badge/React_Router-v7-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/TailwindCSS-v4-38BDF8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)
![Puter](https://img.shields.io/badge/Puter.js-v2-orange)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker)

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Prerequisites](#-prerequisites)
3. [Installation Steps](#-installation-steps)
4. [Environment Setup](#-environment-setup)
5. [How to Run](#-how-to-run)
6. [Folder Structure](#-folder-structure)
7. [Troubleshooting](#-troubleshooting)
8. [Notes & Configuration](#-notes--configuration)

---

## 🚀 Project Overview

**AI Resume Analyzer** (codename: *Resumind*) is a full-stack web application built with:

| Layer | Technology | Role |
|---|---|---|
| Framework | React Router v7 (SSR) | Routing, server rendering |
| Language | TypeScript 5.8 | Type safety across the stack |
| Styling | TailwindCSS v4 | Utility-first responsive design |
| Build Tool | Vite 6 | Fast dev server & bundler |
| AI / Storage | **Puter.js SDK** | Auth, file storage, AI inference (Claude 3.7 Sonnet), key-value DB |
| PDF Parsing | pdfjs-dist | In-browser PDF → image conversion |
| State | Zustand | Lightweight client state management |

### Key Features

- 📄 **PDF Resume Upload** — drag-and-drop or file picker
- 🤖 **AI Analysis** — uses Claude 3.7 Sonnet via Puter.js for intelligent scoring
- 📊 **ATS Score** — Applicant Tracking System compatibility rating
- 🎯 **Category Scores** — Tone & Style, Content, Structure, Skills
- 💡 **Improvement Tips** — actionable "good" and "improve" suggestions
- ☁️ **Cloud Storage** — resumes and results stored in Puter cloud (per user)
- 🔐 **Authentication** — via Puter OAuth (no passwords to manage)

---

## ✅ Prerequisites

Ensure the following are installed on your machine before cloning:

| Tool | Minimum Version | Check |
|---|---|---|
| **Node.js** | `>= 20.x` (LTS) | `node --version` |
| **npm** | `>= 10.x` | `npm --version` |
| **Git** | Any recent version | `git --version` |
| **Docker** *(optional)* | `>= 24.x` | `docker --version` |

> **Internet access is required** — the app loads the Puter.js SDK from `https://js.puter.com/v2/` and uses Google Fonts. A working internet connection is needed for AI features and authentication.

### Puter Account

To use AI analysis and cloud storage features, users must have a free **Puter account**:

1. Visit [https://puter.com](https://puter.com)
2. Click **Sign Up** — it's free
3. No API keys or billing setup required

---

## 🛠 Installation Steps

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd ai-resume-analyzer
```

### 2. Install Dependencies

```bash
npm install
```

This installs all packages listed in `package.json` including React Router, TailwindCSS, Vite, pdfjs-dist, Zustand, and TypeScript tooling.

### 3. (Optional) Configure Environment

```bash
cp .env.example .env
```

Edit `.env` if you need any optional settings (see [Environment Setup](#-environment-setup) below). This step is **not required** for the app to run with default settings.

### 4. Generate TypeScript Types

```bash
npm run typecheck
```

This generates React Router type definitions in `.react-router/types/` and validates the TypeScript codebase.

---

## ⚙️ Environment Setup

> **This project requires NO API keys by default.** All AI, storage, and authentication is handled by the Puter.js SDK via user OAuth login.

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

The following are **optional** configuration values:

```env
# Vite dev server port (default: 5173)
PORT=5173

# Environment mode
NODE_ENV=development

# Public base URL (for Docker/proxy setups)
VITE_PUBLIC_BASE_URL=http://localhost:5173

# Optional: Puter app name if deploying under a named Puter app
PUTER_APP_NAME=YOUR_PUTER_APP_NAME
```

### If You Add a Custom AI Backend (Future Extension)

If you later replace Puter.js AI with your own backend services, add these:

```env
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
ANTHROPIC_API_KEY=YOUR_ANTHROPIC_API_KEY
DATABASE_URL=YOUR_DB_CONNECTION_STRING
JWT_SECRET=YOUR_JWT_SECRET_KEY
```

> ⚠️ **Never commit real credentials.** The `.env` file is gitignored. Only `.env.example` (with placeholders) should be committed.

---

## ▶️ How to Run

### Development Mode

```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

Hot module replacement (HMR) is enabled — changes are reflected instantly.

### Production Build

```bash
npm run build
```

Built output is placed in `./build/`. Then start the production server:

```bash
npm run start
```

The production server runs at: **http://localhost:3000** (served by `react-router-serve`)

### Type Checking

```bash
npm run typecheck
```

Runs React Router type generation followed by TypeScript compiler check.

### Docker (Optional)

Build the Docker image:

```bash
docker build -t ai-resume-analyzer .
```

Run the container:

```bash
docker run -p 3000:3000 ai-resume-analyzer
```

Access at: **http://localhost:3000**

---

## 📁 Folder Structure

```
ai-resume-analyzer/
│
├── app/                          # Main application source
│   ├── app.css                   # Global styles (TailwindCSS + custom)
│   ├── root.tsx                  # Root layout (loads Puter.js SDK via CDN)
│   ├── routes.ts                 # Route configuration
│   │
│   ├── routes/                   # Page-level route components
│   │   ├── home.tsx              # Landing/dashboard — lists analyzed resumes
│   │   ├── auth.tsx              # Authentication page (Puter OAuth)
│   │   ├── upload.tsx            # Resume upload + analysis trigger
│   │   ├── resume.tsx            # Resume feedback detail view
│   │   └── wipe.tsx              # Utility: clear all stored resumes (KV flush)
│   │
│   ├── components/               # Reusable UI components
│   │   ├── Navbar.tsx            # Top navigation bar
│   │   ├── FileUploader.tsx      # Drag-and-drop PDF file input
│   │   ├── ResumeCard.tsx        # Card showing a resume summary
│   │   ├── Details.tsx           # Detailed feedback accordion display
│   │   ├── ATS.tsx               # ATS score section
│   │   ├── Accordion.tsx         # Collapsible section wrapper
│   │   ├── Summary.tsx           # Overall summary panel
│   │   ├── ScoreBadge.tsx        # Score badge UI element
│   │   ├── ScoreCircle.tsx       # Circular score indicator
│   │   └── ScoreGauge.tsx        # Gauge-style score visualization
│   │
│   └── lib/                      # Utility / service libraries
│       ├── puter.ts              # Puter.js Zustand store (auth, fs, ai, kv)
│       ├── pdf2img.ts            # PDF → image conversion using pdfjs-dist
│       └── utils.ts              # Shared utilities (UUID generator, etc.)
│
├── constants/
│   └── index.ts                  # Sample resume data + AI prompt templates
│
├── types/
│   ├── index.d.ts                # Global TypeScript interfaces (Resume, Feedback)
│   └── puter.d.ts                # Puter platform type declarations
│
├── public/                       # Static assets (images, SVGs, GIFs, PDFs)
│   ├── images/                   # Background images, resume thumbnails
│   └── resumes/                  # Sample resume PDFs
│
├── .react-router/                # Auto-generated React Router type files (gitignored)
├── Dockerfile                    # Multi-stage Docker build (Node 20 Alpine)
├── .dockerignore                 # Docker ignore rules
├── .gitignore                    # Git ignore rules
├── .env.example                  # Environment variable template
├── package.json                  # Dependencies and npm scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite + TailwindCSS + React Router config
└── react-router.config.ts        # React Router SSR configuration
```

---

## 🔧 Troubleshooting

### ❌ `npm install` fails

**Cause:** Incompatible Node.js version.

**Fix:** Ensure you are using Node.js **v20 or higher**:
```bash
node --version   # should be >= 20.x
```
Use [nvm](https://github.com/nvm-sh/nvm) (Mac/Linux) or [nvm-windows](https://github.com/coreybutler/nvm-windows) to switch versions:
```bash
nvm install 20
nvm use 20
```

---

### ❌ `npm run typecheck` fails with "Cannot find module '.react-router/types/...'"

**Cause:** React Router types haven't been generated yet.

**Fix:** Run type generation explicitly first:
```bash
npx react-router typegen
npm run typecheck
```

---

### ❌ Puter.js not loading / "Puter.js not available" error

**Cause:** The Puter SDK is loaded from CDN at runtime. It may fail due to:
- No internet connection
- Ad-blocker or browser extension blocking `js.puter.com`
- Slow network causing a timeout (10-second threshold)

**Fix:**
- Check your internet connection
- Disable ad-blockers for `localhost`
- Check browser console for network errors
- Refresh the page

---

### ❌ "Sign in" button does nothing

**Cause:** Puter OAuth popup was blocked by the browser.

**Fix:** Allow popups for `localhost` in your browser settings and try again.

---

### ❌ Resume upload fails or AI analysis returns an error

**Cause:** You may not be signed in to Puter, or the Puter service is unavailable.

**Fix:**
1. Ensure you are signed in via the `/auth` page
2. Check your Puter account at [https://puter.com](https://puter.com)
3. Verify your Puter storage quota has not been exceeded

---

### ❌ PDF conversion fails (blank image)

**Cause:** `pdfjs-dist` requires a worker script that must be accessible.

**Fix:** Ensure the `public/` assets are being served correctly by Vite. If deploying, confirm the build includes all static files.

---

### ❌ Docker container exits immediately

**Cause:** Missing build output or wrong entrypoint.

**Fix:**
```bash
# Build before running
docker build -t ai-resume-analyzer .
docker run -p 3000:3000 ai-resume-analyzer
```
If the issue persists, check the container logs:
```bash
docker logs <container-id>
```

---

### ❌ Port 5173 or 3000 already in use

**Fix:** Kill the process using the port:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>
```
Or change the port in `.env`:
```env
PORT=5174
```

---

## 📝 Notes & Configuration

### Where User Configuration Is Required

| Item | Location | Action Required |
|---|---|---|
| Puter Account | [puter.com](https://puter.com) | Create a free account to use AI & storage |
| App port | `.env` → `PORT` | Change if 5173 is taken |
| Base URL | `.env` → `VITE_PUBLIC_BASE_URL` | Set for production/Docker deployments |
| Puter App Name | `.env` → `PUTER_APP_NAME` | Set if deploying as a named Puter app |
| Custom AI backend | `.env` | Add `OPENAI_API_KEY` etc. if extending |

### AI Model in Use

The app calls `claude-3-7-sonnet` via Puter's AI gateway:

```ts
// app/lib/puter.ts
return puter.ai.chat([...], { model: "claude-3-7-sonnet" });
```

To switch AI models, update the `model` parameter in `app/lib/puter.ts` → `feedback()` function. Available models depend on your Puter plan.

### Resetting All Stored Resumes

Navigate to `/wipe` in the browser while logged in. This flushes all resume data stored in Puter's key-value store for your account.

### Sample Data

`constants/index.ts` contains 6 sample resumes with dummy feedback data used for UI development. These are displayed on the home page if no real resumes exist yet.

### SSR Mode

The app runs in **SSR (Server-Side Rendering) mode** by default (`react-router.config.ts`). If you need a pure SPA (static export), set `ssr: false` in `react-router.config.ts`.

---

## 📄 License

This project is private. All rights reserved.

---

> Built with ❤️ using React Router v7, TailwindCSS v4, Puter.js, and TypeScript.
