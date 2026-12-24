# Reading the Music

Vizloom doesn't tell you "the drop is at 1:32" in those words. It gives you curves to read it from.

## Envelopes

`get_envelopes` returns how loud each audio track is over time, and what each animation track computes. A song at 30 frames per second has thousands of values, so start wide and narrow down:

1. The whole song, around 100 points, for the audio tracks: the kick and the bass tell the sections apart. Both high is a groove or a drop. Both low while the rest goes on is a breakdown, an intro or an outro.
2. Then 10 to 20 seconds around a change, with more points, to place it precisely.

The audio tracks are those of the De-Mixer: a stem (drums, bass, vocals, other) or the whole mix, often filtered. If the rack has none that isolates what you need, add one with `add_audio_track`, such as the drums through a low pass to follow the kick. Its id followed by `_transients` gives its hits rather than its level.

For anything finer, `get_song_audio` gives the paths of the audio file and its stems to analyze with your own tools. Never write to those files.

## Beats and Bars

Music changes on bar lines. `get_song` gives the BPM and `offsetSeconds`, where the first beat falls: from there a beat lasts `60 / bpm` seconds and a bar four beats. Sections nearly always last a multiple of 8 bars. A drop you measured at 61.3 s, in a song where a bar starts at 61.1 s, is at 61.1 s.

## Note Lengths Count Bars

An input that takes a tempo subdivision (type `tempoSubdivisionsEnum`, such as the scenes resolution of Song Structure) holds a **note length: a fraction of a bar, not a number of beats**.

| Value               | Lasts                |
| ------------------- | -------------------- |
| `1/16`              | A quarter of a beat  |
| `1/12`              | A third of a beat    |
| `1/8`               | Half a beat          |
| `1/4`               | One beat             |
| `1/2`               | Two beats            |
| `1`                 | One bar (four beats) |
| `2`, `4`, `8`, `16` | That many bars       |

So `1` is a bar, not a beat, and "every 8 beats" is `2`. Go by the input's type and not by its name: some inputs are called "(Beats)" and still take these values.

## Song Structure

Most templates have a **Song Structure** track at the top of the rack. Up means the groove is playing, down means a breakdown. The tracks below follow it: percussion visuals fade out while it is down.

It is stored as **keyframes**, a list of times in seconds, and **each keyframe flips it**. It starts down, so:

| Keyframes           | Meaning                                                        |
| ------------------- | -------------------------------------------------------------- |
| `[0, 64, 96]`       | Up from the start, down from 64 s to 96 s, then up to the end  |
| `[32, 64, 96]`      | An intro until 32 s, then the same                             |

- A breakdown is therefore a **pair**: its start and its end. Removing only one of them inverts everything after it.
- `isOverridden: false` means the keyframes are the automatic detection, which the track's **Sensitivity** input changes. Try two or three values of it before writing keyframes by hand: it keeps adapting if the beat grid changes.
- `set_track_inputs` replaces the **whole list**. Read it, change it, write it all back.
- Some track types have an input that starts the structure up, or inverts it. After a change, check the track with `get_envelopes` instead of trusting the count.

**Track Structure** tracks do the same for a few tracks below them. They start from the Song Structure, and stop following it once they have keyframes of their own. For one visual that should stay out of a section, change the Track Structure above it, not the Song Structure.
