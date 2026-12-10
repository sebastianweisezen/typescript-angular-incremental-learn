# TypeScript and Angular, one commit at a time

A teaching repository. The app is deliberately useless; its only job is to teach TypeScript and Angular.
**The commit message is the lesson. The code is the example.**

## How to use this repository

Every step is exactly one commit, tagged `step-NN`. Go through them from first to last:

```
git checkout step-01      # check out a step
npm install               # only needed again if package.json changed
npm start                 # run the app, open http://localhost:4200/
git show                  # read the commit message: it explains the step
git diff step-01 step-02  # or: see exactly what the next step changed
git checkout main         # go back to the latest step
```

List all steps with `git tag` or `git log --oneline`.

## Requirements

Node.js 24 or newer and npm (`node -v`, `npm -v`).

## Commands

| Command | What it does |
| --- | --- |
| `npm start` | Starts the development server with live reload on port 4200 |
| `npm run build` | Compiles the app into `dist/` |
| `npm test` | Runs the unit tests once with Vitest (step 07) |
| `npm run lint` | Checks the code with ESLint (step 05) |
| `npm run format` | Reformats all files with Prettier (step 05) |
| `npm run format:check` | Fails if a file is not formatted (step 05) |

## Project tour

This section explains the project files. Each part says in which step it was added. Later steps changed some files afterwards: for example pp.config.ts gained the clock token (step 23), provideHttpClient() (step 31) and provideRouter(...) (step 33), and pp.ts became a small shell in step 33.

### Bootstrapping (step 02)

The app starts in three small files. Read them in this order.

**`src/index.html`** is the only HTML page. Angular apps are *single page applications*: the browser loads
this one page and JavaScript changes what it shows. Important lines:

- `<base href="/">` tells the browser (and later the router) that all relative URLs start at the site root.
- `<app-root></app-root>` is an empty custom element. It is the *host element* of the root component.
- There is no `<script>` tag in the file. The build tool adds the compiled JavaScript to the page when it
  builds or serves it.

**`src/main.ts`** is the entry point (`"browser": "src/main.ts"` in `angular.json`, see step 03):

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
```

`bootstrapApplication(App, appConfig)` creates the application with `App` as its root component and
`appConfig` as its configuration. It returns a `Promise`; `.catch(...)` prints an error if starting fails
(promises are explained in step 27).

**`src/app/app.config.ts`** holds the application-wide configuration:

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners()],
};
```

`providers` is the list of services and features that are available to the whole app (the dependency
injection system, step 22). At step 02 it contains one entry, `provideBrowserGlobalErrorListeners()`, which
makes Angular report errors that nobody caught (`window` `error` and `unhandledrejection` events) to its
own error handler. `ApplicationConfig` is a *type*: it tells the compiler which properties this object may
have, so a typo in `providers` is a compile error.

**Zoneless.** Older Angular versions loaded a library called `zone.js` that watched every click, timer and
network call to find out when the screen might need updating. Angular 21 does not need it: this app has no
`zone.js` in `angular.json` and no zone provider in `app.config.ts`. Angular instead updates a component
when something it *knows* changed, for example a signal (step 08). That is why this app is "zoneless".

### ES modules: `import` and `export`

Every `.ts` file is a *module*. Nothing in a module is visible to other files unless it is marked
`export`, and other files must `import` what they use:

```ts
export const appConfig = { ... };                 // app.config.ts: make it available
import { appConfig } from './app/app.config';     // main.ts: use it
```

- The names in `{ }` must match the exported names. A file may have several exports.
- `'./app/app.config'` is a path relative to the importing file, without the `.ts` extension.
- `'@angular/platform-browser'` has no leading `./`: it is a package from `node_modules`.
- The build tool starts at `main.ts` and follows the imports; a file that nothing imports is not part of
  the app. This is how it finds all your code.

C# comparison: `import` is closer to `using` plus an assembly reference in one; `export` plays the role of
`public`. A file is not a namespace, it is the unit of visibility.

### Build configuration (step 03)

Two JSON files control how the project is built and which tools are used.

