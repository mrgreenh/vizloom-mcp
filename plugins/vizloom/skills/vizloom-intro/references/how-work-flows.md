# How Work Flows Through Vizloom

## A Composition Moves Through Steps

A song in the library is called a **composition** in the app and `song` in the tools. `progressStatus` is the furthest step it reached:

| Status      | What it means                                        | What comes next                                            |
| ----------- | ---------------------------------------------------- | ---------------------------------------------------------- |
| `Loaded`    | Imported, never analyzed. No tempo, no stems         | `analyze_songs`                                            |
| `Analyzed`  | Tempo, beat grid and the four stems are there        | The user checks the beat grid, or skips it                 |
| `Beat Grid` | The user opened the beat grid                        | `open_song` at `Create`                                    |
| `Create`    | It has been worked on: rack, nodes, preview           | `render_songs`                                             |
| `Rendered`  | A video was made. It can still be edited and rendered | Nothing has to                                             |

Skipping is not possible: a composition at `Loaded` has nothing to build on. Importing starts the analysis by itself.

**The beat grid matters.** Every animation snaps to it, and a grid that is off makes the whole video feel off. Detection is right most of the time. It cannot be checked by listening through the tools, so for work the user cares about, open the composition at `Beat Grid` and ask the user to confirm.

## What Has to Be Open

- **Any composition, open or not:** reading it, applying a template, collections, names, render settings, rendering, envelopes.
- **The open composition, at `Create`:** everything that changes the rack, the De-Mixer or the node graphs, and `capture_preview_frames`. Call `open_song` first.

Opening is also how the user follows the work. Before changing something, open the composition it belongs to. After adding visuals, call `reveal_in_library`. After adding or changing tracks, call `reveal_tracks`.

## What Runs in the Background

| Started by                                        | Wait with                           | Until then                                                        |
| ------------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------- |
| `import_songs`, `analyze_songs`, `reanalyze_songs` | `wait_for` with `what: "analysis"`  | The composition can't be opened past `Analyzed`                   |
| `import_visuals`, `reload_visual_cache`, `replace_visual_media`, `relocate_missing_files` | `wait_for` with `what: "visuals"`   | The visual can't be put in a rack, nor a template using it applied |
| `render_songs`, `render_frames`                    | `wait_for` with `what: "render"`    | Every tool is refused but the four below                           |

During a render the user can do nothing in Vizloom but cancel it, and the same goes for you: only `get_app_state`, `get_render_status`, `wait_for` and `cancel_render` answer, and every other tool is refused with a message naming the render. Wait for it, and cancel it only when the user asks.

An analysis takes from seconds to minutes a song, a render about as long as the song or longer. Don't hold the user's attention for a whole queue: say how long it may take, and offer to come back to it.

## The Files Are the User's

Vizloom plays songs and visuals from where they are on disk. When they move, or their disk isn't connected, the library still lists them but can't play them.

- **Files that moved or were renamed:** `list_missing_files`, show the user what is missing, and **ask where the files are now**. Then `relocate_missing_files` with the folder or the files they name. Don't guess the place or search their disk. If they already said where, go ahead.
- **Other media for the same visual:** `replace_visual_media`, with the file the user chose or one you made for this. It changes every composition and template using the visual, so say which ones do (`get_visual` with `includeSongs`). To change one track only, import the file as a new visual and choose it for that track with `set_track_inputs`.

## Settings Come From the Collection

Framerate, renders folder, render range, whether videos have audio and the template new songs start with belong to the **collection**. Compositions outside any collection share one set of settings. `set_render_settings` overrides a few of them for one composition. A render needs a destination folder, and a fresh library has none: ask the user for one.

## Keep Reads Small

A rack with all its inputs, or a whole node graph, is long. List first (`list_songs`, `list_tracks` with `includeInputs: false`), then ask for the tracks or the group that matter.
