// Linked notes on the right: Obsidian's own Outgoing links and Backlinks
// panels, stacked in the right sidebar, outgoing above, so a note's links
// read from "where it points" to "what points here".
//
// The plugin only places the panels: what they list is Obsidian's, and how
// they look is the theme's. Obsidian itself reopens both at start, as two
// tabs of one group, where only one shows at a time; the plugin then moves
// the backlinks into a group of their own below. Panels already in groups
// of their own are left where a person put them.

import type { Workspace, WorkspaceLeaf } from "obsidian";

/** The two panels, top to bottom. */
export const LINKED_NOTE_VIEWS = ["outgoing-link", "backlink"] as const;
export type LinkedNoteView = (typeof LINKED_NOTE_VIEWS)[number];

/** How one panel is opened: as a tab of the right sidebar, or split off the
 *  other panel's leaf, above or below it. `move`: the panel is open, but in
 *  the other's tab group, and is closed there first. */
export type Placement =
  | { view: LinkedNoteView; place: "sidebar" }
  | { view: LinkedNoteView; place: "above" | "below"; anchor: LinkedNoteView; move?: true };

/** The panels to open or move, given the ones open somewhere and whether
 *  the two share one tab group. */
export function placements(open: ReadonlySet<string>, sameGroup: boolean): Placement[] {
  const [top, bottom] = LINKED_NOTE_VIEWS;
  if (open.has(top) && open.has(bottom)) return sameGroup ? [{ view: bottom, place: "below", anchor: top, move: true }] : [];
  const out: Placement[] = [];
  if (!open.has(top)) out.push(open.has(bottom) ? { view: top, place: "above", anchor: bottom } : { view: top, place: "sidebar" });
  if (!open.has(bottom)) out.push({ view: bottom, place: "below", anchor: top });
  return out;
}

/** Open or move whichever panel needs it. `reveal` also brings both into
 *  view, which expands the right sidebar. */
export async function showLinkedNotes(ws: Workspace, reveal: boolean): Promise<void> {
  const leafOf = (view: LinkedNoteView): WorkspaceLeaf | undefined => ws.getLeavesOfType(view)[0];
  const [top, bottom] = LINKED_NOTE_VIEWS.map(leafOf);
  const open = new Set(LINKED_NOTE_VIEWS.filter((v) => leafOf(v) !== undefined));
  const sameGroup = top !== undefined && bottom !== undefined && top.parent === bottom.parent;
  for (const p of placements(open, sameGroup)) {
    if (p.place !== "sidebar" && p.move) leafOf(p.view)?.detach();
    const anchor = p.place === "sidebar" ? undefined : leafOf(p.anchor);
    // A leaf in a background tab is deferred after a restart, and Obsidian
    // then adds the new leaf as a tab beside it rather than splitting.
    if (anchor) await anchor.loadIfDeferred?.();
    // "horizontal" splits a leaf into one above the other.
    const leaf = anchor ? ws.createLeafBySplit(anchor, "horizontal", p.place === "above") : ws.getRightLeaf(false);
    if (leaf) await leaf.setViewState({ type: p.view, active: false });
  }
  if (!reveal) return;
  for (const view of LINKED_NOTE_VIEWS) {
    const leaf = leafOf(view);
    if (leaf) await ws.revealLeaf(leaf);
  }
}
