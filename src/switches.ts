// The furniture switches: which setting sets which body class, and what the
// settings tab says about it.
//
// styles.css keys every furniture rule on one of these classes, and
// tests/styles.test.ts holds the two together in both directions: a setting
// with no rule does nothing, and a rule with no setting is a permanent change
// wearing a switch's name.

import type { KlartextSettings } from "./settings";

/** The settings with a toggle of their own in the settings tab, outside the
 *  furniture switches. Every other setting is a switch: a body class. */
export const OWN_SETTINGS = ["topRowOnHover", "hideWindowButtons", "mergeTableCells", "themeTaskMarkers", "hyphenate"] as const;

export type SwitchKey = Exclude<keyof KlartextSettings, (typeof OWN_SETTINGS)[number]>;

export interface Switch {
  key: SwitchKey;
  cls: string;
  name: string;
  desc: string;
  /** Where the switch can do anything. The settings tab leaves it out
   *  elsewhere: a toggle that cannot act only raises the question why. */
  only?: PlatformScope;
}

/** "macos": a Mac desktop. "desktop": any desktop. "phone": a phone, not a tablet.
 *  Not named Platform: main.ts uses Obsidian's Platform beside it. */
export type PlatformScope = "macos" | "desktop" | "phone";

export interface PlatformFlags {
  desktop: boolean;
  macOS: boolean;
  phone: boolean;
}

/** Whether a switch meant for `only` can act on this platform. */
export function availableOn(only: PlatformScope | undefined, p: PlatformFlags): boolean {
  if (only === "macos") return p.desktop && p.macOS;
  if (only === "desktop") return p.desktop;
  if (only === "phone") return p.phone;
  return true;
}

/** The window's top row: what is there, and where the window buttons sit. */
export const TOP_ROW_SWITCHES: readonly Switch[] = [
  {
    key: "hideTabBar",
    cls: "klartext-hide-tab-bar",
    name: "Hide the tab bar",
    desc:
      "Hides the tab strip at the top of the window. The note header takes its place: on macOS it is inset clear of " +
      "the window buttons, and it becomes the handle for dragging the window. The strip carries the + new tab button " +
      "and the right sidebar button, which go with it; open a tab with the hotkey or the quick switcher, and the right " +
      "sidebar with its hotkey or the command palette. Sidebar tab strips are left alone. With Obsidian's own " +
      "Appearance → “Show tab title bar” off there is no header to take the strip's place, so the strip stays.",
  },
  {
    key: "alignWindowButtons",
    cls: "klartext-align-window-buttons",
    name: "Align the window buttons with the row",
    only: "macos",
    desc:
      "macOS only, with the window frame set to hidden. Moves the red, yellow and green buttons onto the axis of " +
      "the icons beside them, through Obsidian's own placement. Nothing else on the page moves.",
  },
];

