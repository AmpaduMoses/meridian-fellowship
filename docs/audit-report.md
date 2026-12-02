# npm audit report (task 6.1, Requirement 13g; updated by trials-and-polish task 1.6, Requirement 6)

## Outcome (task 1.6): resolved
`npm audit` now reports **found 0 vulnerabilities**. The critical `cross-spawn` issue is gone.

- Change: added `"overrides": { "cross-spawn": "^7.1.0" }` to `package.json`. Advisory [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) is fixed in 7.1.0 (and 6.0.7), so 7.1.0 is the lowest patched 7.x release. The range resolves to the newest 7.x, 7.1.2.
- `npm install` changed 1 package. `npm ls cross-spawn` now shows `eslint@10.16.0 -> cross-spawn@7.1.2` (was 7.0.6).
- `npm run lint`: exit 0. `npm run build`: exit 0.
- `npm audit fix` and `npm audit fix --force` were not run. No major version change (8.0.0 is not used).

## Original findings (task 6.1)
Commands run: `npm audit`, `npm audit --omit=dev`, `npm ls cross-spawn`.

1 critical vulnerability in total. 0 vulnerabilities with `--omit=dev`.

### Critical package
- Package: `cross-spawn`
- Affected range: 7.0.0 - 7.0.6 (installed: 7.0.6)
- Advisory: command injection on Windows when spawning batch files. [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)

### Dependency path
```
meridian-fellowship@0.0.0
└─┬ eslint@10.16.0
  └── cross-spawn@7.0.6
```
It was a transitive dependency of `eslint` only, and dev-only (not in the production bundle).
