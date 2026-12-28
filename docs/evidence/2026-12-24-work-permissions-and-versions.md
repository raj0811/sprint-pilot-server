# Task, sprint and subtask permissions

- Stage: Build, Test, Review, Document
- Objective: Restrict edits to project owners and directly assigned task or subtask members, and persist versioned change attribution.
- Model and reasoning effort: unknown.
- Selection rationale: enforce the shared authorization contract at the backend and reflect it in dashboard controls.
- Capabilities used: repository inspection, implementation, fixture-based browser verification, backend unit and HTTP tests.
- Human input: requested owner or assignee edit access, database recording of changes, actor and time.
- Engineering decisions: sprint and planning changes, task creation, assignment, placement, ordering, dependencies and canvas writes are owner-only. Directly assigned members can edit task details, status and dates, comments, and attachments. The database stores versioned actor, timestamp and changed-field entries atomically; ordinary API responses omit the internal history. Existing documents begin recording history on their first change after deployment.
- Backend files: authorization guards/controllers/services, task/sprint/project schemas, version plugin and tests.
- Frontend files: dashboard permissions, task board controls and documentation.
- Checks: backend build passed; unit tests passed (17 files, 105 tests); HTTP end-to-end tests passed (35 tests); lint completed with warnings; browser fixture passed editor and sprint-lead restrictions, assigned subtask editing and unassigned-task restriction.
- Limitations: verification used mocked HTTP/browser data and Mongoose command assertions; no live MongoDB deployment or historical backfill was run. One lint warning is in the touched task service.
- Commit or PR: none. Deployment: none.
