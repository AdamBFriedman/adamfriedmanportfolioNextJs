# Adam Friedman's portfolio

This site uses Next.js with the Pages Router, React, TypeScript, and Redux.

## Development

Use Node.js 24.15 or newer in the 24.x line, or Node.js 26 or newer, then run:

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The contact form submits to its existing external
form service; do not submit test messages to the production endpoint.

Before opening a pull request, run:

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Dependency updates

Dependabot checks npm packages and GitHub Actions weekly. Eligible patch and
minor pull requests are configured to auto-merge only after the required
`build-and-test` check passes; major updates require manual review.

Auto-merge also requires repository auto-merge to be enabled, `main` branch
protection to require `build-and-test`, and permission for the
`dependabot-auto-merge.yml` workflow to use `pull_request_target`. The workflow
does not check out pull request code with its write token, and verifies branch
protection before enabling auto-merge.

Type checking uses TypeScript 7. The TypeScript 6 compatibility package is
also installed for tools such as ESLint that still need its compiler API.
