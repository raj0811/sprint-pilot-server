# SprintPilot AI backend

The NestJS API handles authentication, workspace access, projects, sprint planning and task history. It stores data in MongoDB through Mongoose.

[Full setup](../README.md#run-locally) · [Architecture](docs/architecture.md) · [Project API](#project-planning-api) · [Workspace access](#workspace-collaboration) · [MCP](#coding-agents-over-mcp)

## Local development

Use Node.js 24 or newer and a MongoDB replica set or Atlas cluster for transaction support. From this directory, run `npm ci` and copy [.env.example](.env.example) to `.env`. Existing process variables take precedence.

| Setting | Local configuration |
| --- | --- |
| `MONGODB_URI` | Required. Point it at a development database. The server connects before accepting HTTP requests. |
| `JWT_SECRET` | Required. Use a unique secret of at least 32 bytes to sign 30-day access tokens. |
| `PORT` | Defaults to `4005`. |
| `CORS_ORIGINS` | Defaults to `http://localhost:3005`. Use comma-separated browser origins. An empty value denies cross-origin requests. |

Generate a signing key locally and save the output as `JWT_SECRET` in `.env`. Keep this file private.

```sh
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Run `npm run start:dev` for watch mode or `npm start` for a single run. Check [API health](http://localhost:4005/api/v1/health) before starting the [frontend](../sprint-pilot-frontend/README.md).

Leave integration credentials blank for basic development. Set `OPENAI_API_KEY` for AI drafts, `OPENAI_MODEL` to select a model and `IMGBB_API_KEY` for uploads. See [Slack](#slack-notifications) and [Google](#google-sign-in-and-workspace-apps) for OAuth setup.

## Checks

```sh
npm run lint
npm test
npm run test:e2e
npm run build
```

HTTP tests replace the database module. Verify real connectivity separately with a development database. Use `npm run test:cov` for coverage or `npm run start:prod` to serve a completed build.

## Health check

`GET /api/v1/health` is an unauthenticated liveness check. A responding server
returns HTTP 200 with `{"status":"ok"}` and `Cache-Control: no-store`.
The check covers the HTTP server only. The legacy `GET /health` alias is also supported.

```bash
curl http://localhost:4005/api/v1/health
```

## Authentication

- `POST /auth/register` accepts `{ "name", "email", "password" }`; passwords must be 12–128 characters. It returns a public user profile and an `accessToken`.
- `POST /auth/login` accepts `{ "email", "password" }` and returns the same response shape.
- `GET /auth/me` requires `Authorization: Bearer <accessToken>` and returns the signed-in user ID and email.

Passwords are stored as salted Node.js scrypt hashes. JWTs use HS256 and expire 30 days after issuance. Previously issued tokens keep their original expiration. User database models are defined under `src/database/schema` and accessed by feature services through `DatabaseService`.

## Project planning API

All project planning routes require `Authorization: Bearer <accessToken>`. The authenticated account owns every returned and created resource; ownership is taken from the JWT and cannot be supplied in the request body.

| Method and route | Purpose | Request fields |
| --- | --- | --- |
| `GET /projects` | List owned projects | — |
| `POST /projects` | Create a project | `name`, optional `description` |
| `PATCH /projects/:projectId` | Edit an owned project and return its updated details | `name`, optional `description` |
| `DELETE /projects/:projectId` | Remove an owned project from the workspace and return 204 | — |
| `POST /projects/:projectId/logo` | Replace the project logo and return its image metadata | Multipart form with a single `image` file |
| `POST /projects/:projectId/links` | Attach a link and return its ID, label, URL, and optional icon | `label`, `url` (HTTP or HTTPS), optional `icon` (lowercase Lucide name, such as `git-fork`), optional `iconColor` |
| `PATCH /projects/:projectId/links/:linkId` | Save the link and return the updated record | `label`, `url`, optional `icon` and `iconColor` |
| `DELETE /projects/:projectId/links/:linkId` | Remove a project link and return 204 | None |
| `GET /projects/:projectId/canvases/:scope/:scopeId` | List canvas titles and revisions for an owned parent | — |
| `POST /projects/:projectId/canvases/:scope/:scopeId` | Create an empty canvas | `title` |
| `GET /projects/:projectId/canvases/:scope/:scopeId/:canvasId` | Read a canvas and its elements | — |
| `PATCH /projects/:projectId/canvases/:scope/:scopeId/:canvasId` | Save the drawing and increment its revision | `title`, `revision`, `scene` or legacy `elements`, optional `previewSvg` |
| `DELETE /projects/:projectId/canvases/:scope/:scopeId/:canvasId` | Delete an owned canvas and return 204 | — |
| `POST /projects/:projectId/canvases/:scope/:scopeId/:canvasId/draft` | Return a reviewable AI diagram without saving it | `prompt`, `mode` (`add` or `replace`), optional `current` diagram |
| `GET /projects/:projectId/sprints` | List project sprints | — |
| `POST /projects/:projectId/sprints` | Create a sprint | `name`, optional `goal`, `startDate`, `endDate` (`YYYY-MM-DD`) |
| `PATCH /projects/:projectId/sprints/:sprintId` | Save sprint details and return the updated sprint | `name`, `status` (`planned`, `active`, `completed`), optional `goal`, `startDate`, `endDate` (`YYYY-MM-DD`). Empty or omitted dates clear the corresponding date. |
| `PATCH /projects/:projectId/sprints/order` | Save display order and return the ordered list | `sprintIds`, a non-empty array of distinct sprint IDs in display order |
| `POST /projects/:projectId/sprints/:sprintId/images` | Attach an image and return its metadata | Multipart form with a single `image` file |
| `POST /projects/:projectId/tasks/:taskId/images` | Attach an image and return its metadata | Multipart form with a single `image` file |
| `GET /projects/:projectId/tasks` | List project tasks and subtasks | — |
| `POST /projects/:projectId/tasks` | Create a task or subtask | `title`, `sprintId` for a task, optional `description`, `priority`, `status`, `parentTaskId` |
| `PATCH /projects/:projectId/tasks/:taskId` | Update a task or subtask | `status`, `description` or other supported task fields. Status changes accept `expectedStatus` and `statusReason`. |
| `POST /projects/:projectId/tasks/:taskId/comments` | Add a comment to a task or subtask | `body` |

Task and subtask status changes append to `statusHistory` in the same database write. Each entry includes `_id`, `actorId`, `actorName`, `fromStatus`, `toStatus`, `createdAt` and an optional `reason`. The server identifies the actor from the signed-in account. Task lists and status updates return the history in chronological order. Older records may omit it. Repeating the same status creates no entry.

Only leaving `done` requires a trimmed, nonempty `statusReason` of up to 1,000 characters. A missing or invalid required reason returns 400. A mismatch with the optional `expectedStatus` or a conflicting status write returns 409. Existing permissions apply. Deploy the backend before the dashboard and MCP client. Older clients must supply a reason for these transitions.

Sprint updates require an owned project and sprint and return 404 when either is unavailable to the current account. Invalid sprint details or order IDs return 400. Sprints outside the saved order appear first, newest to oldest. Deploy the backend before the dashboard to enable the new project and sprint controls.

Project removal sets a deletion timestamp. The project and its nested data become unavailable through the application API. The database retains their records, and ImgBB continues to host any previously uploaded images.

Canvas scope is `project`, `sprint`, or `task`. For project scope, `scopeId` equals `projectId`. Task canvases follow their tasks when they move projects. A stale save returns 409. The Excalidraw editor saves `scene` with elements, raster image data, and background, plus an optional `previewSvg` that the dashboard renders as an image. Scenes are limited to 8 MiB. The save endpoint also accepts the earlier `elements` format, and the editor converts those drawings on open. Deploy the backend canvas routes before the frontend.

Set backend-only `OPENAI_API_KEY` to enable diagram drafts. `OPENAI_MODEL` defaults to `gpt-4.1-mini`. The draft endpoint sends the user’s prompt, canvas title, and, when editing a diagram, its labels and connections to OpenAI. The drawing changes only after the user chooses **Apply diagram** in the editor.

Project reads include saved `links`. Workspace owners and editors for the project can attach, edit, or remove links. The optional icon color uses six-digit hex notation, such as `#7c3aed`. Omitting the icon or icon color in an edit restores its default. A project can hold up to 30 links. Labels support up to 80 characters and URLs up to 2,048 characters. URLs with embedded credentials are rejected.

AI planning uses the same backend OpenAI settings. Failed draft requests log `ai_planning_draft_failed` in the backend with the HTTP request ID, a failure reason, and available allowlisted OpenAI diagnostics. For provider-side troubleshooting use the logged `providerRequestId` or the SprintPilot request ID sent as `X-Client-Request-Id`. When draft dates are invalid or out of order, the planner logs `ai_planning_date_retry` and makes one regeneration attempt within the original 45-second OpenAI timeout. The replacement undergoes the same validation. Draft errors retain HTTP 502 with a safe explanation for the UI. `POST /planning/draft` accepts a `target` and plain-language `prompt` and returns an editable `plan` with a `requestId`. The target uses level `project`, `sprint`, or `task`; specify the project and sprint for nested work and the item ID when revising existing work. `POST /planning/apply` accepts the reviewed `plan`, original `target`, and `requestId`. It updates the selected item's fields, adds the proposed children, and adds editable workflow canvases when steps are provided. Tasks and subtasks accept optional `startDate` and `endDate` in YYYY-MM-DD format on create and patch. Omitted patch fields preserve stored dates, and empty strings or null clear them. End dates are mirrored in the legacy `dueDate` field. Existing records with only a due date use it as the end date. For an existing sprint, approved `scheduleUpdates` entries can change dates on existing tasks and subtasks in that sprint. A repeated request ID returns the previous result. Plan application and task moves with subtasks use transactions and require a MongoDB replica set or sharded cluster.

Set `IMGBB_API_KEY` in the backend environment to enable image uploads. The server accepts PNG, JPEG, GIF, and WebP files up to 5 MB, with a limit of 20 per sprint or task and one current logo per project. List responses expose attachments as `images` and projects expose their current `logo`, when set. Image metadata includes `url`, `name`, and `createdAt`. ImgBB hosts files at direct links accessible to anyone who has the link. The dashboard displays this before upload. Unconfigured uploads return 503 and provider failures return 502.

Tasks must belong to a sprint in their project. A subtask supplies `parentTaskId` and inherits its parent task's sprint. Statuses are `todo`, `progress`, `done`, `blocked`, `hold`, `qa`, `review`, and `rollbacked`; the existing `in-progress` value remains accepted for compatibility. Priorities are `low`, `medium`, `high`. Comments store the authenticated author's identity and timestamp, never client-supplied author details.

## Workspace collaboration

Each account owns a personal workspace. Send `X-Workspace-Id` to select a workspace for a collaboration request. Omitting the header selects the signed-in account's personal workspace. The server verifies membership on every shared-workspace request.

| Route | Behavior |
| --- | --- |
| `GET /workspaces` | List the actor's personal and joined workspaces |
| `GET /workspaces/current` | List the selected workspace's members and teams |
| `POST /workspaces/teams` | Create a team with `{ name }` as the workspace owner |
| `POST /workspaces/invites` | Generate a seven-day shareable invite for selected `projectIds` with `email` and `access` as the workspace owner. Single-project and legacy workspace invitations remain supported. |
| `POST /workspaces/join` | Accept `{ token }` while signed in with the invited email |
| `POST /workspaces/members` | Change access with `{ action: "access", userId, access, projectId? }` or team membership with `{ action: "team", userId, teamId, add }` as the workspace owner. Use `access: null` to revoke the selected grant. Use `{ action: "project-access", userId, projectAccess }` to replace workspace-wide access with per-project grants. An empty map revokes access to all projects. |
| `PATCH /projects/:projectId/tasks/:taskId/assignee` | Replace a task or subtask's assignees using `{ assigneeIds }` as the workspace owner |
| `POST /api/v1/projects/:projectId/invites` | Project owner adds an existing account by `{ email }` as a project editor. Returns `status: "added"` or `status: "pending"` with `token` and `expiresAt` for a seven-day link to share with a new teammate. |
| `GET /api/v1/assigned-projects` | List the signed-in account’s active direct project grants as `{ workspaceId, projectId, name }` entries. |

Project invites preserve other grants and workspace roles. Invalid addresses and self-invites return 400, missing authentication returns 401, unauthorized workspace writes return 403 and missing or deleted projects return 404. The dashboard refreshes Assigned to me on focus and every 30 seconds while visible. Deploy the backend routes before the dashboard.
| `PATCH /projects/:projectId/sprints/:id/leader` | Set or clear a sprint leader using `{ leaderId }` as the workspace owner |

The workspace invite form requires one or more selected projects. Accepting a selected-project invitation sets the recipient?s access to exactly those projects with the chosen Viewer or Editor role. Owners can replace an existing member?s grants under Manage project access. Pending invitations created before a scope change can no longer change that member?s access. Owners share invitation links with teammates. An invitation can add the recipient to one team when accepted. MongoDB must support transactions for invitation acceptance, which uses a replica set or a sharded cluster. Workspace members can read the shared board and comment on tasks. Task assignees and sprint leaders can update the status of tasks they are responsible for.

New invitations use `viewer` or `editor`. A workspace grant covers every project. A direct project grant covers only that project and adds to inherited access. Revoking workspace access clears team memberships and preserves direct project grants. Existing members keep their previous permissions until an owner changes their role. Editors can update project details, features, sprints, tasks, images and canvases. Owners manage collaboration, assignments, sprint leaders, project deletion, and cross-project task moves.

## Slack notifications

Install one distributed SprintPilot Slack app. Configure workspace-level bot scopes
`chat:write`, `im:write`, `channels:read`, `groups:read`, `users:read`, and `users:read.email`.
Register the public **frontend** OAuth redirect URL ending in `/api/slack/callback`.
Use unlisted distribution for testing and follow Slack Marketplace requirements before commercial distribution.
See [Slack OAuth](https://docs.slack.dev/authentication/installing-with-oauth/)
and [app distribution](https://docs.slack.dev/app-management/distribution/).

Set these backend-only environment variables to enable the integration:

| Variable | Purpose |
| --- | --- |
| `SLACK_CLIENT_ID` | Slack app OAuth client ID |
| `SLACK_CLIENT_SECRET` | Slack app OAuth client secret |
| `SLACK_REDIRECT_URI` | The exact registered frontend callback URL, such as `https://app.example.com/api/slack/callback` |
| `SLACK_TOKEN_ENCRYPTION_KEY` | A random 32-byte key encoded as 64 hexadecimal characters |

Keep the encryption key stable across releases and instances. Changing it without migrating existing encrypted tokens requires reauthorization. The integration uses workspace-level bot tokens without Slack token rotation. A SprintPilot workspace can connect to one Slack workspace. Multiple projects can use that installation and choose their own channels.

A SprintPilot workspace owner opens a project, selects **Slack**, authorizes the app,
invites the app to an internal channel, and saves the channel and notification preferences.
The settings and OAuth callback are scoped to that owner. Private assignment messages
match the member's SprintPilot work email in the connected Slack workspace and require
the user to still hold project access. Unmatched assignees are skipped. SprintPilot opens a private bot DM with Slack first. Existing installations must add the `im:write` bot scope and use **Reauthorize Slack** in project settings. The worker logs `slack_notification_failed` and `slack_notification_skipped` with safe provider codes or skip reasons.

Project endpoints are `GET/PATCH/DELETE /projects/:projectId/slack`,
`POST /projects/:projectId/slack/authorize`, and `GET /projects/:projectId/slack/channels?cursor=...`.
For troubleshooting, call `POST /projects/:projectId/slack/test` with the workspace owner's SprintPilot bearer token. It sends a private test to the owner's saved email and returns `{ delivered: true }` on Slack confirmation. Allow 30 seconds between attempts. Use the response's `X-Request-Id` to look up `slack_test_delivery_sent` or `slack_test_delivery_failed` in the backend logs.
The frontend callback passes the authorization code and state to the authenticated
`POST /slack/callback` endpoint. The callback state expires after ten minutes and is consumed once.
The project settings patch accepts `channelId`, `announceSprints`, `announceTasks`, `notifyAssignees`, and optional `mentionAssignees`. Channel mentions are off until a project owner enables them and are queued independently of private messages.

After manual or AI-planned work is saved, SprintPilot queues channel announcements for new
sprints, tasks and subtasks. On assignment it queues one private message per newly added
assignee. The backend worker processes jobs asynchronously, retries transient Slack
errors, honors rate-limit delays, and discards completed job records after seven days.
A task save can succeed if enqueueing fails. A retry after an ambiguous Slack response
may occasionally duplicate a notification. Slack actions only open SprintPilot links.
## Google sign-in and Workspace apps

1. In a Google Cloud project, enable the Google Calendar API and Google Drive API. SprintPilot creates native Docs and Sheets through Drive file conversion.
2. Configure the Google Auth Platform consent screen and create a **Web application** OAuth client. Add pilot accounts as test users when using an External app in Testing. For production, configure the production callback and follow Google's publishing and verification requirements for the scopes used.
3. Add `http://localhost:3005/api/google/callback` as an authorized redirect URI for local development. In production use the frontend's HTTPS URL with the same path. The registered URI and `GOOGLE_REDIRECT_URI` must match exactly.
4. Set backend-only `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`, and `GOOGLE_TOKEN_KEY`. Generate a persistent 32-byte key encoded as 64 hexadecimal characters and keep it in your secret store. Deploy the same key to every backend instance. Replacing the key requires users to reconnect. Leave all four unset to disable the integration.
5. Restart the backend. On the frontend, select **Continue with Google**, then **Connected apps** in the dashboard. Connect Calendar and Drive using the Google account matching your SprintPilot email. If you already have a password account, sign in with that password before connecting.

Sign-in uses OpenID Connect and an authorization code with PKCE. It identifies the account by Google's stable subject. The app connection requests Calendar free/busy and per-file Drive access separately from sign-in. SprintPilot saves only granted app scopes and an encrypted refresh token on the user account. Disconnect clears these permissions and attempts revocation while preserving the SprintPilot sign-in association. Calendar returns busy ranges for the next seven days on the primary calendar. Drive lists up to 25 files available to this app. Sprint exports require workspace ownership and create a new Doc or Sheet in the owner's connected Drive from persisted sprint tasks.

The frontend owns the OAuth redirect and browser-session binding. Its internal API requests map to `POST /google/{login,apps}/{start,finish}`. Authenticated `GET /google/apps`, `DELETE /google/apps`, `GET /google/apps/files`, and `GET /google/apps/availability` apply to the signed-in user. `POST /projects/:projectId/sprints/:sprintId/google-export` accepts `{"format":"docs"}` or `{"format":"sheets"}` and returns the created file's ID, name, MIME type, and URL. Missing grants or expired authorization return a permission error. The backend returns the existing JSON error shape.

- [Google OAuth web server flow](https://developers.google.com/identity/protocols/oauth2/web-server)
- [Google Drive upload and conversion](https://developers.google.com/workspace/drive/api/guides/manage-uploads)
- [Google Calendar free/busy authorization](https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query)
## Sprint planning and recovery

Open a project to create and rank backlog tasks, and to manage prerequisite links. In a draft sprint, the workspace owner or assigned sprint lead can pull ranked tasks into the sprint, classify them as committed or stretch, set estimates and assignees, and enter each person's available hours and optional role for the sprint. Shared estimates divide equally among assignees. Top-level estimates include subtask effort. Capacity uses manually entered sprint hours.

Use **Start sprint** to capture the goal, dates, and top-level scope. The plan compares the current scope with that snapshot and keeps the latest 1,000 additions, removals, estimate edits, and commitment edits in the scope change log. For sprints started before this feature, **Record starting snapshot** uses the current plan. **Close sprint** records goal attainment and notes, archives the final scope, and moves incomplete top-level tasks and their subtasks to the backlog or a draft sprint in the same project in one transaction.

A dependency links a task to an unfinished prerequisite and identifies the resolver and next action. The sprint panel lists affected tasks downstream. While a sprint is active, leads can preview deferring stretch work, splitting an estimated unlinked deliverable, or replacing a reviewer. Previews compare capacity before and after. Approval submits a preview revision that the server recomputes against the current plan. An outdated revision is rejected without moving work.

- `POST /projects/:projectId/tasks` accepts an explicit `sprintId: null` for a top-level backlog task. The normal task route lists sprint and backlog tasks together. Subtasks inherit backlog or sprint placement. Task PATCH accepts `estimateHours` (number or null), `commitment` (`committed` or `stretch`), and explicit null sprint placement.
- `POST /projects/:projectId/backlog/rank` accepts `taskId` and `direction` (`up` or `down`). `PATCH /projects/:projectId/tasks/:taskId/dependency` accepts prerequisite `taskId`, `resolverId`, and `nextAction`, or prerequisite `taskId` with `remove: true`.
- `GET /projects/:projectId/sprints/:sprintId/plan` returns the authorized plan, capacity warnings, dependency impact, and scope differences. POST on the same path accepts `action` of `capacity`, `pull`, `return`, `task`, `start`, `close`, `preview`, or `apply`. Start and close replace status transitions through the generic sprint PATCH endpoint. Deploy the backend and frontend together for that transition.
- MongoDB must support transactions for task creation, placement, dependency writes, ranking, and sprint plan writes. Deploy to a replica set or a sharded cluster. Existing tasks inherit committed scope when their commitment is absent. Existing projects need no migration.

## Coding agents over MCP

Build with `npm.cmd run build` in the backend. Run the existing API separately.
Each stdio MCP client launches its own Node process. Use Node 24 or newer.
For clients using mcpServers, adjust the absolute path for your checkout.

```json
{
  "mcpServers": {
    "sprintpilot": {
      "command": "node",
      "args": ["/absolute/path/to/sprint-pilot-backend/dist/mcp.js"]
    }
  }
}
```

For Codex, the equivalent user config.toml entry is

```toml
[mcp_servers.sprintpilot]
command = "node"
args = ["/absolute/path/to/sprint-pilot-backend/dist/mcp.js"]
env_vars = ["SPRINTPILOT_TOKEN", "SPRINTPILOT_API_URL", "SPRINTPILOT_WORKSPACE_ID"]
```

Provide these variables to the MCP child process via client secret settings or environment forwarding. The adapter does not load the backend .env.

- Required `SPRINTPILOT_TOKEN` is the raw accessToken from POST /auth/login. Renew it and restart the adapter on 401. Never use JWT_SECRET. Keep tokens out of prompts and shared configuration.
- Optional `SPRINTPILOT_API_URL` defaults to http://127.0.0.1:4005. Use a trusted HTTPS API for remote access. Redirects are disabled.
- Optional `SPRINTPILOT_WORKSPACE_ID` selects a shared workspace by owner ID. Omit for personal access. A 403 indicates denied access.

Ask the agent to list projects, then summarize backlog tasks for a specific project.
`list_projects` takes no arguments. `get_project`, `list_tasks` and `list_sprints` take projectId. `get_sprint_plan` takes projectId and sprintId. IDs are 24 hexadecimal characters. Results contain API JSON as text. Invalid arguments return JSON-RPC -32602. API failures return isError with no upstream body.

By default only GET tools are exposed. The underlying login token retains account permissions, so use a dedicated least-privilege account and only trusted clients. The agent provider may receive project data. Treat returned content as untrusted. There is no public /mcp endpoint.

### Approving changes from coding agents

Set `SPRINTPILOT_ALLOW_WRITES=true` in the MCP process environment and restart the client. For Codex add the following line under the existing [mcp_servers.sprintpilot] section.

```toml
env = { SPRINTPILOT_ALLOW_WRITES = "true" }
```

Use a trusted client that supports MCP form elicitation and presents the form to a human. Clients without form support retain five read tools. The adapter trusts the client to collect approval. Never auto-accept forms. Check the workspace, path and JSON before checking the approval box and submitting. One change can await approval at a time for up to two minutes. A decline, cancellation or timeout before approval sends nothing. If a request fails after approval, check current state before retrying. Normal API permissions and validation apply.

| Tool | Arguments |
| --- | --- |
| create_project | name, optional description |
| create_sprint | projectId, name, optional goal, startDate and endDate (YYYY-MM-DD) |
| create_task | projectId, title, optional description, status, priority and either sprintId or parentTaskId. Omit both for backlog. |
| update_task | projectId, taskId and one or more of status, description or sprintId. Supply statusReason when leaving Done. Optional expectedStatus checks the current status. Null sprintId returns a task to backlog. Moving a parent moves its subtasks. |
| comment_task | projectId, taskId, body |
| create_feature | projectId, title, optional description |
| set_feature_completed | projectId, featureId, completed (boolean) |

Example request: “Create a high-priority backlog task to fix login redirects in the web project.” No delete or bulk tools are provided.


## Write permissions and version history

Project owners can edit project and sprint settings, create and assign tasks, change sprint plans, and edit every task or subtask. A project member can edit a task or subtask only while directly assigned to that item. Assignees can change its title, description, priority, workflow status and dates, add comments and attach images. Assignment, task creation, sprint placement, ordering, dependencies, sprint changes and canvas edits remain project-owner operations. Viewers remain read-only. Every route enforces these rules using the authenticated identity.

Task, sprint and project sprint-order documents keep a monotonically increasing `version` and internal `versionHistory` entries with the authenticated actor ID, server timestamp and changed fields. The history is stored in MongoDB but excluded from ordinary API responses. New documents start at version 1; existing documents begin recording history with their first post-deployment change. Deploy the backend before the frontend permission controls.

## Account and personal apps API

All routes need a bearer token. Errors use the standard `{ statusCode, message, error }` shape.

| Route | Purpose |
| --- | --- |
| `GET /auth/me` | `{ id, email, name, hasPassword }` |
| `PATCH /auth/profile` | Change the display name: `{ name }` (1 to 100 characters) |
| `POST /auth/password` | `{ currentPassword, newPassword }` (12 to 128 characters), returns 204. Tokens already issued stay valid until they expire. |
| `GET /apps/:kind` | List your items. `kind` is `note`, `sheet`, `canvas` or `event`. Only events include `data`. |
| `POST /apps/:kind` | Create from `{ title, data? }` |
| `GET /apps/:kind/:id` | Read one item |
| `PATCH /apps/:kind/:id` | Save `{ title, data, revision }`. A stale `revision` returns 409. |
| `DELETE /apps/:kind/:id` | Delete, returns 204 |

Items are private to the user who created them and are not shared with workspaces. `data` is `{ text }` for notes, `{ cells: { "A1": "..." } }` (A1 to Z200) for sheets, `{ scene }` for canvases, and `{ allDay, start, end, color, location, description }` for events. All-day events use `YYYY-MM-DD`; timed events use UTC timestamps. Limits per user: 200 notes, 100 sheets, 50 canvases, 1000 events.

Deploy the backend before a frontend that uses these routes.
