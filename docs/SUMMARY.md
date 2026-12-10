# Summary of the series

37 steps, one commit each (`step-01` to `step-37`), plus commit 0 with the plan. The app is a deliberately useless
to-do list. The commit message of each step is the lesson; this file is the map.

Final state: Angular 21 (standalone, zoneless, signals, `OnPush`), TypeScript strict, SCSS, Vitest, ESLint and
Prettier. 46 unit tests. Production build: 287.53 kB initial JavaScript (79.02 kB transferred) plus one lazy chunk.

## What the app does at the end

- Shows a list of to-dos (three built-in, two loaded from `public/todos.json`), each with a status mark, a toggle
  button, a creation date and a "Details" link.
- Adds a to-do from a validated text field (`Validators.required`).
- Has a click counter with a derived "is even" line, a ticker that counts by itself, and a status line for the load.
- Has three pages: the list (`/`), About (`/about`, lazy) and a detail page (`/todos/:id`); unknown addresses lead back
  to the list.

## The steps by theme

The plan groups the same steps into Part A (01 to 09), Part B (10 to 18), Part C (19 to 26) and Part D (27 to 37); the themes below are a little finer.

### Toolchain (01 to 05)

| Step | Topic | Key points |
| --- | --- | --- |
| 01 | Minimal app | Generated project reduced to one root component; `npm start` |
| 02 | Bootstrapping | `index.html`, `main.ts`, `app.config.ts`, ES modules, zoneless |
| 03 | Build configuration | `package.json` scripts and dependency groups, `angular.json` targets, lock file |
| 04 | TypeScript configuration | What `strict` and the extra flags reject, with real compiler messages |
| 05 | Lint and format | ESLint, Prettier, `.editorconfig`, the `OnPush` rule |

### Components, signals, first types (06 to 09)

| Step | Topic | Key points |
| --- | --- | --- |
| 06 | Component and binding | `@Component`, decorators, `{{ }}`, basic types, inference |
| 07 | Pure function, first test | `greeting`, `describe`/`it`/`expect` |
| 08 | Events and signals | `(click)`, `signal`, `set`/`update`; why a plain field does not update an `OnPush` view |
| 09 | Derived state | `computed()`, dependency tracking |

### The type system (10 to 18)

| Step | Topic | Key points |
| --- | --- | --- |
| 10 | Interface, array, `@for` | Structural typing, `track` |
| 11 | Optional and readonly | `?`, `readonly`, `@if`/`@else` |
| 12 | Literal and union types | `'open' \| 'done'` |
| 13 | Enum versus `as const` | What each compiles to, `keyof typeof` |
| 14 | Utility types | `Omit`, `Partial`, `Pick`, `Readonly`, `Record` |
| 15 | Null safety | Narrowing, `?.`, `??` |
| 16 | `unknown` and type guards | Why `any` is avoided, `isTodo(x): x is Todo` |
| 17 | Generics | `findById<T extends { id: number }>` |
| 18 | Discriminated unions | `LoadState`, `@switch`, the `never` check |

### Angular building blocks (19 to 26)

| Step | Topic | Key points |
| --- | --- | --- |
| 19 | `input()` | `TodoItem` child component, `input.required` |
| 20 | `output()` | `emit`, one-way data flow |
| 21 | Classes | Access modifiers, `implements`, `TodoStore`, `Clock` |
| 22 | Service and DI | `@Injectable`, `inject()`, state in a signal |
| 23 | `InjectionToken` | Injecting an interface, deterministic tests |
| 24 | Adding a to-do | Immutable updates instead of `push` |
| 25 | Pipes | `date` pipe, custom pure pipe |
| 26 | Reactive form | Typed `FormControl`, validators |

### Asynchronous data (27 to 32)

| Step | Topic | Key points |
| --- | --- | --- |
| 27 | Promises | `Promise<T>`, `async`/`await`, `try`/`catch` |
| 28 | Loading state in the service | `LoadState` as a signal |
| 29 | RxJS basics | `Observable`, `pipe`, `subscribe`, unsubscribe, `catchError` |
| 30 | `toSignal` | Observable to signal, initial value |
| 31 | `HttpClient` | `provideHttpClient`, `get<T>`, `public/todos.json`, `toLoadState` |
| 32 | Validating outside data | A type argument is a claim, `parseTodoList` |

### Application structure and delivery (33 to 37)

| Step | Topic | Key points |
| --- | --- | --- |
| 33 | Routing | `provideRouter`, `<router-outlet>`, `routerLink`, shell component |
| 34 | Route parameters | `:id`, `withComponentInputBinding()`, `parseId`, catch-all |
| 35 | Lazy loading | `loadComponent`, dynamic `import()`, lazy chunk in the build |
| 36 | Component test | `TestBed`, fixture, `setInput`, DOM assertions |
| 37 | Production build | Chunks, hashes, budgets; README table of all steps |

## Concepts and where they are introduced

| Concept | Step |
| --- | --- |
| ES modules, `import`/`export` | 02 |
| `strict` and compiler flags | 04 |
| Decorators, `@Component` | 06 |
| Signals, `computed` | 08, 09 |
| `interface`, structural typing | 10 |
| Union and literal types | 12 |
| `as const` versus `enum` | 13 |
| Narrowing, `unknown`, type guards | 15, 16 |
| Generics | 17 |
| Discriminated unions | 18 |
| `input()` and `output()` | 19, 20 |
| Dependency injection, `InjectionToken` | 22, 23 |
| Immutable updates | 24 |
| Reactive forms | 26 |
| Promises | 27 |
| RxJS, `toSignal` | 29, 30 |
| `HttpClient` | 31 |
| Runtime validation | 32 |
| Router, parameters, lazy loading | 33, 34, 35 |
| `TestBed` | 36 |

## Principles the series follows

- A step uses only what earlier steps taught, plus its one new concept.
- Logic lives in pure functions and plain classes with unit tests; components and services wire them together.
  `TestBed` appears only in step 36.
- Data from outside the program is `unknown` until it has been checked.
- Components read signals; Observables stay at the edges and are converted with `toSignal`.
- State shared between pages lives in a root service, not in a component.
- Every revision builds, lints and tests green; the learner can check out any tag and run it.

## Where to look next

The plan (`docs/PLAN.md`) lists the rules and the original step table; its section 13 records where the finished
series deviates from it. Suggested exercises beyond the series: extend `isTodo` to check `priority` and `createdOn`,
add a delete button, replace the static JSON file with a real server, test the page components.
