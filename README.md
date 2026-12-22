# inline-visuals

**Claude draws diagrams right inside its replies: in the Claude Code terminal and in the Claude app.**

You ask as usual. When a picture explains it better than a paragraph, Claude adds a flow, a sequence, a state machine,
a data model or a timeline to its answer. You can also just ask for a drawing. There is no diagram language to learn.

> Early version (alpha): it works, but the format may still change.

## What it looks like

You ask: *"How does signing in with Google work in this app?"* Claude answers, in the terminal and in the app:

<p>
<img src="docs/images/login-terminal.png" width="420" alt="Terminal: the reply with a sequence diagram of eight messages between Browser, App and Google, drawn with text characters">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/login-app-dark.png"><img src="docs/images/login-app-light.png" width="385" alt="Claude on the web: the same reply with the same eight messages as a graphic"></picture>
</p>

For this picture, Claude wrote a short description into its answer, called a *view*. You normally never see it:

```json
{"type":"sequence",
 "participants":[{"id":"Browser"},{"id":"App"},{"id":"Google"}],
 "messages":[
  {"from":"Browser","to":"App","label":"Sign in"},
  {"from":"App","to":"Browser","label":"redirect to Google","reply":true},
  {"from":"Browser","to":"Google","label":"log in, give consent"},
  {"from":"Google","to":"Browser","label":"one-time code","reply":true},
  {"from":"Browser","to":"App","label":"code"},
  {"from":"App","to":"Google","label":"code + client secret"},
  {"from":"Google","to":"App","label":"ID token","reply":true},
  {"from":"App","to":"Browser","label":"session cookie","reply":true}]}
```

A second question, *"Who can reach the orders database?"*:

<p>
<img src="docs/images/access-terminal.png" width="430" alt="Terminal: Web app calls the Orders API, which reads and writes the Orders database; a report job reads a replica; the web app may not reach the database directly">
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/access-app-dark.png"><img src="docs/images/access-app-light.png" width="350" alt="Claude app on the phone: the same relations as a graphic"></picture>
</p>

<details><summary>The view behind the second picture</summary>

```json
{"type":"graph",
 "nodes":[
  {"id":"web","label":"Web app","icon":"laptop"},
  {"id":"api","label":"Orders API","icon":"code"},
  {"id":"job","label":"Report job","icon":"clock"},
  {"id":"db","label":"Orders database","icon":"data"},
  {"id":"replica","label":"Read replica","icon":"data"}],
 "edges":[
  {"from":"web","to":"api","label":"HTTPS"},
  {"from":"api","to":"db","label":"reads, writes"},
  {"from":"db","to":"replica","label":"copies","style":"dashed"},
  {"from":"job","to":"replica","label":"reads"},
  {"from":"web","to":"db","label":"not allowed","style":"blocked"}]}
```

</details>

*The replies were written for this page. The terminal pictures show the output of Claude Code 2.1.355 with the plugin. The app
pictures are not screenshots: they are drawn by the same renderer the app loads, in similar colours.*

It can also draw tables, single figures, charts with ranges, 2×2 matrices, screen layouts, tabs and collapsible details.
[AUTHORING.md](AUTHORING.md) lists every view.

## Why it exists

Claude often explains structure: who calls whom, what happens next, what depends on what. In prose you have to rebuild that
picture in your head.

ChatGPT shows visuals right inside its replies
([Intelligent UI](https://techcrunch.com/2026/10/07/chatgpt-is-getting-a-lot-more-visual-with-the-launch-of-a-new-interface/)),
and that inspired this project. Claude has it only in some places (as of December 2026):

| Where | What Claude brings along | What inline-visuals adds |
|---|---|---|
| Claude Code in a terminal | [bar and line charts](https://claude.com/changelog/charts-in-claude-code); a Mermaid diagram stays source code | diagrams, timelines, matrices and layouts |
| Claude on the web and desktop | [its own visuals](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork) in chats | in projects: one fixed style, the same as in the terminal |
| Claude on the phone | those visuals are not shown | in projects: drawings (tested on iPhone) |

If you only want a chart in the terminal now and then, you don't need this.

## Install

### Claude Code in a terminal

```
claude plugin install inline-visuals --marketplace kschlt/inline-visuals
```

Restart Claude Code and ask: *"Show me what happens when someone logs in with Google."*

### Claude projects, on the web and in the app

This is made for chats inside a project. On Free, Pro and Max plans, code execution must be on under **Settings > Capabilities**.

1. On [claude.ai/customize/plugins](https://claude.ai/customize/plugins), choose **Add > Add marketplace** and enter
   `kschlt/inline-visuals`.
2. Add the plugin **inline-visuals**. If you uploaded the skill `inline-visuals` of an earlier version, delete it.
3. Open a **new** chat in a project and ask: *"Show me what happens when someone logs in with Google."*

Updating, options, smaller models and what to do if no picture appears: [docs/install.md](docs/install.md).

## How it works

<p>
<picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/how-it-works-dark.png"><img src="docs/images/how-it-works-light.png" width="620" alt="You ask Claude a question. A guide, installed as a skill, explains views to Claude. Claude writes text and a view. The renderer, plain code without AI, turns the view into HTML and SVG for the Claude app or into characters for the terminal."></picture>
</p>

*Drawn with inline-visuals, from [this view](docs/examples/how-it-works.json).*

- **Claude decides what to show, code decides how it looks.** Claude writes a small JSON object. A fixed renderer checks it and
  does layout, colours and line breaks, so Claude spends no effort on drawing.
- **It fits where it appears.** The drawing follows your theme and the available width. On a narrow screen, a wide sequence
  becomes a numbered list.
- **A faulty view is not repaired by guessing.** In the terminal it stays visible as a normal code block.

## Good to know

- **A clear picture can still be wrong.** The renderer draws faithfully what Claude wrote; it cannot check whether that is true.
- **Tested on macOS only.** The plugin also draws in the VS Code extension and in the Code tab of the desktop app. VS Code puts a frame and the plugin's name around such a reply.
- **Claude decides when to draw.** Sonnet and larger models usually do it by themselves; small ones such as Haiku often need
  [one extra line](docs/install.md#smaller-or-local-models). You can always ask for a drawing.
- **Privacy.** The terminal plugin only draws: it uses no network, files or processes. The app works differently: each drawing
  loads the renderer from the public CDN jsDelivr, which sees that request (IP address, browser, time) but not the content of the drawing.

## More

[Install and update](docs/install.md) · [All views](AUTHORING.md) · [Use the renderer in your own tool](docs/embedding.md) ·
[Changelog](CHANGELOG.md) · [Report a problem](https://github.com/kschlt/inline-visuals/issues) · [MIT licence](LICENSE)

This is an independent project, not made by Anthropic or OpenAI.
