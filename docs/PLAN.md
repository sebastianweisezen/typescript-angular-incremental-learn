# Implementation Plan: TypeScript + Angular, learned one commit at a time

This file is the brief for a Claude Code chat. Read it completely before doing anything, then execute it.
`CLAUDE.md` in the repository root holds the short version of the rules.

## 1. Purpose

A teaching repository. The app is deliberately useless; its only job is to teach TypeScript and Angular
to one learner. The learner checks out the revisions from first to last, runs each one, and reads the
commit message to understand how the new behaviour was implemented.

**The commit message is the lesson. The code is the example.**

## 2. The learner

- Senior C#/C++ desktop developer (WPF, WinUI3, Qt). New to web development, TypeScript and Angular.
- Knows Git.
- Everything in this repository is in **English**: code, comments, UI text, docs, commit messages.
- Compare to C#/WPF concepts where it genuinely helps (for example: component = view + code-behind,
  service + DI, `signal` ~ observable property, `@for` ~ ItemsControl, interface ~ C# interface but structural).
  Do not force analogies that do not fit.

## 3. Non-negotiable rules

1. **One step = exactly one commit.** Never split a step over several commits, never combine steps.
2. **Every commit builds, lints and passes tests on its own.** A revision that does not run is a defect.
3. **Minimal increments.** One new concept (or two closely tied ones) per step. Doc-only steps (02 to 04)
   change no code. If a step needs more than about 60 changed lines of hand-written TypeScript, HTML and
   SCSS, split the step. Config files, docs, lock files and generated files do not count.
4. **Do not use anything that has not been introduced yet.** A step may only use concepts from earlier
   steps plus the one it teaches. No unexplained syntax. If something unexplained is unavoidable, explain
   it in one sentence in the commit message under "Needed here, explained later".
5. **The commit message must be comprehensive and detailed** (template in section 6). It must stand alone:
   a learner reading only this message and the diff understands what changed, why, and how it works.
6. **No `any`, no unexplained type assertions (`as`), no non-null assertion (`!`)** except in a step that
   teaches exactly that.
7. **Push every step.** Right after a step is committed, tagged and verified green, push it (section 8).
   Never push a red revision. Force-pushing is allowed only to amend a step, only with
   `--force-with-lease`, only to this repository's `main` and `step-NN` tags, and only when the learner asked
   for the amendment.
8. **Tests grow with the code.** From step 07 on, every step that adds logic outside a template adds or
   extends a unit test. Until step 36 introduces `TestBed`, tests cover only pure functions and plain
   classes, so put logic into such functions instead of into components or services that need injection.
9. Before each commit run the checks in section 7 and read the real output. Do not claim success without it.
10. Do not add features, dependencies or files beyond the step list. Propose changes instead.

## 4. Prerequisites (check first, stop and ask if missing)

- Working directory: `D:\GitHub_Projects\typescript-angular-incremental-learn`
- It is a Git repository (`git status` works) with a GitHub remote `origin` configured (`git remote -v`)
  and the ability to push (`git push --dry-run origin main` or `gh auth status`). The learner creates the
  repo. If it is missing or pushing is impossible, stop and tell the learner. Do not run `git init` yourself.
- Resuming: if `step-NN` tags already exist, the series is in progress. Continue with the next step;
  do not redo finished ones.
- Node >= 24 and npm available (`node -v`, `npm -v`).
- The folder currently contains `docs/` (this plan). That is expected.
- Windows / PowerShell. Use `git commit -F <file>` for long messages (write the message to a temp file
  outside the repository, never commit it).

## 5. Baseline setup (same as the learner's `plantops-dashboard` project)

Reference project: `D:\GitHub_Projects\plantops-dashboard` (read-only, do not modify it). Inspect its
`package.json`, `tsconfig.json`, `.prettierrc`, `.editorconfig`, `eslint.config.js` and `.gitignore`, and
mirror them. Always inspect the installed versions and the official docs for them; never copy config
from another major version.

| Aspect | Setting |
| --- | --- |
| Angular | 21.x, standalone components only (no NgModules), signals, zoneless, new control flow `@if/@for/@switch` |
| TypeScript | ~5.9, `strict` plus the extra flags from plantops `tsconfig.json` |
| Styles | SCSS |
| Tests | Whatever runner the CLI configures (Vitest in Angular 21). Inspect, do not swap |
| Lint / format | ESLint (`angular-eslint`, `typescript-eslint`) + Prettier, config as in plantops |
| Node | 24, `"packageManager": "npm@..."` as in plantops |
| Not used | PrimeNG, CDK, any UI/state/chart library. Runtime dependencies are the Angular ones only |

