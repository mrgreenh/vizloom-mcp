# Vizloom for AI assistants

The plugin that lets Claude, Codex and ChatGPT work in [Vizloom](https://www.vizloom.com), the desktop app that turns songs into music videos and VJ loops.

Ask in your own words ("the breakdown at 2:30 starts too early", "tag my new loops"), and your assistant works in the app in front of you.

## What you need

- Vizloom, open on this computer, with **AI Assistants** on in its settings.
- [Node.js](https://nodejs.org) 18 or later. The plugin uses it to reach Vizloom.

## Install

**Claude and ChatGPT desktop apps:** download [vizloom-plugin.zip](https://github.com/mrgreenh/vizloom-mcp/releases/latest/download/vizloom-plugin.zip), then upload it in the app's **Plugins** page (**Add**, then **Upload plugin**).

<!-- From the app's marketplace, for when the plugin is listed there.
**Claude desktop app (Cowork):** in **Plugins**, choose **Add**, then **Add marketplace**, and enter `mrgreenh/vizloom-mcp`. Select **Vizloom**, then **Add**.
-->

**Claude Code:**

```
/plugin marketplace add mrgreenh/vizloom-mcp
/plugin install vizloom@vizloom
```

**Codex,** in a terminal:

```
codex plugin marketplace add mrgreenh/vizloom-mcp
codex plugin add vizloom@vizloom
```

The [user guide](https://www.vizloom.com/userguide/ai-assistants) has the rest.

## What is in it

- **Skills** (`plugins/vizloom/skills`): how Vizloom works, taken from its user guide, and five to start from: `assign-templates`, `fine-tune`, `visuals-research`, `auto-tag` and `nodes-layout`.
- **A bridge** (`plugins/vizloom/server/bridge.mjs`): a small script that passes your assistant's requests to the Vizloom app running on the same computer. It connects to nothing else.

These files are built from Vizloom's source at each release, so changes made here are overwritten. For a problem or an idea, open an issue or write on [Discord](https://discord.gg/X8UyNRsrbN).
