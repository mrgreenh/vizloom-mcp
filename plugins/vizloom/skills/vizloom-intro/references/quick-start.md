# Quick Start Guide

**Contents:** [What is Vizloom?](#what-is-vizloom) · [Step 1: Visuals Library](#step-1-set-up-your-visuals-library) · [Step 2: Import Songs](#step-2-import-songs) · [Step 3: Synchronize](#step-3-synchronize-the-beatgrid) · [Step 4: Create Video](#step-4-create-your-video) · [Step 5: Render](#step-5-render) · [What's Next?](#whats-next)

Video for the user: [Vizloom Quick Intro](https://www.youtube.com/watch?v=LxhJ3Pg3um4)

---

## What is Vizloom?

Vizloom is a **procedural video editor** built for DJs, producers, and artists. It helps you automate the link between music and visuals, so you can turn even very long shows into immersive, synesthetic journeys.

Starting with just a couple minutes per track, you can turn your music library into a library of music videos — ready to mix live in Rekordbox, Serato, Resolume, or other DJing/VJing software. Yes, there is other apps out there to slap visuals onto music... Vizloom is meant for leveling it up, making your audio-visual association feel intentional, carefully curated and ultimately high quality.
Your videos will capture drops, breakdowns, and groove with precision. The result: a performance that brings sonic worlds and storytelling to light.

There are three types of source materials feeding this process:

- **Art curation**: you'll be building a personal collection of visual art over time;
- **Music selection**: if you are a DJ, you've been doing this already;
- **Workflow Automation**: slowly build out your own Vizloom "templates", which automate your visualization styles, and bring into one place the controls you need to rapidly customize each song.

```mermaid
graph LR
    A["🥁 Your curated selection<br/>of **music**"] --> C{"⚙️🎚️🤖 Your Vizloom<br/>Templates"}
    B["🎨 Your curated selection<br/>of **visual art**"] --> C
    C -->|Generate| D["🎬 Music videos"]
    D --> E["💿 Video-mixing on Rekordbox / Serato / Djay / Virtual DJ, etc."]
```

---

## Step 1: Set Up Your Visuals Library

Before creating videos, you'll need some visual assets. [Vizloom comes with some templates to get you going](https://www.vizloom.com/templates) (find the instructions in your welcome email).

1. Open the **Visuals Library** by clicking the purple button at the top of the window (it should open automatically on your first launch)
2. Drag the template files onto it. Their contents will automatically get organized into folders.

You can also add your own visuals the same way: videos (`.mp4`, `.mov`, `.webm`), GIFs and images.

Your visual library is the foundation of your Vizloom workflow. Curate it in the same way you curate your music: keep things coherent with your music genres and the vision you have for the vibe you want to create.

Picture: `assets/quick-start-visuals-library.jpg`. Open it, or show it, when the user can't find the Visuals Library or where to drop their files. (Visuals Library dialog with the toolbar, the folder tree, a click-or-drag-to-add tile and visual folders in a grid)

---

## Step 2: Import Songs

1. Close the visuals dialog by clicking the X button
2. Drag your music tracks onto the window

The analysis extracts the tags, BPM, and audio stems from your tracks. It generally takes a couple minutes, but it should leave enough bandwidth for you to get working on whichever tracks are already analyzed. Since for this tutorial we only have this one, while we wait let's familiarize with Collections.

### Detour: Collections

If you click on the Folder icon to the left of the song's album art, you'll be prompted to create a new collection. Let's click, call it "Tutorial" and confirm. This song is now part of the "Tutorial" collection.

Picture: `assets/quick-start-new-collection-menu.jpg`. Open it, or show it, when the user can't find how to put a song in a collection. (Track row with folder icon and New Collection option in the menu)

If you click on the sidebar button at the top-left corner of the window, you'll access the list of available collections. Collections are a way to organize your songs, and customize your workflows for specific genres, gigs or visual styles. The sliders button in the top-right corner will open the settings for that collection (or the default settings, if you are visualizing "All" songs).

Picture: `assets/quick-start-collections-library-overview.jpg`. Open it, or show it, when the user can't find the collections sidebar or a collection's settings button. (Vizloom main window with Collections sidebar and a populated song list. This screenshot is an example of what things look like once you start adding more songs and organizing them into collections. The collections and the settings buttons are highlighted in red.)

## Step 3: Synchronize the Beatgrid

Analysis should have completed by now. At this point we can click directly into the **Synchronize** tab.

Picture: `assets/quick-start-synchronize-tab.jpg`. Open it, or show it, when the user can't find the Synchronize tab. (Top tab bar with the Synchronize tab highlighted on the song's row)

Use the offset slider to align the beatgrid with your track. Here's how to get it right:

1. **Watch the visual clues** — the beat bar should pulse in perfect sync with the kick, the clap with the clap etc...
2. **Listen to the metronome** — while the song plays, a beep falls on every beat, higher where a measure starts.
3. **If it keeps going out of sync** reset the offset, then try adjusting the BPM (the automatic analysis can sometimes be wrong).
4. **Click around the waveform** — jump to different sections of the song to verify alignment

Most of the time the automatic detection is spot-on, but it's worth double-checking as it can be tricky to fix it later.

Picture: `assets/quick-start-synchronize-view.jpg`. Open it, or show it, when the user needs help reading the beatgrid lanes or finding the offset and BPM controls. (Synchronize view with waveform, beatgrid lanes (Beat, Snare/Clap, Measure, Hat) and offset/BPM controls)

> **Note:** HDMI adapters, bluetooth connections and the like tend to introduce lag, causing this syncing process to yield bad results. Use wired headphones / speakers or the speakers of your laptop directly if possible.

---

## Step 4: Create Your Video

Click on the **Create** tab to start building your video.

### Choosing a Template

Picture: `assets/quick-start-templates-menu.jpg`. Open it, or show it, when the user's rack is empty and they can't find how to load a template. (Add Track and Choose Template options, with the Load template dropdown showing the built-in Empty, Layered Visuals, and Scene Cuts alongside a saved template)

Pick the **"House"** template we just imported. This template layers elements of the scene on top of each other according to various elements of the music. This is just one possible stylistic choice of infinite ones, as every template can be reprogrammed in the nodes editors to do wildly different things.

This template will generate a first draft of the song's structure as soon as applied. Where the chart is down, there is a breakdown, a lull in the song (this can include intros and outros). Where it's up, the drums and bass are playing in full swing, and various visuals will be active to represent that energy. If you were to drag around the "sensitivity" slider, you'd see the results varying, effectively providing you with different options. Let's leave it at 0.5, and skip through the track ([arrow keys to skip and space to toggle playback](keyboard-shortcuts.md)) to hear whether all drops and breakdowns seem to map correctly to what we hear.

In this case, I felt the need to only correct two breakdowns, marked with A and B in this image below.

Picture: `assets/quick-start-song-structure-sensitivity.jpg`. Open it, or show it, when the user can't find the Song Structure track's Sensitivity control. (Song Structure track in the Rack view, with an arrow pointing to its Sensitivity control and the over-eagerly marked breakdowns boxed on the graph)

- Breakdown "A" is introducing a nice punctuation, as it's bringing about the light of day just as a more calm section of the song transitions into a more energetic one. It would be nice to keep it, but it is beginning a little too early, causing the visuals of the percussions to disappear while the kick is instead still playing.
- Breakdown "B" just doesn't feel right, let's remove it altogether.

In the first track ("Song Structure"), in the controls panel on the right, there is a "_Adjust Keyframes_" widget. You can scroll the controls horizontally to bring it fully into view.

Let's click the "+" cursor icon: this will make the Song Structure chart as well as the song's waveform become interactive, and highlight the keyframes as white horizontal lines. Those lines can be dragged around to properly align breakdowns and drops, new ones can be added by clicking on the charts, and they can be removed by holding ALT while clicking on them. Knowing all this, time to fix up the song's structure. Note how all charts in the rest of the page are also adjusting to the changes you make here:

Picture: `assets/quick-start-song-structure-breakdowns-marked.jpg`. Open it, or show it, when the user asks how to spot the breakdowns the Song Structure missed. (Song Structure with two missed sections highlighted on the waveform and an annotation pointing at a subtle breakdown in the audio)

- **Let's shorten breakdown A:** first, switch the quantization to "2" using the widget in the top-right corner of the chart. "2" here means "2 measures", a.k.a. 8 beats. You'll notice the light gray grid becoming more granular. Now let's hover the left keyframe of Breakdown A (the mouse cursor should change to two little horizontal arrows) and drag it just one tick to the right.
- Then let's **keep "ALT" pressed**, your mouse cursor will change to the "minus" variant. **Click on the pair of keyframes of breakdown B to remove it**.

Picture: `assets/quick-start-song-structure-breakdowns-fixed.jpg`. Open it, or show it, when the user asks what a correctly marked Song Structure looks like. (Song Structure with the added breakdown around 2:33-3:04 and the small interruption near the end cleaned up via Remove Breakdown. Once you are done, the keyframes shoul look like this. Press Enter or Esc to confirm your change.)

Congratulations! The Song Structure is now looking the way we hear it, and all other tracks have adapted accordingly. For the perfectionists out there: you'll notice "Track Structure" animations already inserted between some other tracks: these inherit their initial shape from the work you have done here, but allow you to further refine things just in the same way. Try modify their keyframes to see what happens.

All tracks already have visuals assigned to them (but of course you can swap any of them out with any other media on your disk). You can further customize their look using the sliders on each track
(press "tab" to have them all controls expand for easier access). Play the video
to preview it, have some fun with it. In the end, it should look something like
this:

Picture: `assets/quick-start-visuals-assigned.jpg`. Open it, or show it, when the user asks what the rack looks like once its tracks have visuals. (Rack view with visuals assigned to the Kick, Clap, Hat and Breakdown tracks, showing the resulting frame in the preview)

---

### Templates

Picture: `assets/quick-start-save-template.jpg`. Open it, or show it, when the user can't find the save template button. (An arrow is pointing to the save templates button.)

You can save the contents of the editor as a new template any time. This allows you to iterate on your workflow and visual style, and easily apply it to more songs. If you are a visual artist, you can create a template to determine how your visual art is meant to respond to characteristics of music, and export it as a package for others to easily import and apply. Find out more on the [Templates](templates.md) page.

### Going Deeper

Through the button on the right of the playback controls, you can toggle open the de-mixer. If you click on the headphones buttons, or select any audio track by clicking on an empty space on it, you can quickly get an idea of the inputs going into this template.

Picture: `assets/quick-start-de-mixer-panel.jpg`. Open it, or show it, when the user can't find the De-Mixer. (De-mixer panel open next to the rack, with Hi Freq Drums and Waveform audio tracks, headphone preview buttons, and frequency controls)

The **Visualization** and **Animations** tabs contain the node trees that define templates and program every aspect of their behavior. You can modify any template down to its most minute detail, from timing curves to visual parameters.

---

## Step 5: Render

Picture: `assets/quick-start-render-toggle.jpg`. Open it, or show it, when the user can't find a song's Render toggle. (Top of the song row showing the Create button and the Render toggle switched on)

When you're happy with your video:

1. Toggle the **Render** checkbox to mark the song as ready
2. Move on to your next track, prepare its video, and so on... There is no set rule on the effort to spend on each song. If you are just fine-tuning a template you can get great results in just a couple minnutes. However this editor allows you to keep experimenting and being creative for as long as you like.
3. When ready, go back to the songs view (button to the left of your song's metadata) and click **Render Queued** to produce the full-resolution videos (currently, that means 1920 x 1080).

Picture: `assets/quick-start-render-queued-button.jpg`. Open it, or show it, when the user can't find the Render button in the songs view. (Top toolbar with the Render button highlighted next to Analyze All and Stop Analysis)

> **Pro tip:** Prepare several songs, then click "Render All" before going to bed to let your laptop work overnight ;)

---

## What's Next?

You've learned the basics! Here are some ways to level up:

- **Take your videos to a show** — [Live Setup](live-setup.md) explains how to play them in sync with the music, whether you DJ from a laptop, on the club's players, with a VJ, or play a live set.
- **Join our [Discord](https://discord.gg/X8UyNRsrbN)** — There's a channel to crowdsource links to visuals, share your work, discuss ideas to improve Vizloom, etc.
- **Follow [our socials](https://www.vizloom.com/links)** to stay updated on new features
- **Share your work** — Made a visual DJ set using Vizloom? Send it to info@vizloom.com to get featured!

---

Stay artsy! 🎵🎨
