import { describe, expect, it } from "vitest";
import { SyncButton, syncStatusButton, type SyncHost } from "../src/syncButton";

/** A button like Sync's: setHidden returns early when nothing changes, as Obsidian's does. */
function fakeButton() {
  const calls: boolean[] = [];
  let hidden = false;
  return {
    calls,
    get hidden() {
      return hidden;
    },
    setHidden(h: boolean) {
      if (h === hidden) return this;
      hidden = h;
      calls.push(h);
      return this;
    },
  };
}

/** An app whose Sync plugin is on and holds `sync`. */
function host(sync: unknown): SyncHost & { sync: unknown } {
  const app = {
    sync,
    internalPlugins: { getEnabledPluginById: (id: string) => (id === "sync" ? app.sync : null) },
  };
  return app;
}

describe("finding Sync's button", () => {
  it("finds the button of an enabled Sync", () => {
    const button = fakeButton();
    expect(syncStatusButton(host({ statusButton: button }))).toBe(button);
  });

  it("finds nothing, and throws nothing, where Obsidian does not look like this", () => {
    expect(syncStatusButton({})).toBeNull();
    expect(syncStatusButton({ internalPlugins: null })).toBeNull();
    expect(syncStatusButton({ internalPlugins: {} })).toBeNull();
    expect(syncStatusButton(host(null))).toBeNull(); // Sync off
    expect(syncStatusButton(host({}))).toBeNull(); // a desktop: no button, a status bar item
    expect(syncStatusButton(host({ statusButton: null }))).toBeNull(); // the layout not ready yet
    expect(syncStatusButton(host({ statusButton: { hide: () => {} } }))).toBeNull(); // renamed
  });
});

describe("the Sync button switch", () => {
  it("hides the button while on, and shows it again when off", () => {
    const button = fakeButton();
    const sync = new SyncButton(host({ statusButton: button }));
    sync.apply(true);
    expect(button.hidden).toBe(true);
    sync.apply(false);
    expect(button.hidden).toBe(false);
  });

  it("asks the button once, however often the layout changes", () => {
    const button = fakeButton();
    const sync = new SyncButton(host({ statusButton: button }));
    sync.apply(true);
    sync.apply(true);
    sync.apply(true);
    expect(button.calls).toEqual([true]);
  });

  it("shows again only a button it hid itself", () => {
    const button = fakeButton();
    const sync = new SyncButton(host({ statusButton: button }));
    sync.apply(false);
    sync.restore();
    expect(button.calls).toEqual([]);
  });

  it("hides the new button Sync draws after being turned off and on", () => {
    const first = fakeButton();
    const app = host({ statusButton: first });
    const sync = new SyncButton(app);
    sync.apply(true);
    const second = fakeButton();
    app.sync = { statusButton: second };
    sync.apply(true);
    expect(second.hidden).toBe(true);
    sync.restore();
    expect(second.hidden).toBe(false);
  });

  it("leaves alone a button something else hid, and does not show it again", () => {
    const button = fakeButton();
    button.setHidden(true); // a snippet or another plugin
    const sync = new SyncButton(host({ statusButton: button }));
    sync.apply(true);
    sync.apply(false);
    expect(button.hidden).toBe(true);
    expect(button.calls).toEqual([true]);
  });

  it("does nothing without Sync, and hides the button once Sync has drawn it", () => {
    const app = host(null);
    const sync = new SyncButton(app);
    expect(() => sync.apply(true)).not.toThrow();
    const button = fakeButton();
    app.sync = { statusButton: button };
    sync.apply(true);
    expect(button.hidden).toBe(true);
  });
});
