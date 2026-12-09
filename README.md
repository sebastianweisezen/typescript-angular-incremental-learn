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

## Project tour

This section grows with the first steps. Each part says in which step it was added.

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
injection system, step 22). Right now it contains one entry, `provideBrowserGlobalErrorListeners()`, which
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