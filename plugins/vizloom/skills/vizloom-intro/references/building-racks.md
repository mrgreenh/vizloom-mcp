# Building in the Rack

Read [Working with Tracks](working-with-tracks.md) first. This page has what matters when working through the tools.

## Two Orders at Once

- **Visual tracks** are drawn bottom to top: the first of the list covers the ones after it. A track added at the top may hide everything.
- **Animation tracks** are read top to bottom: a track follows the closest one above it of the type it depends on. Moving a track can change what it follows.

Before adding a full-screen visual, decide its place, and check its blend mode.

## Track Types Come From the Template

A composition has only the track types its template brought. There are no built-in ones, and a composition with the Empty template has none. In order of preference:

1. `list_track_types`, then `add_track` with the one that fits. `add_tracks_for_visuals` makes one track for each visual.
2. Apply a template that has what is needed, if the rack is still empty.
3. `create_track_from_node`, for an effect as an adjustment layer or a node that shows a visual.
4. The node graph, when the user wants a behavior nothing else gives.

Changing a track type changes **every** track made from it. To change one track, set its inputs.

## Values and Animations

An input is either a fixed value or it follows something. The way to make a visual pulse on the kick is to link its opacity, zoom or brightness with `link_track_input`, not to write many keyframes.

- `newAnimationTypeId` makes an animation for that input only. It is the usual choice.
- `animationTrackId` follows an animation track of the rack, which several inputs can share.
- `audioTrackId` follows the raw level of an audio track. Quick, and rougher.

Setting a number on a linked input removes the link, and the animation made for it.

## Small Moves

Change one thing, look at it, then go on. One call is one undo step, so a wrong turn is one `undo` away, and the user can tell what did what. When trying out something bigger on a song that matters, offer `duplicate_song`.

## Visuals

A visual has to be ready (`isCached`) to be used. `get_visual_thumbnails` shows what visuals look like: names are often the file names of downloads and say little. Prefer visuals of one folder or with common tags, since users keep the ones that belong together in one place.