Components always: `ChangeDetectionStrategy.OnPush`, `inject()` for DI, `input()` / `output()` signal APIs,
selector prefix `app`.

## 6. Commit message template

Subject line: `step NN: <what the step adds, imperative, max ~70 chars>`

Body (wrap at about 100 characters; use these headings, skip one only if truly empty):

```
Goal
  One or two sentences: the new behaviour visible when the learner runs the app.

What changed
  - path/to/file.ts: what was added or modified, and why in this file.

How it works
  The detailed explanation. Walk through the code in the order it executes or is read.
  Quote the key lines. Explain every new keyword, syntax and API used for the first time.
  Separate "TypeScript:" and "Angular:" sub-sections where both are involved.

Why it is done this way
  Alternatives and why they were not chosen. Common pitfalls and error messages the learner may meet.

Compare to C# / WPF
  Only if a comparison genuinely helps.

Try it yourself
  2-4 concrete experiments (change X, observe Y; introduce a type error and read the compiler message).

Needed here, explained later
  Only if rule 3.4 applies.

Next step
  One sentence teaser.
```

Quality bar: if the explanation would not let a C# developer rebuild the step from scratch, it is too thin.

## 7. Checks before every commit

Run, in this order, and read the output:

```
npm run lint
npm run build
npm test
```

A script is only required once the step that introduces it exists: `npm run build` from step 01,
`npm run lint` and `npm run format:check` from step 05, `npm test` from step 07 (the CLI's test command
fails when there are no spec files; check `ng test --help` for a pass-with-no-tests option, otherwise
steps 01 to 06 simply do not run tests and the commit messages say so). Run `npm run format` before
`format:check`.

Also start the app once (`npm start`) and verify the behaviour of the step in a browser when the step changes
visible behaviour. If a browser tool is available, use it; otherwise state clearly that it was not
verified visually.

After committing: `git status` is clean, and `git show --stat HEAD` contains only the files that belong to
the step. Tag the commit `step-NN` (lightweight tag is fine, e.g. `step-07`), then push (section 8).

## 8. Git workflow, pushing, amending

- Work on `main`. History is linear.
- Commit 0 (before step 01) is `chore: add learning plan` with only `docs/PLAN.md` and `CLAUDE.md`.
- Tags `step-01` ... `step-NN` mark the step commits so the learner can `git checkout step-07`.
- **Push after every step**, in parallel with the work: `git push origin main` and `git push origin step-NN`
  (first push of the series: `git push -u origin main`). Commit 0 is pushed too. If a push fails, stop and
  report; do not continue with the next step.
- The learner may be checking out revisions while the series is still being built. Therefore history that
  is already pushed is only rewritten on request (amending, below), never otherwise.
- **Amending a step** (the learner is unhappy with an explanation or the code):
  1. If it is the latest commit: `git commit --amend -F <file>`.
  2. If it is an earlier step: `git commit --fixup=reword:<hash>` (message-only change) or a normal
     `--fixup=<hash>` with staged changes, then
     `$env:GIT_SEQUENCE_EDITOR='true'; git rebase -i --autosquash <hash>~1`
     (interactive editors are not available; the env variable accepts the generated todo list).
     Resolve conflicts if later steps touched the same lines, then re-run the checks of section 7 for
     **every** step from the amended one onward.
  3. Rebase changes all later hashes and leaves the old tags behind. Re-tag every step by its subject:
     `git tag -f step-NN <new-hash>` (find hashes with `git log --oneline --grep="^step NN:"`).
  4. Everything is pushed, so after every amend: `git push --force-with-lease origin main`, then
     `git push --force origin step-NN` for each re-tagged step (name the tags, not `--tags`), and tell the
     learner to run `git fetch --all --tags --force` and re-checkout.
  Always tell the learner exactly which commits were rewritten (old and new hash per step).
- If a change would affect several steps (a bug in an early step), fix it in the earliest affected step and
  carry it forward by rebase. Never add "fix" commits to the history.

## 9. The steps

Each row is one commit. The "Teaches" column is the focus of the commit message; the code stays minimal.
The domain is a trivial to-do list, because it needs no explanation and lets the code stay small.
The learner may adjust the list; if a step proves too big, split it and renumber.

