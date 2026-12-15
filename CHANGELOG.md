# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning 2.0](https://semver.org/). Until 1.0.0 the view format and the loader may change in any minor
release; prereleases (`-alpha.N`, `-beta.N`) are for testing only.

## [Unreleased]

## [0.1.0-alpha.4] - 2026-12-15

### Added
- `claude-code/`: a Claude Code plugin that draws view blocks in the terminal, with the authoring guide as a skill. It only
  draws. Options: `lang` (en, de) and `tabRow` (switch tabs by keyboard outside fullscreen).
- `.claude-plugin/marketplace.json`, so the plugin can be installed from this repo.

### Fixed
- Terminal outline: long rows wrap at words inside the window and keep the tree's vertical lines; group names stay whole.

## [0.1.0-alpha.3] - 2026-12-15

### Added
- `dist/terminal.mjs`: the same view JSON as text parts for a terminal (box drawing, curves, outline), for hosts such as a
  Claude Code mod. Experimental: the part format may change in any prerelease.
- `SHA256SUMS` for the two bundles and the guide, all built from one commit.

### Changed
- `AUTHORING.md`: start the message with a sentence, never with the block, and always write the opening line. Without it one
  model sometimes left the opening line out, and the raw JSON was shown.
- The package is an ES module with the exports `.` (widget) and `./terminal`.

### Fixed
- Graph: an edge label on a side route (back edge or long skip edge) no longer covers a node. The next side lane now starts beyond
  the label, so the label sits next to its own edge.
- Graph: side routes that meet the same node get separate attach points, so their arrowheads no longer overlap.
- Graph: a graph narrower than the message is centred instead of sitting at the left edge.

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

[Unreleased]: https://github.com/kschlt/inline-views/compare/v0.1.0-alpha.4...HEAD
[0.1.0-alpha.4]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.4
[0.1.0-alpha.3]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.3
[0.1.0-alpha.2]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.2
[0.1.0-alpha.1]: https://github.com/kschlt/inline-views/releases/tag/v0.1.0-alpha.1
