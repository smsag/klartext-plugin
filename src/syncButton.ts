// Obsidian Sync's status button on a phone or a tablet (Hide the Sync button).
//
// On a desktop the button is a status bar item and styles.css hides it. On a
// phone or a tablet Sync draws one button object that Obsidian shows in two
// places: in the right sidebar's header and, where the iOS app draws its bars
// natively, in the native bar beside the sidebar. A stylesheet reaches only
// the first. The native bar leaves out a button whose hidden flag is set, and
// the same flag hides the header copy, so the plugin sets that flag.
//
// None of this is public API: `internalPlugins`, Sync's `statusButton` and the
// button's `setHidden` are read from Obsidian 1.16.2's app code. Every step is
// looked up and checked before it is used. If Obsidian renames one of them,
// the button simply stays, and the stylesheet still hides what it can.

/** The one method the plugin calls on Sync's button. */
export interface HideableButton {
  setHidden(hidden: boolean): unknown;
  /** Obsidian's buttons say whether they are hidden; read only to leave alone
   *  a button something else hid. */
  readonly hidden?: boolean;
}

/** The parts of the app this looks at: the core plugins. */
export interface SyncHost {
  internalPlugins?: { getEnabledPluginById?: (id: string) => unknown } | null;
}

/** Sync's mobile status button, while Sync is on and has drawn it, or null:
 *  Sync off, a desktop (where it draws a status bar item instead), or an
 *  Obsidian whose internals no longer look like this. */
export function syncStatusButton(app: SyncHost): HideableButton | null {
  const plugins = app.internalPlugins;
  if (!plugins || typeof plugins.getEnabledPluginById !== "function") return null;
  const sync: unknown = plugins.getEnabledPluginById("sync");
  if (typeof sync !== "object" || sync === null) return null;
  const button: unknown = (sync as { statusButton?: unknown }).statusButton;
  if (typeof button !== "object" || button === null) return null;
  if (typeof (button as { setHidden?: unknown }).setHidden !== "function") return null;
  return button as HideableButton;
}

/**
 * Keeps Sync's button hidden while the switch is on, and gives back only the
 * button it hid. Asked again whenever the layout changes: turning Sync off and
 * on draws a new button, which is then hidden too. Obsidian itself only ever
 * changes the button's icon, never its hidden flag, so nothing undoes this.
 */
export class SyncButton {
  /** The button this hid, to show again when the switch goes off. */
  private hidden: HideableButton | null = null;

  constructor(private readonly app: SyncHost) {}

  apply(wanted: boolean): void {
    if (!wanted) {
      this.restore();
      return;
    }
    const button = syncStatusButton(this.app);
    if (!button || button === this.hidden) return;
    // Hidden already, by a snippet or another plugin: not this switch's to
    // give back when it goes off.
    if (button.hidden === true) return;
    button.setHidden(true);
    this.hidden = button;
  }

  /** Show the button this hid again: the switch off, or the plugin unloaded. */
  restore(): void {
    const button = this.hidden;
    this.hidden = null;
    button?.setHidden(false);
  }
}
