---
name: fine-tune
description: Makes the Song Structure of a Vizloom composition match the music, so that drops and breakdowns show where they happen. Use it when the user asks to fine-tune a song, or says that a drop, a breakdown, an intro or an outro starts too early or too late, is missed, or doesn't show in the video.
---

# Fine-tune the song structure

Works on the open composition, or the ones the user names, one at a time. Read [reading-the-music](../vizloom-intro/references/reading-the-music.md) first: it says how the structure is stored and how to find sections.

1. **Open it** at `Create` with `open_song`, even if nothing turns out to need a change: the user follows along, and the preview needs it. A composition at `Loaded` has to be analyzed first. Ask the user whether the beat grid is right if they have never checked it: everything snaps to it.
2. **Find the structure tracks.** `list_tracks` with `includeInputs: false`, then again with the ids of the tracks whose type is about the song's structure: "Song Structure" and "Track Structure" in the built-in templates. The user's templates may call them something else: look for an animation track with a keyframes input and others depending on it. If there is none, say so and stop: this rack doesn't use one.
3. **Listen.** `get_envelopes` over the whole song for the kick, the drums and the bass. Write down where they come in and drop out for 4 bars or more, then look closer around each change and place it on a bar line. Do this before reading what the app detected, so it doesn't lead you.
4. **Compare** with the Song Structure's own envelope, from `get_envelopes`. If each change is within a beat of yours, it is right: say so and change nothing.
5. **Sensitivity first.** While the keyframes are the detected ones (`isOverridden: false`), try two or three values of the track's Sensitivity input and compare again. If one gets every section, keep it.
6. **Then the keyframes.** Otherwise start from the closest detection and move, add or remove the wrong ones. Write the whole list with `set_track_inputs`. Keep them in pairs: a breakdown is the time it starts and the time it ends.
7. **Keyframes the user placed are theirs.** If the track has its own already (`isOverridden: true`), show what you would change and ask.
8. **Track Structure** tracks refine it for the tracks below them. Touch one only if it has keyframes of its own that no longer agree, or if the user asks.
9. **Check.** Read the envelope again, then `capture_preview_frames` in the middle of each breakdown and right after each drop. The groove's visuals should be gone in the first and back in the second.
10. **Report** the sections as a short list of times (`1:04 breakdown, 1:36 drop`), what you changed, and what you weren't sure of. Offer to play one with `control_playback`: the user's ear decides.

Change only the structure, not the look. If something else seems off, mention it.
