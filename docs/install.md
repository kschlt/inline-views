# Install and update

The [README](../README.md#install) has the short version. Claude needs two things: the renderer, which draws, and the guide,
which tells Claude that the renderer exists and how to write a view.

| Where you use Claude | What to install | Applies to |
|---|---|---|
| Claude Code in a terminal | the [plugin](../claude-code), with renderer and guide | every folder on that computer |
| Claude projects, web and app | the same plugin, added to your claude.ai account; Claude uses its guide, and each drawing loads the renderer | every project of your account |

## Claude Code in a terminal

```
claude plugin install inline-visuals --marketplace kschlt/inline-visuals
```

Then restart Claude Code. To update:

```
claude plugin marketplace update inline-visuals
claude plugin update inline-visuals@inline-visuals
```

To try it for one session from a checkout: `claude --plugin-dir inline-visuals/claude-code`.

- **Options:** `/plugin configure inline-visuals@inline-visuals`. `lang` (`en` or `de`) sets the language of the drawing's own
  words, such as "unknown". `tabRow` adds a row above the prompt to switch the latest tabs by keyboard alone.
- **Tabs:** in fullscreen you switch them by click; elsewhere all tabs are visible. For the keyboard, turn on `tabRow`.
  Two exactly equal views in one conversation switch together, because Claude Code treats them as one.
- **Source:** `/copy` always gives the JSON.
- **What it may do:** it has no tool, permission or prompt hooks and uses no network, files or processes.
- **VS Code and the desktop app:** the same plugin draws in the VS Code extension (2.1.299 or later) and in the desktop app's Code
  tab, there with pictures instead of characters. If the desktop app shows JSON, look in your claude.ai account for a separate skill
  called `inline-visuals`, needed up to 0.1.0-alpha.9. The app loads that one instead of the plugin: delete it and add the plugin.

## Claude projects, web and app

Add the plugin as described in the [README](../README.md#claude-projects-on-the-web-and-in-the-app).

- **No picture?** Check that the plugin is switched on, use a new thread, and ask for a drawing explicitly. On Free, Pro and Max
  plans, code execution must be on under **Settings > Capabilities**
  ([Claude help](https://support.claude.com/en/articles/12512180-use-skills-in-claude)).
- **Update:** open the marketplace on the plugins page and choose **Check for updates**, or turn on **Sync automatically** there once.
  The guide names the exact renderer version, so drawings in old messages keep working.
- **Without the plugin** you can paste the text of [`SKILL.md`](../claude-code/skills/inline-visuals/SKILL.md) below its header into
  the instructions of one project (not tested). That covers that project only, and Claude reads the whole guide in every thread.

## Both places

Use the same plugin in both. Its guide tells Claude to draw a widget where the chat has one, a `view` block in Claude Code on your
computer, and to write plain text anywhere else.

Plugins of your account also load in the terminal when you are signed in with the same account. Where both exist, Claude Code in
the terminal uses the one installed on the computer, so the guide is there once.

## Smaller or local models

Sonnet and larger models load the guide by themselves. Smaller ones often overlook it: Haiku loaded it in 0 of 3 test threads,
and in 3 of 3 with this line. Add it to the instructions of a project where you use such a model:

```
If a visual would help, load the skill `inline-visuals` first.
```

## Coming from inline-views

Up to 0.1.0-alpha.7 this project was called `inline-views`. Drawings in old messages and installs pinned to an old release
keep working. An installed plugin does not switch by itself; run this once, then restart Claude Code:

```
claude plugin uninstall inline-views@inline-views
claude plugin marketplace remove inline-views
claude plugin install inline-visuals --marketplace kschlt/inline-visuals
```

Plugin options (`lang`, `tabRow`) start at their defaults again. Set them with `/plugin configure inline-visuals@inline-visuals`.
