# Visuals Library

**Contents:** [Adding Visuals](#adding-visuals) · [Using Visuals in a Composition](#using-visuals-in-a-composition) · [Browsing](#browsing-the-library) · [Selecting and Moving](#selecting-and-moving-items) · [Tags](#tags) · [Editing a Visual](#editing-a-visual)

---

The **Visuals Library** holds every visual and [template](templates.md) available to your compositions, organized into folders. Open it with the purple button at the top of the window, or with `Ctrl/Cmd + L`. Visuals in the library are references to files on your computer: removing a visual from the library does not delete the original file. Deleting the original file will prevent Vizloom from loading it.

Picture: `assets/visuals-library-visuals-library-folders.jpg`. Open it, or show it, when the user needs to find their way around the Visuals Library: its toolbar, tree view and folder tiles. (The Visuals Library in the folders view, with the toolbar on top, the tree view on the left and folder tiles in the grid)

## Adding Visuals

- **Drag and drop** videos (`.mp4`, `.mov`, `.webm`), GIFs, images or image-sequence folders onto the library to import them into the folder you have open. Drop them on a folder tile, or on a folder in the tree view, to import them into that folder instead.
- Use the **Add media** button in the toolbar to pick files from your computer.
- Template archives (`.vzlm`) are imported into the folder you have open. See [Sharing Templates](templates.md#sharing-templates-vzlm-archives).
- You can pick **tags** for the visuals you are about to import, right in the import dialog.
- If a file is **already in your library**, Vizloom asks whether to keep the existing visual or import the file again as a new one.

> **Note:** You can also drop a single file onto a visual picker in the Rack or in the nodes editors: Vizloom imports it and assigns it to that picker in one go.

### Replacing a Visual's File

To swap the file behind a visual, choose **Reload Cache** from its menu and pick the new one. It has to be of the same kind: a video for a video, a GIF for a GIF, images for an image sequence. The visual keeps its name, folder, tags and settings, and every composition and template that uses it shows the new file.

## Using Visuals in a Composition

When you open the library from a composition's [Rack](working-with-tracks.md), you can add visuals to the composition as new tracks:

1. Double-click a visual, or select one or more and click **Add to Composition** in the toolbar.
2. Pick a track type from the menu, which lists the ones that take a visual. **Create New Type…** makes a new one from a node or a nodes group.

Each visual gets its own track, named after it. If you select a template instead, the toolbar's button becomes **Apply Template**.

## Browsing the Library

The toolbar under the library's header has everything you need to find your way around:

- **Search** (`Ctrl/Cmd + F`) matches names and tag names, the **type** and **tag** filters narrow the grid, and **Sort** orders it by _Recently used_, _Time added_, _Name_ or _Kind_, in either direction.
- **Keyboard navigation:** from the search box, press `↓` or `Tab` to select the first tile, then move the selection around the grid with the arrow keys. `Enter` confirms the selection (to navigate in a folder, pick a layer, open a visual's preview, etc.).
- The **Folders / All items** switch toggles between browsing folder by folder and a flat view listing every visual and template inside the current folder and its sub-folders, each captioned with its folder path. Searching or filtering switches to the flat view automatically; you can switch back if you prefer. In the flat view, **Go to Folder** on an item's menu opens the folder it lives in.

Picture: `assets/visuals-library-visuals-library-flat-view.jpg`. Open it, or show it, when the user asks what the flat view shows, or how to tell visuals from templates in it. (The flat view of the Visuals Library filtered by a tag, listing visuals and templates with their folder paths. The flat view, filtered by a tag. Each tile shows the folder it lives in; templates show a mosaic of the visuals they use.)

Each tile is color-coded by type. A GIF's tile shows a still frame, and plays while the pointer is on it. Folder tiles show what's inside them: hover one and use its arrows to flip through its visuals, templates and sub-folders, and the one you stop on becomes the folder's thumbnail.

The button in the library's header hides or shows the tree view. The up-arrow next to the folder path opens the parent folder, as does `Cmd + ↑` on macOS or `Alt + ↑` on Windows.

> **Note:** Deleting visuals can affect compositions that use them, so Vizloom warns you when a deletion includes visuals. Templates are copied into compositions when applied, so deleting a template never affects existing compositions.

## Tags

Tags are a library-wide set of colored labels you can put on visuals, templates and folders, alongside the folder structure.

Picture: `assets/visuals-library-visuals-library-tag-menu.jpg`. Open it, or show it, when the user can't find how to tag a visual or a template. (A tile's tag menu, with New Tag, the tags on the item and the tags that can be added)

- Click the tags widget on a tile to open its tag menu: create a **New Tag**, add, remove, rename, recolor existing tags.
- Select several items and use the toolbar's **Tag** button to tag them all at once.
- Use the **tag filter** in the toolbar, or type a tag's name in the search, to find tagged items. Visual pickers in the Rack and nodes editors match tag names too.
- The templates that ship with Vizloom carry a fixed **Built-in** tag, which can't be edited or removed.

Picture: `assets/visuals-library-visuals-library-tag-filter.jpg`. Open it, or show it, when the user can't find the tag filter. (The tag filter in the Visuals Library toolbar, listing the library's tags)