**`package.json`** is the npm manifest, like a `.csproj` plus NuGet references in one file.

- `scripts` are named commands you run with `npm run <name>` (`npm start` and `npm test` need no `run`):

  | Script | Runs | What it does |
  | --- | --- | --- |
  | `start` | `ng serve` | Builds in development mode, serves on http://localhost:4200/, rebuilds on every save |
  | `build` | `ng build` | One production build into `dist/` |
  | `watch` | `ng build --watch --configuration development` | Like `build`, but development mode and rebuilds on every save |
  | `test` | `ng test --no-watch` | Runs the unit tests once (there are none before step 07) |
  | `ng` | `ng` | Runs the Angular CLI directly, e.g. `npm run ng -- version` |

  `ng` is the Angular command line tool (`@angular/cli`). The scripts exist so that you do not need it
  installed globally: npm finds it in `node_modules`.
- `dependencies` are packages the app needs **at runtime** (they end up in the browser bundle):
  `@angular/core`, `common`, `platform-browser`, `compiler` (the core), plus `forms` and `router`, which
  are installed already but first used in steps 26 and 33. `rxjs` (reactive streams, step 29) and `tslib`
  (small helpers the compiled code shares).
- `devDependencies` are only needed **to build and test**: `@angular/build` (the build tool),
  `@angular/cli`, `@angular/compiler-cli` (the template compiler), `typescript` (the compiler), `vitest`
  and `jsdom` (test runner and a fake browser for it, step 07).
- Version ranges: `^21.2.0` accepts any `21.x.y` that is at least 21.2.0. `~5.9.2` accepts only `5.9.x`.
  The exact versions that were installed are written to **`package-lock.json`**, which is committed so
  everybody gets identical packages (`npm ci` installs exactly the lock file; `npm install` may update it).
- `"private": true` stops an accidental `npm publish`. `"packageManager"` records the npm version used.
- `node_modules/` holds the downloaded packages. It is large, generated and listed in `.gitignore`.

**`angular.json`** is the Angular CLI configuration, comparable to MSBuild project settings. It has one
project (this app) with these parts:

- `projectType: "application"`, `sourceRoot: "src"`, `prefix: "app"`. The prefix is why the component
  selector is `app-root`: the CLI and the linter expect selectors to start with `app-`.
- `schematics`: defaults for `ng generate` (for example styles are `scss`).
- `architect` lists *targets*. Each target has a *builder* (the tool that does the work) and options:
  - `build` uses `@angular/build:application`. Options: `browser` is the entry file (`src/main.ts`),
    `tsConfig` the TypeScript settings (step 04), `assets` copies everything in `public/` to the output
    (that is where `favicon.ico` comes from), `styles` are the global stylesheets.
  - `build` has two *configurations*. `production` (the default for `ng build`) turns on optimisation,
    puts a hash into file names so browsers can cache safely (`outputHashing`), and checks size
    `budgets` (a warning above 500 kB initial JavaScript, an error above 1 MB; explained in step 37).
    `development` turns optimisation off and adds source maps so you can debug the original TypeScript.
  - `serve` uses the dev server builder. It reuses the `build` target and defaults to `development`.
  - `test` uses `@angular/build:unit-test` (Vitest). It is configured, but the first test arrives in step 07.

You choose a configuration with `--configuration production` or `-c development`.

### TypeScript configuration (step 04)

TypeScript is JavaScript plus a type checker. The checker is configured by `tsconfig*.json`. Three files
exist, and they build on each other:

- `tsconfig.json`: the shared settings (this section).
- `tsconfig.app.json`: `extends` the shared file for the app. `include` takes every `src/**/*.ts`,
  `exclude` leaves out `*.spec.ts` test files, `"types": []` means "do not load type definitions for
  global libraries automatically", `outDir` is where compiled files would go.
- `tsconfig.spec.json`: the same for tests. It includes the spec files and the global types of the test
  runner (`vitest/globals`, used from step 07).

`tsconfig.json` itself has `"files": []` and `references` to the two others: it does not compile anything
on its own, it just points to the real projects.

