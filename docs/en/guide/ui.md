---
title: Terminal and web UI
---

# Terminal and web UI

ZCF has two editors for the [config file](./config): one in the terminal (`zcf` or `zcf tui`) and one in the browser (`zcf ui`). They check the same things as you edit and carry the same pages — the web sidebar groups them into the same sections (configuration / more tools / ZCF) — so pick whichever fits.

Both edit a draft. Nothing is written until you save, and saving only writes what you changed. If you edit the file in a text editor while ZCF is open, your edits survive as long as you didn't change the same keys in ZCF.

The first save in a session copies the config to `~/.ufomiao/zcf/backups/<time>/` before writing it.

## Pages

| Page | What you do there |
|------|-------------------|
| Agent tools | Tick the agent tools to configure. Each row shows whether the tool is installed and which version. |
| Provider | Start from a [preset](./providers), or fill in the name, API key, endpoints and models. *Remove the provider* takes it out of the config. Save providers as [profiles](./config#profiles) on this page to switch between them. |
| MCP servers | Add, edit, rename and remove servers. Changing the type between `stdio` and `http` resets the fields that only the other type has. |
| Skills | Pick from the ZCF built-in skills, search the community index for more, and add your own sources with, for each, the skills to install. |
| Workflows | A workflow is skills plus agents, as in v3: toggle the ready-made presets, pick the built-in agents, and build your own bundles referencing agents, built-in or community skills, and your MCP servers. |
| Output styles | Pick the built-in output styles to install and the default one. |
| Settings | Settings for ZCF itself, which no tool's config receives: the [config language](./config#configlanguage) and the [download mirror](./mirrors). If `ZCF_MIRROR` is set, the page says so: the variable decides while it is set, and what you save applies once it is unset. |
| Extras | Add companion tools beside the coding ones: the magpie local gateway (`client` or `cli`) and the CCometixLine status bar. |
| Backup | Put files back from a backup run ZCF made before changing them, and prune the old runs. The page works on the saved files, not the draft. |

In the terminal UI the page list is grouped into sections — Configuration, More tools and ZCF — each with its own heading, and pages carry a number across the whole list: press it to jump there from anywhere in the nav. The web UI lists the same pages in a flat sidebar. Saving and applying are one thing: press <kbd>a</kbd> (or the web's Apply button) for the confirmation, below.

Fields are checked as you type. A config with errors cannot be saved, and the page shows what is wrong next to the field.

Secrets stay hidden. The API key and the values of MCP environment variables and headers show as `*` while you edit them, in both editors.

## Language

Two settings sound alike and do different things:

- The **interface language** is what ZCF itself shows. Both editors switch it from their header — the terminal UI with <kbd>L</kbd>, the web UI with the selector next to the path — and save it at once, on its own, without touching the rest of your unsaved draft. It is the config's [`language`](./config#language); `auto` follows the browser's language in the web UI and the system locale in the terminal. In the terminal, one <kbd>L</kbd> press switches between English and 简体中文 and saves that language; to go back to `auto`, use the web UI's selector or set `language` in the config file. `--lang` or `ZCF_LANG` pins it for one run, and the switch is then disabled.
- The **config language** is what the tools themselves work in once ZCF applies. It is a field on the Settings page, and only the tools with a setting of their own receive it. See [`configLanguage`](./config#configlanguage).

Command output such as `zcf plan` follows `--lang` or `ZCF_LANG`, not either setting.

## Terminal UI

| Keys | Action |
|------|--------|
| <kbd>↑</kbd> <kbd>↓</kbd> (or <kbd>k</kbd> <kbd>j</kbd>) | Move between rows or pages. |
| <kbd>0</kbd>–<kbd>9</kbd> | Jump to the page the digit names, or pick that row without running it. |
| <kbd>Enter</kbd> | Open a page, edit a field, toggle an item, step a choice forward, confirm an edit, or run an action. |
| <kbd>→</kbd> | Open the page selected in the page list. Inside a page it does nothing. |
| <kbd>Space</kbd> | Toggle an item, or step a choice forward, such as an MCP server's type. Choices wrap around after the last one. The arrow keys never change a value. |
| <kbd>x</kbd> | Remove the selected item. |
| <kbd>Esc</kbd> or <kbd>←</kbd> | Go back one level, from any row. <kbd>Esc</kbd> also cancels an edit; while you type, <kbd>←</kbd> <kbd>→</kbd> move the caret. |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save. Confirm the field you are typing in with <kbd>Enter</kbd> first. |
| <kbd>L</kbd> | Switch the interface language between English and 简体中文 with one press, from any page, and save it at once. |
| <kbd>q</kbd> | Quit, from the page list. With changes not applied yet, a dialog asks first (Stay · Apply first · Quit anyway); a second <kbd>q</kbd> quits. |

Rows in a list are numbered by what is on screen: `› 3 Label` means <kbd>3</kbd> picks that row, wherever the window has scrolled to.

The terminal UI covers the whole window (the shell gets its screen back on exit) and takes the mouse: click a row to select it and run what <kbd>Enter</kbd> runs, click the page list on the left to switch pages, and turn the wheel to move the selection — on the Apply page it scrolls the plan. Shift-click selects text the terminal's own way. In a window shorter than 23 rows the banner the header is only one line — wordmark, version, config path, language, changes waiting — so even a short window holds the app; the page list scrolls within its section when the window is short.

<kbd>a</kbd> opens the apply confirmation: what changed in the config and what applying installs. Apply saves, plans and applies; the run then lists every step of the plan and ticks each one off as it finishes (`✓` done, `·` up to date, `-` skipped, `✗` failed), with a progress bar of finished steps, and ends on a result card. The arrow keys scroll the run.

Every dialog — the apply confirmation, the result card, the quit dialog and the Backup page's restore and prune confirmations — has a row of buttons with one focused, marked `▸`. <kbd>←</kbd> <kbd>→</kbd> (or <kbd>h</kbd> <kbd>l</kbd>) move the focus, <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> move it round, <kbd>↑</kbd> <kbd>↓</kbd> move it too except on the result card, where they scroll. <kbd>Enter</kbd> runs the focused button, <kbd>Esc</kbd> cancels, and a click runs the button it lands on. The focus always opens on the safe choice: Apply on the confirmation, Back to editor on the result card, Stay on the quit dialog and Cancel on restore and prune.

Colours follow the terminal: gradients where it has 256 colours or more, one cyan accent on 16 colours, and no colour at all under `NO_COLOR` (selection then shows in inverse video). Motion — the wordmark's sweep, spinners, the tide line while applying — plays only while something is happening, and stops for `ZCF_REDUCED_MOTION=1`, in CI, on `TERM=dumb` and when the output is not a terminal. See [environment variables](./config#environment-variables).

Arguments of an MCP server are typed on one line, the way a shell takes them. Quote an argument that contains spaces: `--header "Authorization: Bearer x"`.

## Web UI

```bash
npx zcf ui              # opens the browser
npx zcf ui --no-open    # only prints the address
npx zcf ui --port 4567  # a fixed port
```

The server listens on `127.0.0.1` only and answers only requests for its own address. The printed address ends with `#token=...`. The page sends this token with every API request, so a page from another site cannot read or change your config through the server. Treat the address like a password while the server runs. Stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd>.

The browser receives the config, because the page edits it. Plans and apply results come back masked: you see the diff of each file ZCF edits, with secrets masked, and never the whole file. A long secret keeps its first 3 and last 2 characters, such as `sk-***Xy`, so you can tell which one it is.

<kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>⌘</kbd>+<kbd>S</kbd> on macOS) saves, the same as the Save button. With two tabs open on the same server, each tab saves only its own changes.
