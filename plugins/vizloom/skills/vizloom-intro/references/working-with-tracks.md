# Working with Tracks

**Contents:** [Types of Tracks](#types-of-tracks) · [Referencing and Nesting](#referencing-and-nesting-between-tracks) · [Modifying the Rack](#modifying-the-rack) · [Tracks Order Matters](#tracks-order-matters) · [Differences and Similarities](#differences-and-similarities-with-other-software)

---

Picture: `assets/working-with-tracks-creative-editor.jpg`. Open it, or show it, when the user needs to find their way around the Rack view. (Screenshot of the Rack view)

The Rack View is where you will likely spend most of your time creating videos, since this is where visuals and animations get combined to generate the music video. The specific controls and tools available to you in a rack will depend on the node graphs that have been defined in the Visualization and Animations [nodes editors](https://www.vizloom.com/userguide/creative-editor/nodes-editors), so refer to that guide for more information on that topic.

## Types of Tracks

Even though the available types of tracks are determined in the nodes editors, there is an important distinction to be made between two categories: **Animation** tracks and **Visualization** tracks. The easiest way to distinguish the two is from the little icon next to their names, but there are other distinctions described below.

### Animation Tracks

Picture: `assets/working-with-tracks-animation-track.jpg`. Open it, or show it, when the user can't tell an animation track from a visualization track. (Screenshot of a visualization track)

- **These are defined within the _Animation_ editor.**
- **Their output is always an animation**, which can be thought of as the equivalent of "envelopes" or "automations" in popular video editing, music production and animation programs.
- Their **inputs cannot include Visuals or other Animations**.

_Animations_ are graphs that describe how a value changes over time. Per se, they don't carry any association with parameters that would result in visual changes in your video, but they can be associated with things that do—like the _Opacity_ of a visual, or the _Hue_ value of a _Color Adjustment_ filter. More on that later.

If you are used to using existing video editing, animation, or music production software, jump to this section for a useful comparison: [Differences and Similarities with Other Software](#differences-and-similarities-with-other-software).

### Visualization Tracks

Picture: `assets/working-with-tracks-visualization-track.jpg`. Open it, or show it, when the user can't tell a visualization track from an animation track. (Screenshot of a visualization track)

- **These are defined in the _Visualization_ editor.** They differ from Animation tracks in two important ways:
- **Their inputs can include Visuals AND Animations!** These inputs are not available for Animation tracks.
- **Their output is always a Visual**.
  - They can include an Animation as an optional output too, which is sometimes used to preview further calculations they might be doing on input animations. This can be viewed by selecting the "Combined Results" pill in the legend. Tracks with no other animation show their combined animation by default.

Picture: `assets/working-with-tracks-combined-results.jpg`. Open it, or show it, when the user can't find the Combined Results pill in a track's legend. (Screenshot of a visualization track using Combined Results. This _Riser_ visualization track type has 3 animations plugged into various inputs. Because it internally **multiplies** those input animations by each other, it offers a _Combined Results_ option to preview the resulting animation it will be using for the visual's opacity.)

## Referencing and Nesting Between Tracks

In order to "edit" your video and add motion to various effects, you will need to point various parameters of visualization tracks (e.g. "opacity") to animations that drive them. To this end, you can use these widgets on Visualization tracks:

Picture: `assets/working-with-tracks-animation-picker.jpg`. Open it, or show it, when the user can't find how to drive a track's control with an animation. (Animation pickers and their dialog)

They will often appear as simple sliders where you can specify constant values. However, the toggle button on the left allows you to turn them into an "animation picker". There are two categories of choices within these pickers:

- **Choose an existing animation**: these let you point the field to an existing animation track. This is especially helpful for reusing animation tracks from different fields. Clicking on the animation's name on the graph legend will simply scroll you to the referenced Animation track.

  Picture: `assets/working-with-tracks-animation-track-reference.jpg`. Open it, or show it, when the user asks how to tell that a control follows another track's animation. (Animation track reference. This "Clap" visualization track is leveraging the "Clap Percussion" animation track above it. The arrow next to the animation name in the graph legend denotes that this is a reference to another track.)

- **Create a new, nested animation**: these options create a new animation track that will only be utilized within the current Visualization track. You can edit the parameters of these "nested" Animation tracks too by selecting the edit button on the picker, or clicking on their name in the graph legend.
  - If you change your mind later, when one of these animations is selected you can use the duplicate button to copy it into its own track.

Picture: `assets/working-with-tracks-nested-animation.jpg`. Open it, or show it, when the user can't find a nested animation's controls, or how to leave them. (Nested animation track. This "Hat" visualization track instead has a "Percussion"-type animation nested within its opacity field. By selecting the animation's name in the graph legend, you can access its controls. You can back out of this state by clicking the "x" buttons that appear on the graph or in the box on the right.)

## Modifying the Rack

You'll often need to customize a rack to achieve your vision for any given song. Most of the relevant controls can be found in the name box to the left of each track. Visualization tracks have a couple extra elements so we'll look at one of those as an example:

Picture: `assets/working-with-tracks-controls-box.jpg`. Open it, or show it, when the user can't find a track's Expand, Duplicate, Show / hide, Collapse or Drag button. (A visualization track's controls box, labeled: the track type, the blend mode, and the Expand controls, Duplicate, Show / hide, Collapse and Drag buttons)

Here are some things worth calling out:

- The **Expand** button will cause the controls to expand to cover the entire available width, covering the graph. Press `Tab` to expand all rows at the same time.
- Tracks can also be **collapsed vertically** to a single compact row, showing a miniature bar preview of their animations — handy for keeping large racks manageable. A collapsed track still lets you take some actions directly on it, like renaming, duplicating or reordering it. Press `Shift + C` to expand all tracks at once, or to collapse them all.
- You can **duplicate** tracks and nested tracks for reuse.
- You can **rename** any track by double-clicking on its name.
- **Reset All Fields to Default**, in the right-click menu, brings every control of the selected tracks back to its default value in one step.
- The **eye** button on visualization tracks hides that track from the preview, or shows it again. `Alt`-click it to show only that track (or, if another track is already hidden, to bring all of them back), or press `S` to do the same for the selected track(s). Hiding tracks can be undone, is saved with the composition (and with templates), and hidden tracks are left out of the rendered video too.
- The **animation pills** in a track's chart legend have eye buttons too: they toggle an animation in or out of the chart, and `Alt`-click shows only that one.
- Hovering the small track-type label at the top of a track reveals a circular **nodes icon**: click it to jump straight to the corresponding output node in the nodes editors. If you are editing a nested animation, the same icon appears when hovering its name at the bottom of the box.
- The **search** in the Rack's toolbar (`Ctrl/Cmd + F`) filters the tracks by name, by track type, or by the visuals they use (a visual's name, folder or tags).
- The **dependency highlighting** toggle next to the search (or `Shift + H`) dims every track the selected one has no influence on, so you can see at a glance which tracks it affects. See [Tracks Order Matters](#tracks-order-matters) for how tracks depend on each other.
  > Pro tip: One way to speed up your workflow is to go through all tracks to adjust the animations as needed, then press `Tab` to expand all controls and go through all tracks again to put together and customize the visuals.

### Adding Tracks

Press `Shift + A`, or click the **+** button in the Rack's toolbar, to open the Add Track menu. It lists every track type defined in the nodes editors, and shows the description of the highlighted one next to it. The new track is added right under the selected one, or at the end of the rack when no track is selected.

Picture: `assets/working-with-tracks-add-track-menu.jpg`. Open it, or show it, when the user can't find the Add Track menu. (The Add Track menu, opened from the + button in the Rack's toolbar, with the Solid Color track type highlighted and its description shown next to the menu)

The **Create New Type…** entry turns any node (or nodes group) into a new track type in one go, without opening the nodes editors. See [Any Node as a Track Type](building-custom-effects.md#any-node-as-a-track-type) for more.

[Adjustment layers](adjustment-layers.md) have a menu of their own: click the button next to the **+**, or press `Ctrl/Cmd + Shift + A`. It lists the adjustment layer track types, and its **Create New Type…** entry offers the nodes that can become one.

Picture: `assets/working-with-tracks-add-adjustment-layer-menu.jpg`. Open it, or show it, when the user can't find the Add Adjustment Layer menu. (The Add Adjustment Layer menu, opened from the adjustment layer button in the Rack's toolbar: Create New Type, the Visual Adjustments visual adjustment layer and the Invert Signal animation one, highlighted with its description)

The Rack's right-click menu has all of the above too, along with the actions on the selected tracks:

Picture: `assets/working-with-tracks-rack-context-menu.jpg`. Open it, or show it, when the user can't find an action in the Rack's right-click menu. (The rack's right-click menu on a track: Rename, Duplicate Track, Delete Track, Reset All Fields to Default, Group Tracks, Show Track, Add New Track, Add Node as Track, Add Node as Adjustment Layer, Apply Template, Save Rack as Template and the rack-wide toggles, including Expand / Collapse All Tracks)

As racks grow, [Rack Groups](rack-groups.md) keep related tracks together, and [Adjustment Layers](adjustment-layers.md) apply an effect to several tracks at once.

## Tracks Order Matters

The fact that the order of tracks actually matters might not sound like a big surprise: just like in other video or image editors, **visualization tracks act as _layers_**, as they are blended one on top of each other. The first track in the rack will be on top of everything else, and the last one will act as background.

However, there is another aspect influenced by their order: tracks that have dependencies on other tracks will be computed using the latest value of those tracks, reading the rack from top to bottom. This tends to be most evident with some types of Animation tracks (where most of the complex behaviors are implemented), but visualization tracks can implement similar behavior too.

Whether tracks depend on each other or not is determined in the nodes tree, so there are infinitely many ways in which tracks can affect each other. A more in-depth look at this appears in the [nodes editors](https://www.vizloom.com/userguide/creative-editor/nodes-editors) guide. An example follows from the Layered Visuals template currently included in Vizloom, which should clarify things enough.

### Example

In this example, I eliminated all tracks from the Layered Visuals template and only left in:

- **Song Structure**: an Animation track of type Song Structure
- **Kick**: a Visualization track that itself contains
  - a nested **Percussion**-type animation track in its Opacity 1 input

Picture: `assets/working-with-tracks-structure-and-kick.jpg`. Open it, or show it, when the user asks how a Song Structure track affects the percussions below it. (One structure affecting one percussion)

From the graph, we can see that, apparently, **Percussion animations depend on Song Structure animations** because they use it to modulate their own amplitude. **Nested animations will be affected too**, as is the case in this first example. In the following example, we add some Percussion animations that are NOT nested.

Any percussion track we insert AFTER the Song Structure will follow that Song Structure animation. Tracks inserted before will not, and **additional Song Structure tracks will override the first**:

Picture: `assets/working-with-tracks-multiple-structures.jpg`. Open it, or show it, when the user asks which Song Structure track a percussion follows when there are several. (Multiple structures affecting multiple percussions)

There is no limit to the interplay between tracks, allowing you to build very sophisticated workflows: **think of track types as "smart brushes" that know about each other, and can be programmed visually in the nodes editors**. The Kick visual is built to follow the Song Structure precisely. A "Track Structure" animation is usually built to depend on the Song Structure and expose controls to further refine it for individual tracks, for example to have a "Clap" visual appear a little later than the drop, instead of right after it as per the Song Structure:

Picture: `assets/working-with-tracks-track-structure.jpg`. Open it, or show it, when the user asks how a Track Structure track refines the Song Structure. (Multiple structures affecting multiple percussions. In a more sophisticated template, Percussion tracks depend on a Track Structure track (that can be used optionally), which in turn depends on Song Structure tracks. The keyframes picker in this screenshot is left active to highlight the values introduced by the Track Structure animation.)

Nested tracks (the ones created within an animation picker on a visual track) can be affected by other tracks that come further up in the rack, but they don't affect each other. Think of these cascading effects between tracks as hierarchical:

- **Song Structure**
- **Kick** (visualization)
  - **Percussion**: the Kick animation will play where the Song Structure is up (i.e. not during a breakdown). _Percussion animations are influenced by Song Structure and Track Structure animations. These behaviors are defined in the nodes editors._
- **Track Structure**: further refine the song's structure to point where the Clap specifically is going to play. _Track Structure type animations know about the Song Structure animations that precede them_.
- **Clap** (visualization)
  - **Percussion**: animation for the Clap's opacity, affected by the Tack Structure above
- **Track Structure**: this one will point where the Hi-hat specifically is going to play, completely overriding the Track Structure above. _Tracks of the same type always override each other in the order in which they appear_.
- **Hi-hat** (visualization)
  - **Percussion**: animation for the Hi-hat's opacity, affected by the second Track Structure above.

Picture: `assets/working-with-tracks-nested-track-structure.jpg`. Open it, or show it, when the user asks for an example of a rack where each visual has its own Track Structure. (A rack where Clap Structure and Hat Structure tracks gate where the Clap and Hat percussions play, while the Kick follows the Song Structure directly. A rack following this exact structure, with the Track Structure tracks named "Clap Structure" and "Hat Structure" (shown collapsed, in green). The Kick's Percussion follows the Song Structure directly. The Clap and Hat instead only play where their own structure is up: the red crosses mark rhythmic sections where their Track Structure suppresses them.)

## Differences and Similarities with Other Software

The Rack view is meant to collect the functionality you will most likely want to access when visualizing any given song into one quick-use view. For this reason, it draws parallels with typical video or image manipulation software, including in the way an animation can be easily assigned to a parameter.

Animations in Vizloom, however, aren't limited to the keyframing mechanisms usually seen in such programs (even though there are ways to build out that specific behavior in Vizloom too). They are rather more similar to _"signal processing"_ inspired workflows akin to software commonly used by artists to build _real-time_, interactive art installations.

At the same time, one more key difference worth stressing is that Vizloom animations are not aimed at _real-time_ computation, and can therefore rely on 2-pass algorithms (in other words: values at any point in the output animation can depend on **future** values of the input animations as well as past ones). This comes in very handy for things like, for example, fading out a scene in preparation for the _drop_ of an EDM song.