**`compilerOptions`** (the TypeScript compiler). Every message below is the real compiler output:

| Option | What it does | Example it rejects |
| --- | --- | --- |
| `strict` | Switch for a group of checks: `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, `useUnknownInCatchVariables`, `alwaysStrict` | see the next rows |
| `strict` > `noImplicitAny` | A value whose type cannot be worked out is an error, not silently `any` (no checking) | `function a(x) {}` gives *Parameter 'x' implicitly has an 'any' type.* |
| `strict` > `strictNullChecks` | `null` and `undefined` are not part of other types | `let s: string = null;` gives *Type 'null' is not assignable to type 'string'.* |
| `strict` > `strictPropertyInitialization` | A class field must get a value | `class P { name: string; }` gives *Property 'name' has no initializer and is not definitely assigned in the constructor.* |
| `strict` > `useUnknownInCatchVariables` | The variable in `catch (e)` is `unknown`, not `any` | `catch (e) { e.message }` gives *'e' is of type 'unknown'.* |
| `noImplicitReturns` | If a function returns a value on one path it must on all paths | *Not all code paths return a value.* |
| `noImplicitOverride` | A method that replaces a base-class method must say `override` | *This member must have an 'override' modifier because it overrides a member in the base class 'B'.* |
| `noFallthroughCasesInSwitch` | A `case` that has code must end with `break`/`return` | *Fallthrough case in switch.* |
| `noPropertyAccessFromIndexSignature` | A key of a dictionary type must be read as `d['foo']`, not `d.foo` | *Property 'foo' comes from an index signature, so it must be accessed with ['foo'].* |
| `skipLibCheck` | Do not type-check the `.d.ts` files of packages | |
| `isolatedModules` | Every file must be compilable on its own, as the fast build tools do | |
| `experimentalDecorators` | Allows the `@Component(...)` syntax (step 06) | |
| `importHelpers` | Share small helper functions from `tslib` instead of repeating them in every file | |
| `target: "ES2022"` | Which JavaScript version the output may use; modern browsers need no downgrading | |
| `module: "preserve"` | Leave `import`/`export` as they are; the bundler handles modules | |

**`angularCompilerOptions`** configure the Angular template compiler: `strictTemplates` type-checks the
HTML templates as strictly as TypeScript code (a typo in a template expression is a build error),
`strictInjectionParameters` and `strictInputAccessModifiers` catch mistakes with dependency injection and
inputs. `enableI18nLegacyMessageIdFormat: false` is a translation setting this project never uses.

Two things TypeScript does **not** do: it does not change how the program runs (types disappear when the
code is compiled to JavaScript), and it does not check data that arrives at runtime, for example from the
network (step 32).

### The production build (step 37)

`npm run build` is `ng build`, and its default configuration is `production` (step 03). Its output at the end of
this series:

```
Initial chunk files | Names         |  Raw size | Estimated transfer size
main-U3YCDKRN.js    | main          | 151.26 kB |                38.30 kB
chunk-GTEDAYCJ.js   | -             | 136.27 kB |                40.72 kB
styles-5INURTSO.css | styles        |   0 bytes |                 0 bytes
                    | Initial total | 287.53 kB |                79.02 kB

