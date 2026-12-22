# inline-visuals

Renders compact view JSON (graphs, tables, metrics, charts, lists, tabs, reveal) as accessible HTML/SVG inside a chat widget.
The author writes the view; this file draws it deterministically, in the host's theme. This repo holds only the built bundles, the Claude Code plugin,
the skill for Claude projects and the authoring guide for that version ([AUTHORING.md](AUTHORING.md)); it is built from a private workbench.

## Install

Claude needs two things: the renderer, which each widget loads by itself, and the guide, which tells Claude that the renderer
exists and how to write a view. Installing means giving Claude the guide. There is one way per place:

| Where you use Claude | What to install | Applies to |
|---|---|---|
| Claude projects, web and app | the skill [inline-visuals](claude-projects/inline-visuals/SKILL.md) | every project of your account |
| Claude Code in a terminal | the plugin in [claude-code/](claude-code) | every folder on that computer |

### Claude projects (web and app)

1. Get the folder `claude-projects/inline-visuals` from this repo and pack it as a ZIP file:

   ```
   git clone https://github.com/kschlt/inline-visuals
   cd inline-visuals/claude-projects && zip -r inline-visuals.zip inline-visuals
   ```
2. In Claude, open **Customize > Skills**, choose **+**, **Create skill**, **Upload a skill**, and pick the ZIP file.
   On Free, Pro and Max plans, code execution must be on under **Settings > Capabilities**
   ([Claude help](https://support.claude.com/en/articles/12512180-use-skills-in-claude)).
3. Test it in a **new** thread: "Show me what happens when someone logs in with Google." Claude should answer with a drawing.
   If you see JSON or only text, check that the skill is switched on, and ask for a drawing explicitly.

To update, delete the skill and upload the one of the new release. The skill names the exact renderer version it loads, so
nothing changes until you do, and drawings in old messages keep working.

Do not add the plugin to your claude.ai account as well. Its guide writes `view` code blocks for the terminal, and a project
shows those as source code.

Without the skill, you can paste the text of `SKILL.md` below its header into the instructions of one project (not
tested). That covers that project only, and Claude reads the whole guide in every thread, needed or not.

### Claude Code (terminal)

```
claude plugin install inline-visuals --marketplace kschlt/inline-visuals
```

Then restart Claude Code. To update:

```
claude plugin marketplace update inline-visuals
claude plugin update inline-visuals@inline-visuals
```

Skills of your claude.ai account also load in the terminal when you are signed in with the same account. `inline-visuals`
is written for that: in a terminal with the plugin it writes `view` blocks. The plugin is still needed, because it does the drawing.
It brings the same guide along, so it also works without a claude.ai account.

### Coming from inline-views

Up to 0.1.0-alpha.7 this project was called `inline-views`. Drawings in old messages and installs pinned to an old release
keep working. An installed plugin does not switch by itself; run this once, then restart Claude Code:

```
claude plugin uninstall inline-views@inline-views
claude plugin marketplace remove inline-views
claude plugin install inline-visuals --marketplace kschlt/inline-visuals
```

Plugin options (`lang`, `tabRow`) start at their defaults again. Set them with `/plugin configure inline-visuals@inline-visuals`.

### Optional: smaller or local models

Sonnet and larger models load the skill by themselves. Smaller ones often overlook it: Haiku loaded it in 0 of 3 test threads,
and in 3 of 3 with this line. Add it to the instructions of a project where you use such a model:

```
If a visual would help, load the skill `inline-visuals` first.
```

## Use in a widget

```html
<div class="iu-ph">One-line summary of what the visual shows</div>
<script type="application/x-iu-view" data-lang="de">{"type":"items","items":[{"label":"Example"}]}</script>
<script type="module">import('https://cdn.jsdelivr.net/gh/kschlt/inline-visuals@COMMIT_SHA/dist/widget.min.js').then(m=>m.render(),()=>document.querySelectorAll('.iu-ph').forEach(p=>p.append(' (Grafik nicht geladen)')))</script>
```

- The placeholder must be visible markup: a widget that consists only of scripts is not shown by the Claude iOS app.
  Once the view is drawn, the loader removes the placeholder. If the import fails, the summary stays.
- Pin the full commit SHA of a release (listed in each GitHub release). Unlike a tag, a SHA cannot be moved.
- Escape `</` inside JSON strings as `<\/`, so that a value cannot end the script element.
- View content never leaves the widget. jsDelivr sees the request for the bundle (IP address, user agent, time), as with any CDN.
  The bundle makes no network calls, uses no storage and does not evaluate author content.

## Use in Claude Code (experimental)

The plugin in [claude-code/](claude-code) draws view blocks in the terminal. [Install it](#claude-code-terminal), or try it for
one session from a checkout: `claude --plugin-dir inline-visuals/claude-code`.

- The guide comes along as a skill, which Claude loads when a picture helps. To save that step, put the text of
  [AUTHORING.md](AUTHORING.md) into your own instructions instead.
- The drawing follows the window's width and your theme. In fullscreen you switch tabs by click, and by arrow keys after a
  click; elsewhere all tabs are visible. The option `tabRow` adds a row above the prompt to switch the latest ones by keyboard alone.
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
