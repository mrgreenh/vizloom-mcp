---
name: vizloom-intro
description: How to work in Vizloom, the desktop app that turns songs into music videos and VJ loops, through its tools. Use it whenever the user mentions Vizloom, or asks to create, edit, look at or render music visuals in it, to organize its visuals library, templates, songs or collections, or how something in the app works. Also read it when the Vizloom tools are missing or failed to start: it says how to find out why.
---

# Working in Vizloom

Vizloom makes one video per song. It analyzes the song (tempo, beat grid, stems), then a **rack** of tracks plays loops and images in time with it. Racks are saved as **templates** and reused.

You act on the app the user has open, and they watch it happen. Work like someone sharing a screen: open what you are about to change, do it in small steps, look at the result, and say what changed.

## If the tools are missing or don't answer

- **A tool says Vizloom is not reachable:** call `open_vizloom`, which starts the app. If it says the setting is off, the user has to switch on **AI Assistants** in Vizloom's settings (the gear at the top right). Ask, wait, try again.
- **There are no Vizloom tools at all** (nothing named `get_app_state`): the plugin's server didn't start. Either this conversation can't reach the user's computer (chats on the web or on a phone, tasks in the cloud), or Node.js 18 or later isn't installed there, which the server needs.
  - If you can run commands on the user's computer, run `node --version`. When Node.js is missing or older than 18, walk the user through installing it: download the version marked **LTS** from https://nodejs.org and run its installer (rather than Homebrew or nvm, so that every app finds it). Then they restart this app and start a new conversation.
  - If you can't run commands, give the user those same steps, and say this conversation has to run on their computer.
  - Meanwhile you can answer questions from the references below. For the rest, point to [ai-assistants](references/ai-assistants.md).
- Never edit Vizloom's library files or its database yourself.

## How to start

1. `get_app_state`: what is open, what is selected, whether something is running. Call it again whenever the user may have moved on. "This song" is the open one.
2. Read the reference for the job (the table below). Reading one first is cheaper than undoing.
3. When the request will change anything, call `create_checkpoint` before the first change: once per request, not per change, so that restoring brings back the state from before it. Its description says what the user asked for and what will change, so that they could pick it out of the list (`list_checkpoints`, the last five).

## The rules that matter most

- **Show your work.** `open_song` before changing a composition, `reveal_in_library` after adding visuals, `reveal_tracks` after changing tracks.
- **Look before saying it is done.** `capture_preview_frames` after every change that should be visible. It is quick and has no watermark. `render_frames` only when the detail at full resolution matters or the user wants the picture.
- **The free version puts a watermark** on renders and on `render_frames` pictures. It is not a defect. `get_license_status` tells which version the user has: say it before rendering something to publish.
- **Ask first** before applying a template to a rack that has tracks, deleting what you didn't make, starting a render nobody asked for, replacing a file, restoring a checkpoint, or switching to another library the user didn't name. One question for the whole job.
- **Don't ask** for what a single `undo` takes back: do it, look at it, report it.
- **Applying a template and importing songs empty the undo history**, for every composition. Do them before other changes.
- **Things take time.** Imports, analysis and renders go on after the call returns: use `wait_for`. When it says `done: false`, tell the user where things stand and call it again. During a render Vizloom does nothing else, for you as for the user: every tool is refused but `get_app_state`, `get_render_status`, `wait_for` and `cancel_render`.
- **Note lengths count bars, not beats.** An input that takes a tempo subdivision reads `1/4` for one beat and `1` for a bar of four: "every 8 beats" is `2`. This holds even when the input's name says "(Beats)". The table is in [reading-the-music](references/reading-the-music.md).
- **Keep reads small.** `list_tracks` with `includeInputs: false` first, then the tracks that matter.
- Names are the user's: call things what they are called on screen, not by their id.

## References

Written for you:

- [Building in the Rack](references/building-racks.md): What decides how a rack looks and moves, and the mistakes that are easy to make through the tools.
- [How Work Flows Through Vizloom](references/how-work-flows.md): The steps of a composition, what runs in the background, and what has to be open or ready before a tool works.
- [Looking at the Work](references/looking-at-the-work.md): Preview frames first, full resolution stills only when they are needed, and the watermark of the free version.
- [Reading the Music](references/reading-the-music.md): How to find drops, breakdowns and hits in a song through the tools, and how song structure is stored.
- [Undo, Checkpoints and When to Ask](references/staying-safe.md): How each change can be taken back, and which ones need the user's word first.

From the user guide, to answer questions and to know what the user sees:

- [AI Assistants](references/ai-assistants.md): Let Claude, ChatGPT or Codex work in Vizloom with you: what they can do, and how to connect them.
- [Collections](references/collections.md): Organize your songs in the Vizloom Library and manage per-collection settings.
- [De-Mixer](references/de-mixer.md): Split a song into stem-based, frequency-filtered, and transient-aware audio tracks.
- [Building Custom Effects](references/building-custom-effects.md): Package node graphs into reusable effects: nodes groups, nodes as track types and adjustment layers.
- [Tracks and Nodes](references/tracks-and-nodes.md): Learn how tracks and nodes work together
- [Adjustment Layers](references/adjustment-layers.md): Tracks that rework what their neighbors made: the visuals below them, or the animation above them.
- [Rack Groups](references/rack-groups.md): Group tracks to keep large racks tidy, blend them together and contain their effect on other tracks.
- [Working with Tracks](references/working-with-tracks.md): Types of tracks, how they reference each other, the track controls, and why their order matters.
- [Templates](references/templates.md): Save and reuse your creative editor configurations across songs.
- [Glossary](references/glossary.md): Definitions for core Vizloom concepts and tools.
- [Keyboard Shortcuts](references/keyboard-shortcuts.md): Master Vizloom with these essential keyboard shortcuts.
- [Library Settings](references/library-settings.md): Configure your Vizloom Library: pick its database location and relocate missing audio or visual files.
- [Live Setup](references/live-setup.md): Play your rendered videos in sync with the music at a show: from DJ software, the club's players, a VJ's rig or a live set.
- [Quick Start Guide](references/quick-start.md): Get up and running with Vizloom in minutes
- [Visuals Library](references/visuals-library.md): Organize your visuals and templates with folders and tags, then search, filter and sort them.

The pages have pictures, each with a note on when to open it. They are in `assets/`. Show one to the user when they can't find something on screen.

Every node and what it does: call `list_node_types`.

## Other skills of this plugin

`assign-templates` (a first template for each new song), `fine-tune` (the song's structure follows its drops and breakdowns), `visuals-research` (find visuals online and import them), `auto-tag` (tag the library), `nodes-layout` (arrange the nodes of a nodes editor tidily). When the user asks for one of these in their own words, follow that skill.
