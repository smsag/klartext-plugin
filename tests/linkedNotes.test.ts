import { describe, expect, it } from "vitest";
import { placements } from "../src/linkedNotes";

describe("placements — which linked-notes panel to open, and where", () => {
  it("opens both when neither is open: outgoing in the sidebar, backlinks below it", () => {
    expect(placements(new Set(), false)).toEqual([
      { view: "outgoing-link", place: "sidebar" },
      { view: "backlink", place: "below", anchor: "outgoing-link" },
    ]);
  });

  it("moves the backlinks below when both are tabs of one group, as Obsidian opens them at start", () => {
    expect(placements(new Set(["outgoing-link", "backlink"]), true)).toEqual([
      { view: "backlink", place: "below", anchor: "outgoing-link", move: true },
    ]);
  });

  it("opens nothing when both are open in groups of their own, wherever a person put them", () => {
    expect(placements(new Set(["outgoing-link", "backlink"]), false)).toEqual([]);
  });

  it("puts a missing outgoing panel above the backlinks that are open", () => {
    expect(placements(new Set(["backlink"]), false)).toEqual([{ view: "outgoing-link", place: "above", anchor: "backlink" }]);
  });

  it("puts missing backlinks below the outgoing panel that is open", () => {
    expect(placements(new Set(["outgoing-link"]), false)).toEqual([{ view: "backlink", place: "below", anchor: "outgoing-link" }]);
  });

  it("ignores views that are not linked-notes panels", () => {
    expect(placements(new Set(["outline", "tag"]), false)).toHaveLength(2);
  });
});
