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