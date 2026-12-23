import { describe, expect, it, vi } from "vitest";
import { keepFocusOnCopy } from "../src/copyTap";

function press(target: unknown) {
  const preventDefault = vi.fn();
  keepFocusOnCopy({ target: target as EventTarget | null, preventDefault });
  return preventDefault;
}

describe("keepFocusOnCopy", () => {
  it("cancels a press on a copy control in the editor", () => {
    expect(press({ closest: () => ({}) })).toHaveBeenCalledOnce();
  });

  it("leaves every other press alone, so a tap in the text still opens the keyboard", () => {
    expect(press({ closest: () => null })).not.toHaveBeenCalled();
  });

  it("asks for both controls, and only inside the editable content", () => {
    const closest = vi.fn(() => null);
    press({ closest });
    expect(closest).toHaveBeenCalledWith(".cm-content :is(.code-block-flair, .copy-code-button)");
  });

  it("survives a target that is no element", () => {
    expect(press(null)).not.toHaveBeenCalled();
    expect(press({})).not.toHaveBeenCalled();
  });
});
