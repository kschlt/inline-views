# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning 2.0](https://semver.org/). Until 1.0.0 the view format and the loader may change in any minor
release; prereleases (`-alpha.N`, `-beta.N`) are for testing only.

## [Unreleased]

## [0.1.0-alpha.11] - 2026-12-23

### Changed
- Plugin, desktop app and VS Code: in a narrow message column a wide drawing, such as a sequence with four participants, is
  scaled down further before it turns into text.

## [0.1.0-alpha.10] - 2026-12-22

### Added
- Plugin: views are drawn in the VS Code extension and in the desktop app's Code tab. Graphs, charts and sketches are sharp
  pictures that follow the app's light or dark theme; tables, metrics and tabs are the app's own elements.

### Changed
- **One skill for everything.** The plugin's skill now also draws in Claude projects, so add the plugin to your claude.ai account and
  delete the separate skill `inline-visuals` there. The folder `claude-projects/` is gone; old drawings keep working.
- Timeline: where some entries have a status, an entry without one is grey. Before, it was as blue as an active one.

### Fixed
- Lists of a sequence: step numbers from 10 on stay on one line.
- Plugin, fullscreen: tabs inside a `grid` keep what you switched to when the window gets narrower. Before, the drawing could turn
  into its source.

## [0.1.0-alpha.9] - 2026-12-22

### Changed
- `README.md` explains what the project is for, with example views and pictures from the terminal and the app. Installation
  details moved to `docs/install.md`, use in other tools to `docs/embedding.md`.
- Plugin, fullscreen: tabs keep what you switched to when a newer view comes, and tabs inside tabs can be switched too. Arrow keys
  no longer switch tabs after a click; for the keyboard there is the `tabRow` option.

### Fixed
- Plugin, fullscreen: text typed after a click on a tab reaches the prompt. Before, it was lost until Esc.

## [0.1.0-alpha.8] - 2026-12-22

### Changed
- **The project is now called `inline-visuals`** (before: `inline-views`): repository, package, plugin, marketplace and the plugin's
  skill. An installed plugin must be installed again once, see "Coming from inline-views" in the README. Old CDN addresses and
  pinned releases keep working. The view format is unchanged.
- The plugin's skill has the same short description as the skill for Claude projects.

## [0.1.0-alpha.7] - 2026-12-22

### Changed
- Plugin: the `tabRow` option also works in fullscreen. The labels of the latest view can be clicked there as before.
- Terminal line charts are 10 to 16 rows high, whichever puts the dots closest to their values; different neighbouring values
  share a row less often.
- Terminal `matrix`: the middle row and column are named ("medium") when something stands there.

### Fixed
- Plugin: the hint under tabs says that arrow keys need a click first and that Esc returns to the prompt.
- Terminal: with `lang: "de"` the renderer's own words are German everywhere, also in `timeline`, state machines and lists.
- Terminal: long words break after their own hyphen or between syllables; in a `matrix` no bullet stands alone on a line.
- Terminal: a status is no longer said twice when the text already opens with it ("✓ Tests — passed").
- Terminal range charts: a range narrower than its dot keeps both ends.
- The message for an unknown chart kind lists `point`.
- `SHA256SUMS` covers `claude-code/hooks/terminal.d.mts`.

## [0.1.0-alpha.6] - 2026-12-22

### Added
- `claude-projects/inline-visuals/SKILL.md`: the guide as a skill for a claude.ai account, so that every project can draw views.
  It pins the renderer of this release.
- `README.md`: how to install, for Claude projects and for Claude Code.

### Fixed
- `graph`: a return or long edge no longer runs through a box it does not belong to. It takes the other side, or the free row
  between the boxes.
- `timeline`: German month names ("3. März", "1. Mär", "6 Dez") are accepted; before, such a view was refused and shown as
  source. With `lang: "de"` the drawing writes months in German.
- `graph`: edge labels no longer cover each other or a box. If the first placement is unclear, the drawing gets more room;
  if no placement is readable at that width, the relations are shown as a list.
  Known limit: state machines (`start`, `final`) place their labels separately; there, labels can still touch on a phone.

## [0.1.0-alpha.5] - 2026-12-16

### Added
- `sequence`: messages between participants in time order. Shown as lifelines when they fit, as a numbered step list
  when the message is narrow.
- State machines: a `graph` with `start` and `final` draws start and final markers, and each edge label is the event.
- Chart ranges: `range` per value, `rangeLabel`, and `kind: "point"` (dot and whisker) for uncertainty and intervals.
- `timeline`: dated phases and milestones with dependencies (`after`) and an optional `today` line. Dates are shown as
  the author gives them, with no added year.
- `matrix`: 2×2 or 3×3 positioning map from words (`low`, `mid`, `high`), never scores.
- Data models: a `graph` node may carry `fields` with keys, an edge end may point at a field row (`"node.field"`),
  edges may carry cardinality (`card`), and `kind: "is-a"` draws inheritance. Large schemas switch to an overview with
  details per table.
- Every new view also has a terminal form and a plain-text fallback, and works nested inside `row`, `column`, `grid`,
  `panel`, `tabs` and `reveal`.
- `AUTHORING.md`: one line per new view. The guide says to set keys, types and cardinality only where the source states
  them.

Evidence: one-shot replies by Claude Haiku (Claude Code agent alias) on unseen cases, compared blind against alpha.4 by
two raters. For these six views: 24:0 on desktop and in the terminal, 20:2 on the phone (workbench
`experiments/hardness/summary.md`; the phone losses were fixed afterwards and not re-rated).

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

[Unreleased]: https://github.com/kschlt/inline-visuals/compare/v0.1.0-alpha.11...HEAD
[0.1.0-alpha.11]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.11
[0.1.0-alpha.10]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.10
[0.1.0-alpha.9]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.9
[0.1.0-alpha.8]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.8
[0.1.0-alpha.7]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.7
[0.1.0-alpha.6]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.6
[0.1.0-alpha.5]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.5
[0.1.0-alpha.4]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.4
[0.1.0-alpha.3]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.3
[0.1.0-alpha.2]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.2
[0.1.0-alpha.1]: https://github.com/kschlt/inline-visuals/releases/tag/v0.1.0-alpha.1
