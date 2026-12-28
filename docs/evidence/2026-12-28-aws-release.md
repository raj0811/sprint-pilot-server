# AWS sign-in, MCP verification and backend release • 28 December 2026

## Objective and decisions

Understand, Plan, Build, Test, Review, Ship and Automate. Deploy the NestJS API on single-instance Elastic Beanstalk in Mumbai, protect credentials in Secrets Manager and remove the hosted build dependency when the account quota prevented a build. The operator selected the configured database and integration keys, a new production JWT secret and GitHub main. The operator subsequently chose local backend builds. Amplify retained the GitHub frontend source.

The three deployment turns recorded gpt-6.3-astra at medium effort. Historical selection rationale is unknown. The local Codex evidence archive identifies the turns as C15-03 through C15-05. The interrupted release turn still contains a successful source upload and a failed deploy result.

## Capability evidence

- The local AWS CLI was outside the initial shell path. Checked its version, identified an expired default session, ran browser-based aws login and verified the renewed identity with AWS STS. Credentials and sign-in links are omitted.
- The AWS MCP proxy was invoked from the shell. The first initialization returned an RPC error. The second initialized successfully and tools/list returned eight tools. No AWS MCP business tool invocation was recorded. AWS resource operations used the CLI and CloudFormation.
- Codex used Windows Computer Use in Chrome to select the pending connection and open the GitHub authorization flow. AWS later reported the connection AVAILABLE. The frontend note covers the Amplify workflow.
- Validated network, backend and pipeline templates. Corrected subnet parameter escaping. Configured an HTTPS gateway, private VPC link, service discovery, one Beanstalk instance and a Secrets Manager record with eight settings. The build artifact excludes environment files.

## Verification and unresolved release

Backend lint exited successfully with warnings. npm test passed 105 tests, npm run test:e2e passed 35 and npm run build succeeded. The initial GitHub source required connection authorization and both connection permission names. Source succeeded. CodeBuild reported a zero concurrent build quota.

The revised deploy/pipeline.yml uses a versioned private S3 object and an Elastic Beanstalk action. The build stage and GitHub backend trigger were removed. Running python deploy/release.py --deploy locally repeated tests, built the API, packaged the compiled JavaScript, dependency manifests, Procfile, nginx settings and deploy/register.sh, uploaded the ZIP and started the pinned version. The live pipeline showed only Source and Deploy. Source succeeded. Deployment failed because the pipeline role lacked cloudformation:GetTemplate on the Beanstalk stack. The environment reported No Data. API availability and end-to-end sign-in remain unverified.

Local files include deploy/network.yml, deploy/backend.yml, deploy/pipeline.yml, deploy/release.py and deploy/register.sh. Git main matched bacaa54 at deployment preparation. No deployment commit or PR was recorded. The deployment files remained untracked at the evidence refresh. No remediation or redeployment was performed during documentation.

## Remediation and release (28 December 2026, Claude Code)

Stages: Ship, Test, Document. Model: claude-sonnet-5-6, reasoning effort and selection rationale unknown. The operator asked to check the Mumbai backend pipeline and make it live. AWS CLI ran with the account root session.

- Cause: the pipeline role was missing permissions that Elastic Beanstalk needs. Added them to `deploy/pipeline.yml` and updated the `sprintpilot-pipeline` stack, keeping the Project tag: CloudFormation actions on `awseb-*` stacks, EC2 and Auto Scaling describe, Auto Scaling suspend/resume on `awseb-*` groups, S3 ACL and delete on the SprintPilot prefixes, object reads on AWS Elastic Beanstalk asset buckets, and bucket policy read/create on the regional Elastic Beanstalk bucket.
- One application version was deployed directly with `update-environment` to separate bundle problems from role problems. Execution `76dd80a4-53c1-4bbe-bbed-f78744345735` then passed Source and Deploy on retry.
- Checks: environment Green. Gateway `/api/v1/health` returned 200. Through Amplify, `/api/auth/me` returned 401 and a login with a nonexistent account returned 401.
- Not checked: registration, a successful sign-in, Slack, Google, OpenAI and image upload. Lint and tests were not rerun. The uploaded bundle was reused.
- Follow-up: replace root use with a least-privilege identity. `deploy/` is still untracked.

## Monorepo release setup (28 December 2026, Claude Code)

Stages: Automate, Ship, Document. Model: claude-sonnet-5-6, reasoning effort unknown.

- Failure: the pipeline source had been switched to GitHub `main`, sending the whole monorepo to Elastic Beanstalk, and both runs failed (cause inferred; AWS reported no detail). The S3 source was restored.
- Decision: the CodeBuild concurrency quota is still zero, so `.github/workflows/backend.yml` builds in GitHub Actions and runs `deploy/release.py --deploy`, which now waits for the pipeline result.
- Added `deploy/github.yml` (stack `sprintpilot-github`): GitHub OIDC provider and a role limited to `main` of this repository.
- Amplify: diff deploy enabled for `sprint-pilot-frontend`.
- Checks: `release.py` parses and the API health check returned 200. The workflow has not run yet.

## First GitHub release (28 December 2026, Claude Code)

Stages: Test, Ship, Automate. Model: claude-sonnet-5-6, reasoning effort unknown.

- Run on `4fd04f4` failed at AWS sign-in: the token subject carries owner and repository IDs. Fixed in `deploy/github.yml` (commit `96fac8e`).
- Run on `96fac8e` passed install, tests, build and upload. The Deploy stage failed, also on one retry. A direct `update-environment` of the same version succeeded.
- Added pipeline role access to `resources/_runtime/*` and `resources/templates/*` in the regional Elastic Beanstalk bucket (that bucket is shared with another application). Pipeline runs switching to the previous version and back both succeeded. The exact denied call was not observed.
- A GitHub Actions run has not yet completed successfully.
