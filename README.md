# TrackYourCode

Tracks how much code you type (LeetCode + VS Code) and ranks you on a live leaderboard.
Only **counts and time** are sent to the server - never your code. Pastes are never counted.

```
Backend/          Spring Boot 3 + Postgres  (API, auth, leaderboard, WebSocket)
FrontEnd/         React + Vite              (dashboard)
Extension/        Firefox extension         (LeetCode tracker)
VSCodeExtension/  VS Code extension         (plain JS, no build)
```

## Run it locally

1. **Postgres**: create a database called `trackCode`.
2. **Backend** (`Backend/`): set env vars if your values differ from the defaults
   `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET` (32+ chars), `FRONTEND_URL`, `ALLOWED_ORIGINS`
   plus your Google OAuth client id/secret as before. Then `./mvnw spring-boot:run` (port 8080).
3. **Frontend** (`FrontEnd/`): `npm install && npm run dev` (http://localhost:5173).
   Set `VITE_API_URL` if the backend isn't on localhost:8080.
4. Sign in with Google -> **Get extension & token** -> *Generate token* (shown once).
5. **LeetCode**: Firefox -> `about:debugging#/runtime/this-firefox` -> *Load Temporary Add-on* ->
   `Extension/manifest.json`. Click the icon, paste the token.
6. **VS Code**: open `VSCodeExtension/` in VS Code and press F5 (or `npx @vscode/vsce package` and
   install the `.vsix`). Run **TrackYourCode: Set Token**.

## API

| Route | Auth | |
|---|---|---|
| `POST /activity` | JWT or `ctk_` token | `{platform, language, problem, status, charsTyped, activeSeconds}` |
| `GET /leaderboard?range=daily\|weekly\|all&platform=` | public | ranked by chars typed |
| `GET /activity/recent` | public | live feed seed |
| `GET /me/stats` | JWT | your chars, time, solved, rank, streak |
| `POST /tokens` | JWT | create a `ctk_` token |
| WebSocket `/ws/websocket` -> `/topic/activities` | public | live events |

## Anti-cheat (server side)
Per event: max 3600s, max 10,000 chars, and chars are capped at 12 chars per active second.
Trackers ignore pastes, undo/redo and large insertions.

## Deploying
- Add your production API URL to `permissions` in `Extension/manifest.json`.
- Set `ALLOWED_ORIGINS` / `FRONTEND_URL` to your real frontend URL, and a strong `JWT_SECRET`.
- Add the production redirect URI in the Google Cloud OAuth console.
