# Adjustment Layers

**Contents:** [Visual Adjustment Layers](#visual-adjustment-layers) · [Animation Adjustment Layers](#animation-adjustment-layers) · [Adding One](#adding-an-adjustment-layer)

---

An **adjustment layer** is a track that, instead of bringing content of its own, takes what the tracks next to it made and processes it, like adjustment layers in image editors. There are two kinds: visual ones rework the visuals below them, animation ones rework the animation above them.

Picture: `assets/adjustment-layers-adjustment-layers-rack.jpg`. Open it, or show it, when the user asks what adjustment layers look like in the Rack. (A rack with a Song Structure track followed by three adjustment layers: Visual Adjustments 2, a visual one with a Visuals Below control and its color controls; Kaleidoscope Opacity, an animation one with an Animation Above control; and Kaleidoscope, a visual one whose Mix is driven by Kaleidoscope Opacity. Three adjustment layers under a Song Structure track. "Visual Adjustments 2" and "Kaleidoscope" are visual ones, reworking the visuals below them. "Kaleidoscope Opacity" is an animation one: it reworks the Song Structure animation above it, and the Kaleidoscope's _Mix_ follows the result.)

## Visual Adjustment Layers

A visual adjustment layer is a visualization track that takes everything below it in the rack and processes it. Use one to apply an effect (color adjustments, a blur, a kaleidoscope…) to several tracks at once.

- You can create a new type of visual adjustment by adding a **Visuals Below** input to a track input node.
- Adjustment layer tracks are labeled with a double semi-circle icon in their header, next to their track type's name.
- Inside a [rack group](rack-groups.md), an adjustment layer only affects the group's tracks below it. This is the easiest way to limit an effect to a few tracks.
- Hiding an adjustment layer simply bypasses it.

## Animation Adjustment Layers

An animation adjustment layer is an animation track that takes the latest animation track above it and reworks it: invert it, scale it, delay it… The result is an animation like any other, which visualization tracks can then pick in their animation pickers.

- You can create a new type of animation adjustment by adding an **Animation Above** input to a track input node.
- [Rack group](rack-groups.md) nesting and boundaries are respected.

## Adding an Adjustment Layer

Click the **adjustment layer** button in the Rack's toolbar, next to the **+**, or press `Ctrl/Cmd + Shift + A`. The menu lists the adjustment layer track types of the composition, visual and animation ones, and its **Create New Type…** entry turns a node (or nodes group) into a new one: any node that takes a visual and outputs one, or that takes an animation and outputs one.

Adjustment layer track types can be customized further in the nodes editors: see [Building Custom Effects](building-custom-effects.md#adjustment-layers).
