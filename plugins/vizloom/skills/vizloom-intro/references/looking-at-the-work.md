# Looking at the Work

You can't watch the video, but you can look at moments of it. Do it after every change that should be visible, before saying it is done.

## Preview Frames Are the Default

`capture_preview_frames` returns small pictures of the open composition, right in the conversation. It is quick and never has a watermark. It is enough for composition, colors, what is visible and when.

Choose the times with intent:

- **Is the right thing on screen?** One frame in the middle of each section.
- **Does it react to the beat?** Three or four frames across one beat: on the hit, then 0.1, 0.2 and 0.4 seconds after it. One frame can't show movement. For the exact shape, read the animation with `get_envelopes`.
- **Did the change work?** The same times before and after.

A black frame may be right: in a breakdown many templates show little. Check the Song Structure there before fixing anything.

## Full Resolution Stills

`render_frames` writes 1920×1080 PNG files, exactly as a render of the video has them. It takes longer and covers the app with the rendering dialog. Use it when:

- the detail matters: grain, thin lines, text, whether a visual is too low in resolution;
- the user wants the picture itself, for a cover or a post.

The files go to a temporary folder and are removed after a day. Copy the ones the user wants to keep.

## The Watermark of the Free Version

Without a license, every **render and full resolution still** carries a Vizloom logo in the top left corner, for part of the video. Preview frames never do.

- It is not part of the composition. Don't try to remove it, and don't report it as a defect.
- `get_license_status` says which version the user has, and the results of `render_frames` and `render_songs` say `watermarked`.
- Tell a user of the free version **before** rendering something meant to be published. A license removes it: the pricing is on vizloom.com.

## Rendering

A render takes about as long as the song, and neither the user nor you can use Vizloom meanwhile: until it ends, the tools only say where it is, wait for it or cancel it. Start one only when asked to, after the preview looks right.
