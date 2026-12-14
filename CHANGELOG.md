# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning 2.0](https://semver.org/). Until 1.0.0 the view format and the loader may change in any minor
release; prereleases (`-alpha.N`, `-beta.N`) are for testing only.

## [Unreleased]

## [0.1.0-alpha.1] - 2026-12-14

First prerelease, for testing inside Claude widgets.

### Added
- `dist/widget.min.js`: renderer and widget loader in one file. It renders every
  `<script type="application/x-iu-view">` in the widget (view JSON or Markdown with view blocks), `data-lang="de"` for German UI words.
- View families: items, table, metric, graph (layered, cycle, groups), chart (bar, line, reference line), vector (restricted SVG),
  composition (row, column, grid, panel), tabs, reveal.
- Theme taken from the host's CSS variables (light and dark); no network calls, storage or eval of author content.

[Unreleased]: https://github.com/kschlt/inline-views/compare/v0.1.0-alpha.1...HEAD
[0.1.0-alpha.1]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.1
