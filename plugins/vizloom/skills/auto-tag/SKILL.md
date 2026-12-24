---
name: auto-tag
description: Looks at the visuals in the Vizloom library and gives them the existing tags that fit. Use it when the user asks to tag, label or sort their visuals, loops or media in Vizloom.
---

# Tag the visuals

Looks at each visual and gives it the tags **the library already has**. Read the `vizloom-intro` skill first if you haven't in this conversation.

1. **Tags.** `list_library` returns the library's tags. Read their names: each has to mean something you can see in a picture ("Space", "Red", "Faces"). Leave alone the ones you can't tell from a picture (an event, a person's name, "Favorites", "To review").
2. **If there are no tags, or too few to be useful,** look at some of the visuals, suggest 5 to 12 tags that would split this library well, and wait for a yes before `create_tag`. Otherwise never make new tags: suggest them at the end.
3. **Visuals.** `list_library` with `recursive: true`, all pages, in the folder the user named or the whole library. Use the folder's path and the file's name as hints.
4. **Look** with `get_visual_thumbnails`, a batch at a time. It is one frame: when that says little (a black frame, a fade), go by the name, or leave it.
5. **Tag only what is obvious.** A tag fits when the user would agree at a glance. No tag is better than a wrong one. Keep the tags a visual has.
6. **Apply** with `tag_library_items`, one call per tag with the visuals that get it, as you finish each batch, so that progress isn't lost. Leave out the visuals that already have that tag. With more than 100 visuals, show the user what you chose for the first batch before going on.
7. **Show it:** `open_library`, then `set_library_view` filtered by one of the tags.
8. **Report** how many visuals got each tag, how many got none, and the tags you would add.

To take it all back, call `tag_library_items` again to remove each tag from the visuals you gave it to: keep the list. It must not hold a visual that had the tag before you started, or the user loses a tag of theirs.