export const HIDE_SWITCHES: readonly Switch[] = [
  { key: "hideStatusBar", cls: "klartext-hide-status-bar", name: "Hide the status bar", desc: "Hides the bar along the bottom: word count, character count, backlink count." },
  {
    key: "hideSyncButton",
    cls: "klartext-hide-sync-button",
    name: "Hide the Sync button",
    desc:
      "Hides Obsidian Sync's status button (circling arrows, a check mark once synced, or a pause sign): the " +
      "item in the status bar on a desktop, and the round button beside the right sidebar on a phone or a tablet. Sync keeps running, and Settings → Sync still " +
      "reaches it. Without Sync set up the button only shows that it is off, and turning off the Sync " +
      "core plugin removes it as well.",
  },
  {
    key: "hideVaultName",
    only: "desktop",
    cls: "klartext-hide-vault-name",
    name: "Hide the vault name",
    desc:
      "Desktop only. Hides the vault profile at the foot of the sidebar. WARNING: this also hides the settings gear, " +
      "the help button and the vault switcher that sit beside it. Reach settings by hotkey or the command palette.",
  },
  { key: "hideScrollbars", cls: "klartext-hide-scrollbars", name: "Hide scroll bars", desc: "Hides every scroll bar. Scrolling itself is unaffected." },
  {
    key: "hideSidebarToggles",
    cls: "klartext-hide-sidebar-toggles",
    name: "Hide the sidebar buttons",
    desc: "Hides both sidebar buttons. The sidebars still open by hotkey, by the command palette, and by dragging their edge.",
  },
  {
    key: "hideLeftSidebarTabs",
    only: "desktop",
    cls: "klartext-hide-left-sidebar-tabs",
    name: "Hide the left sidebar's tab icons",
    desc:
      "Desktop only. Hides the icons along the top of the left sidebar, one per pane (Files, Search, Bookmarks and " +
      "the rest). The strip itself stays, so nothing below it moves, the window buttons keep their room on macOS " +
      "and the window still drags from there. Switch panes with their commands, such as “Files: Show file " +
      "explorer”, from a hotkey or the command palette. A pane stacked lower in the sidebar keeps its icons.",
  },
  {
    key: "hideRightSidebarTabs",
    only: "desktop",
    cls: "klartext-hide-right-sidebar-tabs",
    name: "Hide the right sidebar's tab icons",
    desc:
      "Desktop only. The same for the right sidebar: its icons go, its strip and the sidebar button stay. Switch " +
      "panes with their commands, such as “Backlinks: Show backlinks”.",
  },
  {
    key: "hideTooltips",
    cls: "klartext-hide-tooltips",
    name: "Hide tooltips",
    desc:
      "Hides every hover tooltip. Error messages, such as a rename to a name already taken, still show, and the labels " +
      "behind the tooltips stay readable to a screen reader.",
  },
  {
    key: "hideExplorerButtons",
    cls: "klartext-hide-explorer-buttons",
    name: "Hide the file explorer's buttons",
    desc: "Hides the row of buttons at the top of the file explorer: new note, new folder, sort, collapse.",
  },
  {
    key: "hideReadingProperties",
    cls: "klartext-hide-reading-properties",
    name: "Hide properties in Reading view",
    desc: "Hides the properties block above a note in Reading view. Live Preview and the properties pane are untouched.",
  },
  {
    key: "hideSearchSuggestions",
    cls: "klartext-hide-search-suggestions",
    name: "Hide search suggestions",
    desc: "Hides the “Search options” panel that drops out of a search field listing path:, file:, tag: and the rest. The operators keep working when typed.",
  },
  {
    key: "hideSearchCounts",
    cls: "klartext-hide-search-counts",
    name: "Hide search match counts",
    desc:
      "Hides the little number beside each file in the search pane saying how many matches it holds. The “N results” " +
      "line above them stays, and so do the counts in the backlinks and tag panes.",
  },
  {
    key: "hidePromptInstructions",
    cls: "klartext-hide-prompt-instructions",
    name: "Hide prompt instructions",
    desc: "Hides the keyboard hints along the foot of the quick switcher, the command palette and every other prompt. The shortcuts themselves are unchanged.",
  },
  {
    key: "hidePhoneTitle",
    cls: "klartext-hide-phone-title",
    name: "Hide the title on the phone",
    only: "phone",
    desc:
      "Phone only. Hides the folder and file name at the top of a note, a base, a canvas or a PDF. The buttons " +
      "beside it stay where they are, and so does the page. With the buttons hidden as well, the whole bar goes and " +
      "a note or a base moves up into its place. Set this on the phone itself: the tab shows it only there.",
  },
  {
    key: "hidePhoneButtons",
    cls: "klartext-hide-phone-buttons",
    name: "Hide the header buttons on the phone",
    only: "phone",
    desc:
      "Phone only. Hides the buttons at the top of a note or a base: the sidebar button, the reading-view button " +
      "and the ⋯ menu. The sidebar still opens with a swipe from the edge; switch between reading and editing with " +
      "the command “Toggle reading view”, which the mobile toolbar can carry, and reach the menu from the command " +
      "palette. A canvas, a PDF or a plugin's view keeps its buttons, which may be the only way to its actions.",
  },
  {
    key: "hideBaseToolbarOnScroll",
    cls: "klartext-hide-base-toolbar",
    name: "Hide a base's toolbar while scrolling on the phone",
    only: "phone",
    desc:
      "Phone only. The row above a base with its views, sort, filter, search and + moves up out of the way as you " +
      "scroll down, following your finger, and comes back the same way when you scroll up. The rows flow up under " +
      "it. While the base's search is open it stays. A base embedded in a note is left alone.",
  },
];

export const ALL_SWITCHES: readonly Switch[] = [...TOP_ROW_SWITCHES, ...HIDE_SWITCHES];

/** The body classes the current settings ask for. */
export function switchClasses(settings: KlartextSettings): string[] {
  return ALL_SWITCHES.filter((s) => settings[s.key]).map((s) => s.cls);
}

/**
 * The class the Klartext theme keys its extra task boxes on. It is not a
 * furniture switch: the plugin draws nothing for it, because how a box looks
 * is the theme's, and styles.css holding no rule for it is the point. The
 * plugin only says whether the boxes are wanted, so the choice sits beside the
 * other switches and syncs with them.
 */
export const TASK_MARKERS_CLASS = "klartext-task-markers";

/**
 * The markers the theme draws while the class is on, as the Minimal theme and
 * its relatives use them. `[ ]`, `[/]`, `[-]` and `[x]` are not among them:
 * the theme draws those either way. Whatever a marker looks like, a task
 * carrying one is open work to anything that counts tasks.
 */
export const TASK_MARKERS: readonly { marker: string; meaning: string }[] = [
  { marker: ">", meaning: "forwarded" },
  { marker: "<", meaning: "scheduled" },
  { marker: "?", meaning: "question" },
  { marker: "!", meaning: "important" },
  { marker: "*", meaning: "star" },
  { marker: '"', meaning: "quote" },
  { marker: "l", meaning: "location" },
  { marker: "b", meaning: "bookmark" },
  { marker: "i", meaning: "information" },
  { marker: "S", meaning: "savings" },
  { marker: "I", meaning: "idea" },
  { marker: "p", meaning: "pro" },
  { marker: "c", meaning: "con" },
  { marker: "f", meaning: "fire" },
  { marker: "k", meaning: "key" },
  { marker: "w", meaning: "win" },
  { marker: "u", meaning: "up" },
  { marker: "d", meaning: "down" },
];
