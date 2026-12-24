# Undo, Checkpoints and When to Ask

The description of every tool that changes something ends with how it is taken back. There are three cases:

| The description says    | Take it back with                                  | Covers                                                                    |
| ----------------------- | -------------------------------------------------- | ------------------------------------------------------------------------- |
| `Reversed by: undo`     | `undo`, one step per call                          | Racks, node graphs, beat grid, names of compositions, collections         |
| `Reversed by:` a tool   | That tool                                          | The visuals library: folders, names, moves, tags, templates saved as new  |
| `Not undoable`          | `restore_checkpoint`, if a checkpoint was made first | Deletes, applying a template, saving over a template, analyzing again, replacing or relocating media |

## Undo Is Shared With the User

The history holds the user's edits too, and opening a composition or changing tab is a step, as it is for the user. If the user worked while you did, the last step may be theirs. Undo one step at a time and read what comes back.

`get_app_state`, `undo` and `redo` say how many steps there are (`undoSteps`, `redoSteps`). Note the number before a job of many calls, to know how far back its start is. The user's steps since are counted too, and the history keeps the last 200: once at 200, the number says nothing.

**Importing songs and applying a template empty the history.** Nothing done before can be undone afterwards, in any composition. Do them first, not in the middle of other changes.

## Checkpoints

`create_checkpoint` copies the state of the whole library. The last five are kept: one more deletes the oldest.

- Make it **at the start of each request** from the user that will change anything, before the first change, so that restoring brings back the state from before the request. Not for a request that only reads or looks.
- **One per request, not one per change**, or five changes push out the checkpoints of earlier requests.
- **Describe it so that anyone can pick it out of a list**, the user included: what they asked for and what is about to change, with names and numbers. "Before assigning templates to the 12 songs of the Psytrance set", not "Before changes".
- `list_checkpoints` gives them with their descriptions and times, the most recent first. Each one holds the library as it was **before** what its description says: to take a request back, restore the checkpoint made for it. If more than one could be meant, show the user the list and ask. Times are in UTC: give them in the user's own time.
- Restoring takes **everything** done since back, later requests and the user's own edits included. Say so, and get a clear yes.
- **Checkpoints belong to the library that is open.** After `switch_library` the list is the other library's, and no restore takes the switch back: call `switch_library` again with the folder it gave as `previousLibraryLocation`. The switch empties the undo history too.
- The undo history is empty after a restore. If the user may want today's state again, make a checkpoint of it first, unless there are five and the one to restore is the oldest: it would be deleted.
- It has no media in it. Stems and frames are made again from the source files, if those are still there. Media that came with a template file (.vzlm) is deleted along with its visual, so after a restore that template file has to be imported again: say so before deleting or replacing such a visual.

## Ask First

- Before deleting anything you didn't create yourself in this conversation, or replacing the media of a visual with a file the user didn't name.
- Before applying a template to a rack that has tracks.
- Before starting a render nobody asked for, or replacing a video that exists.
- Before restoring a checkpoint.
- Before switching to another library with `switch_library`, unless the user asked for that library.

One question for the whole job is better than one per song: list what will change, and wait.

## Don't Ask

For what one undo step takes back, do it, look at it, and tell the user what changed.
