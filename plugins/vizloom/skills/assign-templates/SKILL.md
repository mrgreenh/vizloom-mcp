---
name: assign-templates
description: Gives a random Vizloom template to each song that hasn't been worked on yet. Use it when the user asks to assign, spread or pick templates for their songs, or to get a set, an album or a collection started in Vizloom.
---

# Assign templates

Gives each song that hasn't reached the **Create** step a template, picked at random. Read the `vizloom-intro` skill first if you haven't in this conversation.

Anything the user says wins over the defaults here: which songs, which templates, how to match them.

1. **Songs.** `list_songs`, all pages, narrowed to the collection or the names the user gave. Keep those whose `progressStatus` is `Loaded`, `Analyzed` or `Beat Grid`. Songs at `Create` or `Rendered` have been worked on: leave them alone, whatever their rack holds.
2. **Templates.** `list_templates`. Leave out the ones with no tracks (`trackCount` 0, as the built-in Empty), and any the user excludes. Prefer the user's own over the built-in ones when there are enough of them. If a template's visuals are not all ready (`get_template`), leave it out and say so at the end.
3. **Songs that already have tracks.** A `trackCount` above 0 means the song has a template other than Empty already, often its collection's default. **Ask before replacing those**, all in one question: how many, their names (the first ten if there are many), and that their tracks will be lost. Songs with no tracks need no question. If the user says no, or doesn't answer, go on with the others.
4. **Analysis.** A song being analyzed, or waiting for it, can't take a template. `wait_for` with `what: "analysis"`, or leave it for last.
5. **Say what it costs.** Applying templates empties the undo history of the app. If `canUndo` is true in `get_app_state`, tell the user and get a yes, in the same question as step 3.
6. `create_checkpoint`, labelled "Before assigning templates".
7. **Pick and apply.** Mix the templates up yourself (no need to run a command for it) and deal them out, so that each is used before one comes back, and neighbours in the list differ. Call `apply_template` once per template, with all its songs.
8. **Report** a short table: song, template. Then name the songs you skipped and why, and say that the checkpoint can bring everything back.

Don't open the songs one by one. Offer to open one so the user can see it.