Ordering principle: a concept is taught before any later step uses it. Where a step cannot avoid using
something not yet taught (steps 01 to 05 only), its message lists it under "Needed here, explained later" and
the table below says where it is explained. Tests start early (step 07) and each later step that adds testable
logic extends the test suite; component-level testing with `TestBed` comes at the end (step 36).

### Part A: foundation

| # | Title | Teaches |
| --- | --- | --- |
| 01 | Minimal running app | Generate the project, strip it to one root component showing static text, and make it run (`npm start`). Initial `README.md` explaining how to run and how to check out steps. Code is not explained in depth here: the message names what exists and points forward (decorators, `import`/`export`, classes and `bootstrapApplication` are listed under "Needed here, explained later" and covered in steps 02 and 06) |
| 02 | Bootstrapping and ES modules | Doc-only step (README section "Project tour"). `index.html` (`<app-root>`), `main.ts` (`bootstrapApplication`), `app.config.ts` (providers, zoneless). Explains `import`/`export` and ES modules using these three files |
| 03 | Build configuration | Doc-only step. `angular.json` (build and serve targets), `package.json` scripts and dependency groups, `package-lock.json`, `node_modules`, what `npm start`/`build`/`test` actually run |
| 04 | TypeScript configuration | Doc-only step. `tsconfig.json`: what `strict` switches on (`strictNullChecks`, `noImplicitAny`, ...) and the extra flags (`noImplicitReturns` etc.), with a tiny deliberate error for each shown in the message, not committed |
| 05 | Lint and format tooling | ESLint + Prettier + `.editorconfig` as in plantops. Explain what each tool does and the `OnPush` rule. No app behaviour change |
| 06 | Component class and template binding | `@Component` decorator metadata (selector, template, styles, `changeDetection`), the decorator syntax itself, a class with a typed field, `{{ }}` interpolation, `string`/`number`/`boolean` and type inference |
| 07 | Pure function and first unit test | `greeting(name: string): string` in its own file, parameter and return types, `export`/`import` in practice, first test with the configured runner (`describe`/`it`/`expect`), shown in the component via the field from step 06 |
| 08 | Events and signals | Event binding `(click)`, `signal<number>()`, `.set()/.update()`, reading `count()` in the template. Explain why a plain field would not update the view in a zoneless/OnPush app |
| 09 | Derived state | `computed()`, why derived values are not stored, the dependency tracking idea |

### Part B: TypeScript types in a small data model

| # | Title | Teaches |
| --- | --- | --- |
| 10 | Interface and typed array | `interface Todo`, array type `Todo[]`, structural typing, `@for` with `track` (first use of `@for`, explained here) |
| 11 | Optional properties and `@if` | `?` properties, `@if`/`@else`, `readonly`, what compile error appears when a required field is missing |
| 12 | Literal and union types | `type TodoStatus = 'open' \| 'done'`, why this beats `string` here, `[class.done]` binding |
| 13 | Enums versus unions, `as const` | `enum`, `as const` objects and `keyof typeof`, why modern TypeScript code often avoids `enum`, what each compiles to |
| 14 | Utility types | `Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Readonly<T>`, `Record<K, V>` on the `Todo` type (for example `NewTodo = Omit<Todo, 'id'>`), unit tested where a function uses them |
| 15 | Null safety and narrowing | `strictNullChecks` in practice, `find()` returns `T \| undefined`, narrowing with `if`, optional chaining `?.`, nullish coalescing `??`, unit tested |
| 16 | `unknown`, `any` and type guards | Why `any` is banned here, `unknown`, `typeof`/`in` narrowing, a user-defined type guard `isTodo(x: unknown): x is Todo`, when `as` is dangerous. Unit tested. Prepares step 30 (JSON from the network) |
| 17 | Generics | A small generic function (for example `findById<T extends { id: number }>`), type parameters and constraints, inference at the call site, unit tested |
| 18 | Discriminated unions | `LoadState` = loading \| loaded \| error with a `kind` field, exhaustive `@switch`, the `never` trick for exhaustiveness, unit tested. *(As built: the union also had an `idle` case until step 31, and the `never` check lives in a TypeScript function; see section 13.)* |

### Part C: Angular building blocks

