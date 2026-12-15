# Undo, the Checkpoint and When to Ask

The description of every tool that changes something ends with how it is taken back. There are three cases:

| The description says    | Take it back with                                  | Covers                                                                    |
| ----------------------- | -------------------------------------------------- | ------------------------------------------------------------------------- |
| `Reversed by: undo`     | `undo`, one step per call                          | Racks, node graphs, beat grid, names of compositions, collections         |
| `Reversed by:` a tool   | That tool                                          | The visuals library: folders, names, moves, tags, templates saved as new  |
| `Not undoable`          | `restore_checkpoint`, if a checkpoint was made first | Deletes, applying a template, saving over a template, analyzing again      |

## Undo Is Shared With the User

The history holds the user's edits too, and opening a composition or changing tab is a step, as it is for the user. If the user worked while you did, the last step may be theirs. Undo one step at a time and read what comes back.

**Importing songs and applying a template empty the history.** Nothing done before can be undone afterwards, in any composition. Do them first, not in the middle of other changes.

## The Checkpoint

`create_checkpoint` copies the state of the whole library. There is only one: making another replaces it.

- Make it **once, at the start** of a job with anything not undoable in it. Never between its steps, or the way back is to the middle of the job.
- `get_checkpoint` says whether there is one and from when. If it is recent and not yours, ask before replacing it: it may be the way back from earlier work.
- Restoring takes **everything** back, the user's own edits included. Say so, and get a clear yes.
- It has no media in it. Stems and frames are made again from the source files, if those are still there.

## Ask First

- Before deleting anything you didn't create yourself in this conversation.
- Before applying a template to a rack that has tracks.
- Before starting a render nobody asked for, or replacing a video that exists.
- Before restoring the checkpoint.

One question for the whole job is better than one per song: list what will change, and wait.

## Don't Ask

For what one undo step takes back, do it, look at it, and tell the user what changed.
