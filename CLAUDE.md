# CLAUDE.md

## Project
A teaching repository for TypeScript and Angular. Each step is exactly one commit that adds one small
feature; the commit message explains the step in detail. The app is deliberately useless.
**Read `docs/PLAN.md` completely before doing anything. It defines the steps, the commit message template and the workflow.**

Status: the series is complete (steps 01 to 37, tags `step-01` to `step-37`). `docs/SUMMARY.md` is the overview, and section 13 of the plan lists where the build deviated from the plan. History is only rewritten on request.

## The person you work with
- Senior C#/C++ desktop developer (WPF, WinUI3, Qt), new to web development, TypeScript and Angular.
- Chat and repository content: English.

## Stack (same basic setup as `D:\GitHub_Projects\plantops-dashboard`, do not change without asking)
- Angular 21, standalone components, signals, zoneless, `@if/@for/@switch`, TypeScript strict, SCSS.
- ESLint + Prettier as in plantops. No PrimeNG, no CDK, no other runtime dependency.
- Components: `OnPush`, `inject()`, `input()/output()`, typed everything, no `any`.

## Working rules
1. One step = one commit. Every commit must pass `npm run lint`, `npm run build`, `npm test` (each script from the step that introduces it, see `docs/PLAN.md` section 7).
2. Do not use concepts that earlier steps have not introduced.
3. Push every step (commit and `step-NN` tag) right after it is verified green. Force-push (`--force-with-lease`, named tags) only to amend a step the learner asked to change. Never add "fix" commits: amend the affected step (see `docs/PLAN.md` section 8).
4. Do not add features, dependencies or files beyond the step list.
5. Do not modify `plantops-dashboard`.