| # | Title | Teaches |
| --- | --- | --- |
| 19 | Child component with `input()` | Extract `TodoItemComponent` *(built as `TodoItem` in `todo-item.ts`, see section 13)*, `input.required<Todo>()`, `imports: []`, parent passes data via `[todo]` |
| 20 | `output()` events | `output<number>()`, `.emit()`, `(toggled)` in the parent, one-way data flow |
| 21 | Classes, access modifiers, `implements` | Plain TypeScript, no Angular: a `TodoStore` class with `private`/`readonly` members and a constructor, an interface `Clock` and a class `SystemClock implements Clock`, interface versus implementation, used manually (`new`) and unit tested with a fake clock |
| 22 | Service and dependency injection | `@Injectable({ providedIn: 'root' })`, `inject()`, state held in a signal inside `TodoService`, components read it. Compare to C# DI. Builds on the class knowledge of step 21 |
| 23 | `InjectionToken` | `InjectionToken<Clock>` provided in `app.config.ts`, injecting an interface instead of a class, why this makes tests deterministic (same idea as `APP_TODAY` in plantops). Used for a "created on" date |
| 24 | Add a todo | Immutable updates (`[...list, item]`), why not `push`, a button that adds a generated todo (no text input yet). The update logic is a pure function `addTodo(list, title)`, unit tested; the service only calls it |
| 25 | Built-in pipes and a custom pipe | `date` pipe, then a tiny custom `@Pipe` (pure), standalone pipe `imports` |
| 26 | Reactive typed form | `FormControl<string>`, `[formControl]`, `Validators.required`, validation message, `nonNullable`. Adds text input for step 24's add action |

### Part D: Async, HTTP, routing

| # | Title | Teaches |
| --- | --- | --- |
| 27 | Promises and `async/await` | A plain async function with a simulated delay, `Promise<T>`, `await`, `try/catch`, unit tested with the runner's async support. No Angular involved |
| 28 | Loading state in the service | `TodoService` loads seed data with the async function of step 27 (the transition logic stays in pure, tested functions) and exposes `LoadState` from step 18 as a signal, template shows the three states |
| 29 | RxJS basics | `Observable`, `of`/`timer`, `pipe`, `map`, `subscribe`, unsubscription and what happens without it, the error channel and `catchError`. Standalone, no HTTP yet. Pure operator chains unit tested |
| 30 | `toSignal` | `toSignal()` as the bridge from Observable to signal, initial value, why the template should read signals, not subscribe |
| 31 | `HttpClient` with a static JSON file | `provideHttpClient()`, `public/todos.json`, typed `get<Todo[]>()` fed into `toSignal`, replaces the simulated loader of step 28. Short Observable versus Promise comparison |
| 32 | Validating external data | Why the type argument of `get<T>()` is a claim, not a check; validate the response with the type guard from step 16 (pure, unit tested) and show the error state from step 18 using `catchError` from step 29. *(As built: `parseTodoList` throws inside `map`, and the `catchError` sits in `toLoadState` from step 31.)* |
| 33 | Routing | `provideRouter`, `Routes`, `<router-outlet>`, `routerLink`, a list page and an "about" page. *(As built: the old root component became `TodoListPage`; `App` is only the shell.)* |
| 34 | Route params | `:id` route, `withComponentInputBinding()`, a detail page. *(As built: also the `**` catch-all and the pure function `parseId`.)* |
| 35 | Lazy loading | `loadComponent`, what it does to the bundle (compare `ng build` output before and after) |
| 36 | Component test with TestBed | Testing `TodoItem` (inputs, output emit, DOM assertion), `fixture.componentRef.setInput`, how `TestBed` relates to the real DI |
| 37 | Production build and wrap-up | `ng build` output explained (bundles, hashing, budgets), final README with a table of all steps and what each teaches. Last commit of the series. *(As built: also `docs/SUMMARY.md`, this retrospective, and `isFinished = true`.)* |

## 10. Execution procedure

1. Run the prerequisite checks (section 4). Print what you found.
2. Read the plantops reference files (section 5). Check `ng version` / `ng new --help`.
3. Make commit 0 (this plan + `CLAUDE.md`), unless it already exists in history.
4. For each step in order:
   1. State in one line which step you start.
   2. Implement only that step.
   3. Run the checks (section 7); fix until green.
   4. Write the commit message file following section 6, commit with `git commit -F`, tag `step-NN`.
   5. Push the commit and the tag (section 8). Only now is the step finished.
   6. Do not continue to the next step if anything is red or a push failed.
