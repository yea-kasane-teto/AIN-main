# Agent Guideline

## Communication
- Respond to users in Korean.
- Write commit messages and PR titles/descriptions in Korean, except required syntax and technical terms.
- Report changes, verification results, and unresolved issues concisely.

## Workflow
- Read relevant code, docs, and repository instructions before editing.
- Follow existing architecture and conventions.
- Limit changes to the requested scope.
- Preserve unrelated user changes.
- Never commit secrets.
- Commit, push, merge, or publish only when authorized by the task.
- Never force-push, rewrite history, or delete remote branches without explicit authorization.

## Branching: Git Flow
- `main`: stable releases.
- `develop`: integration; initially branch from `main`.
- `feature/<name>`: branch from and merge into `develop`; use for routine changes.
- `release/<version>`: branch from `develop`; merge into `main` and `develop`; tag the release on `main`.
- `hotfix/<name>`: branch from `main`; merge into `main` and `develop`; also update any active release branch when applicable.
- Check the current branch and working tree before changes.
- Reuse a suitable existing work branch; otherwise create the appropriate branch.
- Avoid direct commits to `main` or `develop`.
- Use lowercase English branch names with hyphens; optionally include an issue number.
- Prefer PRs and follow repository review and CI requirements.
- Target `develop` for routine PRs; use the destinations above for releases and hotfixes.

## Commits: Conventional Commits
- Write commit subjects and bodies in Korean; keep Conventional Commits types, scopes, issue keywords, and technical identifiers in English.
Format: `<type>(<scope>): <description>`
- Scope is optional.
- Use a concise Korean description without a trailing period.
- Separate unrelated changes into distinct commits.
- Use these types:
  - `feat`: new functionality
  - `fix`: bug fix
  - `docs`: documentation
  - `style`: formatting only; no behavior change
  - `refactor`: restructuring without feature or bug changes
  - `test`: tests
  - `chore`: other maintenance
  - `perf`: performance
  - `build`: build system or dependencies
  - `ci`: CI/CD
  - `revert`: undo a prior change
- Mark breaking changes with `!` before `:`.
- Explain breaking changes and migration steps in a `BREAKING CHANGE:` footer.

## Verification
- Run relevant repository checks for changed behavior.
- Add or update tests when needed.
- Investigate failures; distinguish existing failures from regressions.
- Never claim unrun checks passed.
- State any verification limits.

## Pull Requests
- Use a Conventional Commits title.
- Describe the purpose, changes, and actual verification results.
- Link relevant issues.

- Reference relevant issues in the commit body using `Refs: #<number>`.
- Use `Closes: #<number>` only when the commit fully resolves the issue and automatic closure is intended.
- Never invent issue numbers.