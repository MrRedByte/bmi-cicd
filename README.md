# BMI Calculator — CI/CD Workshop

A minimal, dependency-light BMI calculator for demonstrating a complete
CI/CD workflow: Vanilla HTML/JS (ES Modules), Vitest + jsdom tests, and
automatic deployment to GitHub Pages.

## Project structure

```
.
├── .github/workflows/ci-cd.yml
├── package.json
├── vitest.config.js
├── src/
│   ├── app.js
│   ├── bmi.js
│   └── index.html
└── test/bmi.test.js
```

## Run locally

```bash
npm install
npm run lint
npm test
```

To preview the app, serve `src/` with any static file server, for example:

```bash
npx serve src
```

Then open the URL printed by the server.

## Enable GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Push to `main` and wait for the **Deploy to GitHub Pages** job to finish.
   The deployment URL is shown in the workflow run and in the `github-pages`
   environment.

## Protect the `main` branch

1. Open **Settings > Branches > Add branch protection rule**.
2. Set the branch name pattern to `main`.
3. Enable **Require status checks to pass before merging**.
4. Search for and select the **Lint & Unit Tests** status check.
5. Save the rule.

Pull requests can no longer merge while linting or tests fail.

## Live demo (4 steps)

1. **Create a branch:** `git checkout -b break-bmi`
2. **Break the formula:** in `src/bmi.js`, change
   `heightMeters * heightMeters` to `heightMeters`. Commit and push:
   ```bash
   git add src/bmi.js
   git commit -m "Break BMI height squaring"
   git push -u origin break-bmi
   ```
3. **Open a PR:** open a pull request into `main`. The **Lint & Unit Tests**
   check fails because the expected BMI values no longer match, so the merge
   is blocked by branch protection.
4. **Fix and deploy:** restore `heightMeters * heightMeters`, commit, and push
   the fix. Once checks pass, merge into `main`. The deploy job runs
   automatically and publishes the updated site to GitHub Pages.