5. Scaffolding note for step 01: `ng new` into a non-empty folder (it contains `docs/`) may refuse.
   If so, scaffold into a temporary sibling folder and copy the result in, excluding `.git`, `node_modules`.
   Use flags that match the baseline (SCSS, zoneless, no SSR, no AI config files, `--skip-git`); verify the
   exact flag names with `ng new --help` first. Then remove the placeholder content so the app is minimal.
6. After the final step, verify the whole series (section 11) and report. Any amend from verification is
   force-pushed as described in section 8.

## 11. Whole-series verification (after the last step)

For every tag, in a separate worktree so the main working tree is untouched:

```
git worktree add ..\_verify step-NN   # then in that folder:
npm ci ; npm run lint ; npm run build ; npm test
git worktree remove ..\_verify --force
```

Collect the results into a table (step, lint, build, test) in the final report. Any failure is fixed by
amending the affected step as described in section 8 and re-verifying all later steps.

## 12. Definition of done

- All steps exist as one commit each with tags `step-01`...`step-37` (or the adjusted count).
- Every revision passes lint, build and tests; the behaviour described in its "Goal" is observable.
- Every commit message follows the template and is detailed enough to teach the step alone.
- Every step commit and tag is pushed to `origin`, and `origin/main` equals local `main` at the end.
- The final report lists the steps, the verification table, anything that deviated from this plan and why.

## 13. Retrospective: where the finished series deviates from this plan

Written after step 37. The plan above stays as the original brief; this section records what was done differently
and why. The commit messages describe the final behaviour of each step.

**Code and structure**

- **`TodoItem`, not `TodoItemComponent` (steps 19 to 36).** The Angular 21 style guide drops the `Component` suffix
  (the generator produced `app.ts` with class `App`), so the child component is `TodoItem` in `todo-item.ts`.
- **`todo-service.spec.ts` was deleted in step 23.** Once `TodoService` injects the clock token, `new TodoService()` no
  longer works outside an injection context. Rule 8 forbids `TestBed` before step 36, so the logic was already in pure
  functions and `TodoStore`, which keep their tests.
- **`LoadState` had an extra `idle` case (steps 18 to 30).** Nothing was loaded until a button was pressed. Step 31 removed it
  because the request now starts by itself.
- **The `never` check is in a function, not in the template (step 18).** A `@default never;` block together with `@let`
  broke the build, so the exhaustiveness check lives in `loadStateLabel`/`assertNever`, and the template lists all cases.
- **Step 31 removed the simulated loader.** `fake-api.ts` and its spec were deleted, `toLoadState` and `errorMessage`
  were added to `rx-utils.ts`. `provideHttpClient()` is kept although Angular 21 works without it (the message says so).
- **Step 32:** `parseTodoList` throws inside `map`; the `catchError` that shows the error state is the one in
  `toLoadState` from step 31, not a new one.
- **Step 33:** the former root component became `TodoListPage`; `App` is only the navigation plus `<router-outlet />`.
- **Step 34** also added the `**` catch-all route and the tested pure function `parseId`.
- **Step 37** also set `isFinished = true` in the app and added `docs/SUMMARY.md` and this section. As the last step, it
  was amended once for that.

**Process**

- **Verification (section 11)** used one worktree per tag with `node_modules` linked from the main checkout instead of
  `npm ci` per tag. This is safe because dependencies only changed in step 05. Steps 01 to 04 were verified with build
  only, steps 05 and 06 with lint and build, from 07 on with all three.
- **`npm run format`** ran before `format:check` and lint at every step that has the scripts, as section 7 says; it is not
  listed in the template of section 7.
- **Amending (section 8)** was done with `git filter-branch --msg-filter` (message-only changes) and, for the latest commit,
  `git commit --amend`, not with `--fixup` and rebase. The result is the same: linear history, re-tagged, force-pushed.
  Rewritten once each: commit 0 (a BOM in its subject), steps 04 and 06 (text errors), step 08 (a stray `.bak` file),
  steps 09, 10, 13 and 29 (wrong statements), step 34 (a weak try-it), step 36 (wording) and step 37 (docs).
- **Commit trailer.** Every message ends with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- **Real error messages.** Compiler and runtime errors quoted in the messages were reproduced by breaking the code
  temporarily, not written from memory.

**Lessons for the next series**

- Check the file naming convention of the generator before writing the plan.
- Write messages as BOM-free UTF-8 with LF line endings, and avoid backticks inside double-quoted PowerShell strings.
- State claims about tool behaviour (linter rules, runtime errors) only after seeing them happen.
