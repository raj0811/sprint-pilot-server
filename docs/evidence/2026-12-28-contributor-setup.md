# 2026-12-28 Contributor setup

Understand, Document, Test and Review. Improve first-run instructions and environment examples for both apps. GPT-6, reasoning effort unknown. Used the session model for cross-checking source, manifests and Markdown via PowerShell, Git and Node.js.

Added the root README.md, updated both app READMEs and .env.example files, and added this record in each app. Preserved pending API and permission edits. Left JWT_SECRET blank to require a private local key. No license chosen or runtime changes.

Git status, git diff and git diff --check reviewed. Node assertions verified 18 local links, app README npm run scripts and 17 template settings across both apps, including backend rejection of a blank secret and acceptance of an ephemeral key. Only Git line-ending warnings. Skipped app lint, type checks, test suites, builds and live startup for documentation and template changes. No installs, errors, human interventions, commits, PRs, deployment or automation.