Lazy chunk files    | Names         |  Raw size | Estimated transfer size
chunk-IQKIOZY6.js   | about-page    | 421 bytes |               421 bytes
```

How to read it:

- **Initial chunk files** are what the browser downloads before it can show anything. `main` holds this
  app's code, the unnamed `chunk` holds code shared with Angular itself. The bundler splits and names these
  parts, you do not control it. **Raw size** is what the file weighs on disk, **estimated transfer size** is
  roughly what travels over the network after compression (gzip).
- **Lazy chunk files** are loaded later, on demand: here the About page of step 35. It is also why the table is
  split in two.
- **Hashes in the names** (`main-U3YCDKRN.js`) come from `outputHashing: "all"` in `angular.json`. The hash is
  computed from the file's content. When the content changes the name changes, so a browser can keep a file
  in its cache for a very long time, and a new version is never confused with an old one.
- **Budgets** (`budgets` in `angular.json`) are size limits the build checks. Initial JavaScript above 500 kB
  gives a warning, above 1 MB an error; a single component's styles above 4 kB or 8 kB likewise. This app
  is at 287.53 kB, so the build is silent. Budgets exist so that growth is a decision, not an accident.
- **Optimisation.** The production build removes unused code (tree shaking: that is why only imported things
  count), shortens names and minifies. The development build (`npm start`) does none of this and adds source
  maps, which is why it is bigger and easier to debug.
- `dist/typescript-angular-incremental-learn/browser/` is what you would put on a web server: `index.html`,
  the hashed files, `favicon.ico` and `todos.json` (copied from `public/`, step 31). Everything in it is static
  files; the app needs no server code. A real server must hand `index.html` to every unknown path, so that
  addresses such as `/todos/2` (step 34) also work after a reload.

## All steps

Each row is one commit with the tag `step-NN`.

| Step | Commit | What it teaches |
| --- | --- | --- |
| 01 | minimal running Angular app | the project, `npm start`, how to read this series |
| 02 | bootstrapping and ES modules | `index.html`, `main.ts`, `app.config.ts`, `import`/`export` |
| 03 | `package.json` and `angular.json` | scripts, dependencies, build targets |
| 04 | the TypeScript configuration | what `strict` and the extra flags reject |
| 05 | ESLint, Prettier, `.editorconfig` | lint and format tooling, the `OnPush` rule |
| 06 | component class, decorator, `{{ }}` | `@Component`, interpolation, basic types, type inference |
| 07 | a pure function and the first test | parameter and return types, `describe`/`it`/`expect` |
| 08 | click events and signals | `(click)`, `signal`, `set`/`update` |
| 09 | derived state | `computed()` and dependency tracking |
| 10 | interface, typed array, `@for` | `interface`, `Todo[]`, structural typing, `track` |
| 11 | optional and readonly, `@if` | `?`, `readonly`, `@if`/`@else` |
| 12 | literal and union types | `'open' \| 'done'`, `[class.done]` |
| 13 | enum versus union, `as const` | what each compiles to, `keyof typeof` |
| 14 | utility types | `Omit`, `Partial`, `Pick`, `Readonly`, `Record` |
| 15 | null safety and narrowing | `T \| undefined`, `?.`, `??` |
| 16 | `unknown`, `any`, type guards | why `any` is avoided, `x is Todo` |
| 17 | generics | type parameters and constraints |
| 18 | discriminated unions | `kind`, `@switch`, the `never` check |
| 19 | child component with `input()` | `input.required`, `imports`, `[todo]` |
| 20 | `output()` events | `output`, `emit`, one-way data flow |
| 21 | classes and `implements` | access modifiers, interface versus implementation |
| 22 | a service and dependency injection | `@Injectable`, `inject()` |
| 23 | `InjectionToken` | injecting an interface, deterministic tests |
| 24 | adding a to-do | immutable updates, why not `push` |
| 25 | pipes | the `date` pipe and a custom pure pipe |
| 26 | a reactive form | typed `FormControl`, `Validators.required` |
| 27 | promises and `async`/`await` | `Promise<T>`, `try`/`catch` |
| 28 | loading state in the service | `LoadState` as a signal in the service |
| 29 | RxJS basics | `Observable`, `pipe`, `subscribe`, unsubscribe, `catchError` |
| 30 | `toSignal` | the bridge from Observable to signal |
| 31 | `HttpClient` and a JSON file | `provideHttpClient`, `get<T>`, `public/` |
| 32 | validating outside data | a type argument is a claim, not a check |
| 33 | routing | `provideRouter`, `<router-outlet>`, `routerLink` |
| 34 | route parameters | `:id`, `withComponentInputBinding()`, `**` |
| 35 | lazy loading | `loadComponent`, dynamic `import()` |
| 36 | testing a component | `TestBed`, fixture, `setInput`, DOM assertions |
| 37 | production build and wrap-up | bundles, hashing, budgets (this section) |
