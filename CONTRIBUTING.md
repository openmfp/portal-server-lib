## Overview

# Contributing to openMFP

We want to make contributing to this project as easy and transparent as possible.

## Our development process

We use GitHub to track issues and feature requests, as well as accept pull requests.

## Pull requests

You are welcome to contribute with your pull requests. These steps explain the contribution process:

1. Fork the repository and create your branch from `main`.
1. [Add tests](#testing) for your code.
1. If you've changed APIs, update the documentation.
1. Make sure the tests pass. Our GitHub actions pipeline is running the unit and e2e tests for your PR and will indicate any issues.
1. Sign the Developer Certificate of Origin (DCO).

### Building

Run `npm run build` to build the project.
The build artifacts will be stored in the `dist/` directory.

## Testing

> **NOTE:** You should always add tests, if you are adding code to our repository.

Run `npm test` to execute the unit and integration tests via [Vitest](https://vitest.dev/) in the root directory of the repository.

## Code Quality

```bash
# Lint
npm run lint

# Fix linting issues
npm run lint:fix

# Format with Prettier
npm run format

# Check formatting
npm run check-format
```

The pipeline runs lint, the format check, the tests and the build on every pull request.

## Commit conventions & versioning

This repository squash-merges pull requests, so **the PR title becomes the commit that lands on
`main`**. That title must follow [Conventional Commits](https://www.conventionalcommits.org) — it
is the only message that drives versioning and the changelog. A required check lints the PR title
and blocks merge if it does not conform. Individual in-branch commits are not constrained.

Allowed types: `feat`, `fix`, `perf`, `docs`, `chore`, `ci`, `build`, `refactor`, `test`, `style`,
`revert`. The type determines the version increment on the next release:

| PR title                                                               | Increment        | Example (pre-1.0) |
| ---------------------------------------------------------------------- | ---------------- | ----------------- |
| `feat: …`                                                              | minor            | 0.166.4 → 0.167.0 |
| `fix: …` / `perf: …`                                                   | patch            | 0.166.4 → 0.166.5 |
| `feat!: …` or a `BREAKING CHANGE:` footer                              | minor (see note) | 0.166.4 → 0.167.0 |
| `docs:` `chore:` `ci:` `build:` `refactor:` `test:` `style:` `revert:` | none             | —                 |

> **Pre-1.0 breaking changes.** While the project is on `0.y.z` the public API is not considered
> stable (SemVer §4), so breaking changes bump the **minor** version rather than jumping to `1.0.0`.
> Promotion to `1.0.0` is a deliberate action via the release workflow's `release-as` input.

A period of only housekeeping PRs (`docs`/`chore`/…) intentionally produces no release. See
[RELEASING.md](RELEASING.md) for how releases are cut.

## Issues

We use GitHub issues to track bugs. Please ensure your description is
clear and includes sufficient instructions to reproduce the issue.

## License

By contributing to openMFP, you agree that your contributions will be licensed
under its [Apache-2.0 license](LICENSE).
