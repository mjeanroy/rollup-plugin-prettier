# Changelog

## 4.3.0 (2026-12-19)

- Add support for rollup 5.
- Dependency upgrades.

## 4.2.0 (2026-07-07)

- Remove the lodash dependencies (`lodash.hasin`, `lodash.isempty`, `lodash.isnil`, `lodash.omitby`): the plugin now only depends on `diff` and `magic-string`.
- Remove the deprecated `@types/prettier` dependency (prettier ships its own typings).
- Document the plugin options in the README.
- Dependency upgrades.

## 4.1.2 (2025-02-16)

- Fix prettier configuration resolution with prettier >= 3.1.1, which resolves the configuration from a file path instead of a directory.
- Dependency upgrades.

## 4.1.1 (2023-10-14)

- Add support for rollup 4 (fixes the peer dependencies declared in 4.1.0).

## 4.1.0 (2023-10-14)

- Intended to add rollup 4 support, but the new peer dependency range was declared on prettier (`^4`) instead of rollup: use 4.1.1 instead.
- Dependency upgrades.

## 4.0.0 (2023-09-03)

- Add support for prettier 3.
- Dependency upgrades.

## 3.1.0 (2023-09-02)

- Resolve prettier configuration and format code asynchronously, to prepare prettier 3 support (where `format` returns a promise).
- Dependency upgrades.

## 3.0.0 (2022-10-26)

- Add support for rollup 3.

## 2.3.0 (2022-10-26)

- Dependency upgrades.

## 2.2.2 (2022-01-04)

- Fix files published to npm.

## 2.2.1 (2022-01-04)

- Fix TypeScript typings.

## 2.2.0 (2021-09-19)

- Ship TypeScript type definitions.
- Dependency upgrades.

## 2.1.0 (2020-05-23)

- Allow silencing the sourcemap warning with `sourcemap: 'silent'`.
- Dependency upgrades.

## 2.0.0 (2020-04-08)

- **Breaking:** the bundle is now transpiled for Node >= 10.

## 1.1.0 (2020-05-23)

- Allow silencing the sourcemap warning with `sourcemap: 'silent'` (backport of 2.1.0 for Node 6 users).

## 1.0.0 (2020-04-08)

- **Breaking:** prettier is now a peer dependency (`^1 || ^2`) and must be installed alongside the plugin.
- **Breaking:** drop support for rollup < 1 (rollup `^1 || ^2` is supported).
- **Breaking:** remove the deprecated `sourceMap` option, use `sourcemap` instead.

## 0.7.0 (2020-04-06)

- Add support for rollup 2.
- Ship a single bundled `dist` file.
- Dependency upgrades.

## 0.6.0 (2019-01-16)

- Add support for rollup 1: the plugin now uses the `renderChunk` hook instead of the removed `transformBundle` hook (older rollup versions are still supported).
- Dependency upgrades.

## 0.5.0 (2018-11-13)

- Load the prettier configuration file, resolved from `process.cwd()` or from the new `cwd` option.
- Do not fail with old versions of prettier that do not support configuration files.
- Dependency upgrades.

## 0.4.0 (2017-12-30)

- Read the `sourcemap` option from rollup output options (compatibility with rollup >= 0.53).
- Do not mutate the options given to the plugin.
- Dependency upgrades.

## 0.3.0 (2017-08-27)

- Support the `sourcemap` option introduced in rollup 0.48 (the plugin also accepts a `sourcemap` option).
- Remove the lodash dependency.
- Dependency upgrades.

## 0.2.0 (2017-05-10)

- Dependency upgrades.

## 0.1.0 (2017-05-04)

- Initial release: run prettier on the generated bundle, with sourcemap support.
