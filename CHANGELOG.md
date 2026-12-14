# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning 2.0](https://semver.org/). Until 1.0.0 the view format and the loader may change in any minor
release; prereleases (`-alpha.N`, `-beta.N`) are for testing only.

## [Unreleased]

## [0.1.0-alpha.2] - 2026-12-14

### Changed
- The bundle is now an ES module exporting `render()` and `version`. The template calls `import(url).then(m => m.render())`, so several
  widgets in one document all render, not only the first.
- New template: a visible placeholder `<div class="iu-ph">` holds the author's one-line summary. The loader removes it once the view
  is drawn. If the import fails, the summary stays with a note, so the reader never sees an empty widget.
- Reveal and tab state survive a redraw on resize or rotation, and small width jitters no longer redraw.
- Renderer: old field names from before the naming rule (`of`, `ref`, `sub`, `v`, `both`, `meta`, style `choices`) are accepted with a
  warning instead of failing the view. This is a v0 shim.

### Added
- `AUTHORING.md`: the authoring guide for exactly this version.

### Fixed
- The README template uses the form that the iOS app actually shows. A bare classic `<script src>` without visible markup is not shown.

## [0.1.0-alpha.1] - 2026-12-14

First prerelease, for testing inside Claude widgets.

### Added
- `dist/widget.min.js`: renderer and widget loader in one file. It renders every
  `<script type="application/x-iu-view">` in the widget (view JSON or Markdown with view blocks), `data-lang="de"` for German UI words.
- View families: items, table, metric, graph (layered, cycle, groups), chart (bar, line, reference line), vector (restricted SVG),
  composition (row, column, grid, panel), tabs, reveal.
- Theme taken from the host's CSS variables (light and dark); no network calls, storage or eval of author content.

[Unreleased]: https://github.com/kschlt/inline-views/compare/v0.1.0-alpha.2...HEAD
[0.1.0-alpha.2]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.2
[0.1.0-alpha.1]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.1
