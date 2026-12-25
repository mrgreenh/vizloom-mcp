---
name: nodes-layout
description: Arranges the nodes of a Vizloom nodes editor in a tidy layout, by measuring them and computing their positions with a layout algorithm. Use it when the user asks to tidy, clean up, arrange, align, untangle or lay out the nodes of a composition, or after you have built or changed a node graph with more than a few nodes.
---

# Tidy up the nodes

Works on the nodes editor on screen, or wherever the user says: the other editor, a nodes group, another composition (`open_song` first), only the selected nodes. It changes where nodes are, never their values or connections.

Compute the positions with a script. Don't place nodes by eye: their heights vary from 100 to over 600, and what makes a graph readable is how its edges run.

1. **Measure.** `measure_nodes` without arguments takes the graph on screen. With `editor` (and `groupId` for the inside of a group) it opens that one. If the rack is on screen and the user didn't say which editor, ask. Pass `toFile: true` when your scripts run on the user's computer and can read the file it returns. Otherwise leave it out and copy the result into your script.
2. **Compute a layered layout** (also called hierarchical, or Sugiyama), left to right, **that knows where the sockets are**. See below.
3. **Compare with the layout the user has**, in the same script: count the edges that cross (as straight lines from socket to socket), the nodes that overlap and the edges that pass over a node. Overlaps matter most, then crossings and edges over nodes together. Users arrange graphs with care, and on a big one an algorithm can do worse. If yours isn't better, say so and move nothing. If it is better in one way and worse in another, give the user the numbers and ask.
4. **Move.** One `move_nodes` call with every node, so that one undo takes it back. With many nodes, have the script write the list to a JSON file and pass its path as `nodesFile`.
5. **Check and show.** `measure_nodes` again: the positions are the new ones and nothing overlaps. Then say what changed in a line ("24 crossings, down from 61"), and that Cmd+Z (Ctrl+Z on Windows) brings the old layout back.

## The algorithm

**Use ELK** if you can install a package, in a temporary folder: `elkjs` on npm, its `layered` algorithm.

- On the graph: `elk.algorithm: layered`, `elk.direction: RIGHT`, `elk.spacing.nodeNode: 40`, `elk.layered.spacing.nodeNodeBetweenLayers: 120`. Run it twice, with `elk.layered.nodePlacement.strategy` at `NETWORK_SIMPLEX` (compact) and at `BRANDES_KOEPF` (taller, sometimes cleaner), and keep the better one.
- On each node: its measured `width` and `height`, `elk.portConstraints: FIXED_POS`, and a port for each socket with an edge. Inputs are at x 0 with `elk.port.side: WEST`, outputs at x `width` with `EAST`, both at the `y` that `measure_nodes` gives.
- Edges go from port to port, not from node to node.

**Don't use dagre**, the usual choice for this kind of editor. It takes a node for a single point, whatever socket an edge is plugged into. On Vizloom's graphs, where nodes are tall and have many sockets, it often crosses more edges than the user's own layout.

**Without ELK**, write the layered layout yourself. It takes about a hundred lines:

1. Columns: each node one column after the last node feeding it. Then shift nodes right, together with the ones attached to them, wherever that makes the edges shorter overall.
2. An edge that spans several columns gets an invisible node in each column it passes through, so that room is left for it.
3. Order in each column: sort by the average height of the sockets a node is connected to, sweeping left to right and back, then swap neighbors while that removes crossings. Keep the best order found.
4. Heights: move each node to where its edges run straightest, keeping the order and the gaps.

## Whatever the algorithm

- Parts of the graph with no edge between them are laid out one by one and stacked, in the order they have now from top to bottom: the user knows where to find each.
- Keep the top left corner of the whole where it was.
- For only some nodes, lay those out in the area they take now, and don't cover the others.
- `annotation` nodes are notes the user wrote next to something, with no edges. Keep each by the node it was closest to, in room of its own: before the layout, make that node's box taller by the note's height plus a gap, with its sockets lower by as much, then put the note in the space at the top. Count notes over nodes as overlaps.
- Round the positions.
- Don't open or lay out the groups inside the graph unless asked: a group node is one node here.
