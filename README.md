# inline-views

Renders compact view JSON (graphs, tables, metrics, charts, lists, tabs, reveal) as accessible HTML/SVG inside a chat widget.
The author writes the view; this file draws it deterministically, in the host's theme. This repo holds only the built bundles, the Claude Code plugin
and the authoring guide for that version ([AUTHORING.md](AUTHORING.md)); it is built from a private workbench.

## Use in a widget

```html
<div class="iu-ph">One-line summary of what the visual shows</div>
<script type="application/x-iu-view" data-lang="de">{"type":"items","items":[{"label":"Example"}]}</script>
<script type="module">import('https://cdn.jsdelivr.net/gh/kschlt/inline-views@COMMIT_SHA/dist/widget.min.js').then(m=>m.render(),()=>document.querySelectorAll('.iu-ph').forEach(p=>p.append(' (Grafik nicht geladen)')))</script>
```

- The placeholder must be visible markup: a widget that consists only of scripts is not shown by the Claude iOS app.
  Once the view is drawn, the loader removes the placeholder. If the import fails, the summary stays.
- Pin the full commit SHA of a release (listed in each GitHub release). Unlike a tag, a SHA cannot be moved.
- Escape `</` inside JSON strings as `<\/`, so that a value cannot end the script element.
- View content never leaves the widget. jsDelivr sees the request for the bundle (IP address, user agent, time), as with any CDN.
  The bundle makes no network calls, uses no storage and does not evaluate author content.

## Use in Claude Code (experimental)

The plugin in [claude-code/](claude-code) draws view blocks in the terminal. At the prompt:

```
/plugin install inline-views --marketplace kschlt/inline-views
```

Or for one session, from a checkout: `claude --plugin-dir inline-views/claude-code`.

- The guide comes along as a skill, which Claude loads when a picture helps. To save that step, put the text of
  [AUTHORING.md](AUTHORING.md) into your own instructions instead.
- The drawing follows the window's width and your theme. In fullscreen you switch tabs by click or arrow keys; elsewhere
  all tabs are visible. The option `tabRow` adds a row above the prompt to switch the latest ones by keyboard.
- It only draws. It has no tool, permission or prompt hooks and uses no network, files or processes. A block that does not
  parse stays a normal code block, and `/copy` always gives the source.
- Terminal only: the VS Code extension and the Desktop app show the source.

## Use in another terminal host (experimental)

`dist/terminal.mjs` turns one view block into plain data that a terminal host maps onto its own elements. It has no
dependencies and uses no DOM, network, files or processes.

```js
import { renderTerminal, treeText, version } from './terminal.mjs';
const r = renderTerminal(viewJson, { columns: 96, lang: 'en' }); // lang: 'en' | 'de' for the renderer's own words
if (!r.ok) showSource(); else draw(r.tree);                      // r.text: the plain text form, r.diagnostics: warnings
```

| Part | Meaning |
|---|---|
| `{k:'line', s, lead?, trunc?}` | styled text; `s` and `lead` are spans `{t, c?, bg?, b?, d?, i?}`, `c` is a Claude Code theme key or `#hex`; wrapped rows align behind `lead` |
| `{k:'col', ch, gap?, border?, bc?}` | parts stacked; `border: 'round'` asks for a frame in colour `bc` |
| `{k:'row', ch, weights, gap?}` | parts side by side with relative widths |
| `{k:'md', text}` | Markdown for the host's own renderer (tables) |
| `{k:'tabs', id, style, side, title?, labels, panes}` | alternatives; a static host shows all of them, side by side when `side` is true |
| `{k:'reveal', id, summary, open, ch}` | optional detail; a static host shows it open |

## Versions

[Semantic Versioning 2.0](https://semver.org/). Every release has a section in [CHANGELOG.md](CHANGELOG.md) and a GitHub release
with its commit SHA. Before 1.0.0, anything may change between minor versions. Prereleases (`-alpha.N`, `-beta.N`) are marked as
pre-releases and will go to npm under the `next` tag, never `latest`. Published versions are never deleted, so old messages keep rendering.
