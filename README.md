# TaskFlow — Complete Full-Stack Application

**SWYNEX Technologies | Full Stack Development Internship | Task 4**  
**Prepared by Jitansh Binwal**

TaskFlow is a responsive personal task management system that brings the architecture, backend and frontend from Tasks 1–3 together in a single deployment-ready project.

**Live URL:** Pending public deployment. After deploying, replace this line with the actual verified HTTPS address.  
**Local URL:** http://127.0.0.1:3000 (after setup; not publicly accessible).

![TaskFlow desktop dashboard](docs/dashboard.png)

## Features
- Register, sign in, restore sessions and sign out.
- Create, view, update, complete, reopen and delete tasks.
- Set priority, status and due dates; filter and search tasks.
- Responsive desktop/mobile interface with API loading, validation, error and empty states.
- User-scoped persistent storage, JWT HttpOnly cookies, bcrypt password hashing.
- Production security headers, authentication rate limiting and database-backed health check.
- Render Blueprint and Docker deployment configuration.

## Architecture

Browser → React/Vite frontend → Express REST API (same origin) → SQLite or MongoDB/Mongoose.

SQLite is the tested default. MongoDB support follows the original architecture plan and remains pending live verification. Custom CSS is used for the frontend.

## Run locally (Windows PowerShell)

Install Node.js 24.24.0 or another supported Node 24 release. Extract the repository and open a terminal inside it:

```powershell
npm ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Copy the generated value into JWT_SECRET in .env (never commit .env). Then:

```powershell
npm run build
npm start
```

Open http://127.0.0.1:3000 and create an account. SQLite creates data/taskflow.sqlite automatically. The built React site and API are served by the same server. For development with hot reload, run npm run dev in another terminal while the backend listens on port 3000.

## Deploy on Render

See the detailed [deployment guide](docs/deployment.md). The root render.yaml is ready for import as a Blueprint. Render will provide a public HTTPS URL once deployment succeeds. For a free demonstrator, SQLite runs on temporary service storage: task data can be lost on restart. Use an external MongoDB database or a paid persistent disk for durable hosting.

## Verify

```powershell
npm test
npm run build
npx playwright install chromium
npm run test:ui
```

See [verification status](docs/verification.md), [backend test logs](docs/backend-test-results.txt), [browser test logs](docs/frontend-test-results.txt) and [build logs](docs/build-results.txt). The screenshots use synthetic demonstration tasks created through the API. Mobile screenshot: [mobile dashboard](docs/mobile.png).

## Main API routes

| Method | Path | Function |
|---|---|---|
| GET | /api/health | Database-backed health check |
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Start a session |
| GET | /api/auth/me | Retrieve signed-in account |
| POST | /api/auth/logout | Clear session |
| GET | /api/tasks | List/filter owned tasks |
| POST | /api/tasks | Create |
| GET | /api/tasks/:id | Read |
| PATCH | /api/tasks/:id | Update |
| DELETE | /api/tasks/:id | Delete |

Mutations require X-TaskFlow-Request: 1. JSON requests require Content-Type: application/json. Protected routes require a valid session cookie. Ownership is enforced server-side. No arbitrary cross-origin access is enabled.

## Project structure
- client/ — React UI, styling and API client
- src/ — backend routes, validation, database adapters and startup
- test/ and ui-test/ — backend and browser regression tests
- docs/ — screenshots, test results and deployment instructions
- render.yaml — free demo hosting Blueprint
- Dockerfile — container build configuration

## Development journey
- [Task 1 — Project Architecture](https://github.com/Jitansh-ux/SWYNEX-Project-Architecture)
- [Task 2 — Backend API and Database](https://github.com/Jitansh-ux/SWYNEX-Backend-API-and-Database)
- [Task 3 — Frontend Integration](https://github.com/Jitansh-ux/SWYNEX-Frontend-Integration)

## Limitations and privacy
Do not enter sensitive personal data into a demo. Secure cookies in production require HTTPS. Logout clears the local session cookie; token revocation, account recovery, distributed rate limiting, operational monitoring and a security audit are future improvements. Public deployment is not claimed until a verified live URL is added. The Dockerfile and Render configuration are included but have not been executed on their respective hosting platforms.
