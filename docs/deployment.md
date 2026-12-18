# Deployment guide — TaskFlow

## A. Render free demo (recommended for a quick internship review)

1. Upload the extracted project files to a public GitHub repository named SWYNEX-Complete-Deployed-Application. Keep package.json, package-lock.json and render.yaml at the repository root.
2. Sign in at https://dashboard.render.com/ with GitHub and authorize access to the new repository.
3. Select New > Blueprint, connect the repository and choose the main branch. The Blueprint uses one free Node web service. Review the plan and confirm only if the displayed cost is acceptable; no paid resource is required for the demo.
4. Deploy. The config sets the build command to npm ci --include=dev && npm run build, starts with npm start, binds to 0.0.0.0 and checks /api/health. JWT_SECRET is generated automatically.
5. Once the service is live, copy the actual HTTPS URL displayed by Render. Open it in an incognito window, register a disposable demo account, create/edit/delete a task, refresh and check that the task is available.
6. Open https://YOUR-ACTUAL-HOST/api/health (replace the host with the real one) and confirm status ok.
7. Edit README.md in GitHub: replace the pending Live URL line with the verified HTTPS URL. Commit. Submit the repository URL and LinkedIn explanation to SWYNEX.

IMPORTANT: Render free web service storage is ephemeral. SQLite data may disappear on deploy, restart or idle spin-down. This is acceptable only for a temporary demonstration, not durable cloud persistence.

## B. Durable database option

The project includes MongoDB/Mongoose support. Create an authorized MongoDB database with a dedicated database user and least-privilege access. Use the database provider's instructions for network access, allowing only the hosting service's outbound IPs where feasible. Keep the URI private.

In Render, open the deployed service environment settings and change:
- DB_DRIVER = mongodb
- MONGODB_URI = your private MongoDB connection URI (with a dedicated taskflow database)

Do not paste a real secret into GitHub, README, source code or LinkedIn. Redeploy and verify /api/health shows mongodb. Test registration and task persistence across restart. MongoDB live testing was not possible in the local development environment, so this verification must be completed before claiming durable MongoDB deployment.

Alternatively, a paid Render service with a mounted persistent disk can use SQLite. Set SQLITE_PATH beneath the mounted disk and keep one service instance. Check costs before enabling.

## C. Manual Render settings (if Blueprint is not available)

Create a Web Service connected to the same GitHub repository:
- Runtime: Node
- Branch: main
- Plan: Free for demo
- Build command: npm ci --include=dev && npm run build
- Start command: npm start
- Health check: /api/health
- Environment: NODE_ENV=production, HOST=0.0.0.0, TRUST_PROXY=1, DB_DRIVER=sqlite, SQLITE_PATH=./data/taskflow.sqlite
- JWT_SECRET: generate a private random value at least 32 bytes long; never publish it.

Render supplies PORT. For production outside Render, set TRUST_PROXY=1 only when there is exactly one trusted reverse proxy and the server is not directly reachable.

## Hosting references
- https://render.com/docs/deploy-node-express-app
- https://render.com/docs/free
- https://render.com/docs/web-services
- https://render.com/docs/configure-environment-variables
- https://render.com/docs/health-checks
