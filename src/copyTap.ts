// Copying a code block in the editor leaves the keyboard where it was.
//
// In Live Preview a block's copy control sits inside the editable content.
// Obsidian listens for its click and lets the press before it through, so the
// browser does what it does for any press in editable content: it focuses the
// editor, and a phone or tablet brings up its keyboard. Cancelling the press's
// default keeps the focus as it was; the click still follows, and Obsidian
// still copies. Obsidian does the same on its other controls in the editor.

/** The label on a code block's fence line, and the button on a block drawn
 *  inside a callout or an embed. In Reading view nothing is editable, so a
 *  press there has no focus to take. */
const COPY_CONTROLS = ".cm-content :is(.code-block-flair, .copy-code-button)";

/** Cancel what a press on a copy control would do besides the click. */
export function keepFocusOnCopy(e: Pick<MouseEvent, "target" | "preventDefault">): void {
  const target = e.target as Partial<Element> | null;
  if (target?.closest?.(COPY_CONTROLS)) e.preventDefault();
}
