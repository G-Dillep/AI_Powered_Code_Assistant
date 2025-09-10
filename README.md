# Gemini Code Assistant

A small Next.js + Flask example project that demonstrates using a Gemini-style LLM to analyze code, suggest variable renames, generate test cases, and propose corrected code.

This repository contains:
- `app/` — Next.js frontend (App Router, TypeScript, React).
- `scripts/flask-backend-example.py` — Example Flask backend that calls the Gemini LLM and returns cleaned JSON.
- `lib/api.js` — Frontend helper for API requests.

Quickstart
---------
Prerequisites
- Node.js (v16+)
- pnpm (recommended) or npm/yarn
- Python 3.10+
- pip

Frontend (Next.js)
1. From the repository root:

```powershell
pnpm install
pnpm dev
```

If you use npm instead:

```powershell
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Backend (Flask)
1. Create and activate a Python virtual environment (PowerShell):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

2. Install Python dependencies:

```powershell
pip install -r requirements.txt
```

3. Provide your Gemini API key. You can set it for the current PowerShell session like this:

```powershell
$env:GEMINI_API_KEY = "YOUR_GEMINI_API_KEY"
```

(On cmd.exe use `set GEMINI_API_KEY=...`, on macOS/Linux use `export GEMINI_API_KEY=...`.)

4. Run the backend from the `scripts/` folder:

```powershell
python flask-backend-example.py
```

By default the backend listens on port 5000 and the frontend expects the API at `http://localhost:5000/api`.

API endpoints
- POST /api/submit — Submit JSON: `{ "code": "...", "language": "python" }` (returns `variable_suggestions`, `test_cases`, `corrected_code`).
- POST /api/settings/key — Save Gemini API key: `{ "api_key": "..." }`.
- GET  /api/settings/key — Check whether a key is configured.
- GET  /api/health — Health check.

Notes
- The frontend no longer calls or persists code history (history endpoints removed from the frontend). Documentation still contains references to history in `docs/api-endpoints.md` which you may remove if you want the repository completely history-free.
- The Flask example includes a basic response cleaning function to extract JSON from LLM output. The behaviour of the backend depends on the LLM response shape; if the LLM returns unexpected text, the backend includes fallback test cases.

Deploying to Vercel
-------------------
The Next.js frontend can be deployed to Vercel easily. The Flask backend is a separate Python service and cannot be hosted as a long-running process on Vercel's static hosting. Options:

- Deploy frontend to Vercel (recommended):
	1. Push the repo to GitHub.
	2. On Vercel, import the repository and set the project framework to Next.js.
	3. In the Vercel project settings, set the environment variable `NEXT_PUBLIC_API_BASE_URL` to the URL of your backend (e.g., `https://your-backend.example.com/api`).

- Deploy backend to a Python-capable host:
	- Use Render, Railway, Fly, or Heroku to run `scripts/flask-backend-example.py` as a service. Configure the host to provide an env var `GEMINI_API_KEY` and ensure the service is reachable from the frontend.

Vercel config
-------------
I added a minimal `vercel.json` to the repository to ensure proper build settings for the Next.js app. The Flask backend should be deployed separately.

Troubleshooting
- If you see a Python SyntaxError related to indentation in `flask-backend-example.py`, ensure the file wasn't edited in a way that changed indentation or removed `try`/`except`/`finally` structure. The repo version should run as-is.
- If the frontend shows empty results but the backend logs the LLM response, check that the backend returns snake_case keys: `variable_suggestions`, `test_cases`, `corrected_code`. The frontend expects those keys.

Contributing
- This project is a small example. Feel free to open issues or send PRs for improvements.

License
- MIT
