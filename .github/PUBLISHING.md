# Publishing

Versions and changelogs go through [Changesets](https://github.com/changesets/changesets). In Claude Code, `/zcf-release` prepares the release PR.

1. Add a changeset to your PR with `pnpm changeset`: a bump type and a text that ends up in the changelog.
2. When changesets reach `main`, `.github/workflows/release.yml` opens or updates a `chore: release` PR that bumps `packages/cli/package.json` and writes `packages/cli/CHANGELOG.md`. The root `CHANGELOG.md` is v3's and stays as it is.
3. Merging a PR that leaves no changesets on `main` publishes to npm, then creates the tag and the GitHub release. Never push tags or publish by hand.

While `packages/cli/package.json` has `"private": true`, Changesets skips the package: it bumps nothing and publishes nothing. The maintainer removes that line to ship v5.

The workflow passes no npm token. It authenticates with OIDC (`id-token: write`), so the npm package needs this repository and `release.yml` as its trusted publisher.

A published version cannot be replaced; fix it with a new one.
