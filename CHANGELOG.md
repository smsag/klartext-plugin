# Changelog

All notable changes to the Klartext plugin. Releases also carry GitHub's
generated notes.

## [Unreleased]

### Fixed

- **Copying a code block no longer opens the keyboard** on a phone or tablet.
  In Live Preview the copy control sits inside the editable text, and
  Obsidian lets the press on it through to the editor, which took the focus
  and brought up the keyboard. The press is now cancelled and the copy still
  happens; a keyboard already open stays open. The same for the copy button
  of a code block inside a callout or an embed. No switch: it is always on.

## [0.10.0] — 2026-10-21

### Fixed

- **On macOS the top row hides again after the pointer leaves through it.**
  The plugin trusted the page's last sighting of the pointer in the band for
  as long as no new one came; over the header, a drag region where macOS
  sends no mouse events, a pointer leaving the window through the top edge
  left that sighting behind, and the row stayed. A sighting now counts for
  one fast poll; after that Electron is asked.
- **A table row with a lone backtick keeps its cells.** A backtick without
  a partner opened inline code to the end of the row, so its pipes stopped
  splitting it and the cell above reached down over the rest. It is now a
  literal backtick, as in Markdown.
- **A note saved with Windows line endings** has its frontmatter and code
  left out when its language is read, as any other note.
- **A settings file that no longer parses** leaves the defaults in place
  instead of stopping the plugin from starting.
- **A setting that cannot be saved** still applies for the session and says
  so in a notice; before, it neither applied nor said anything.
- **A failure in one table, one note's language or one base** costs that
  piece of work only; before, a throw could stop Reading view from drawing
  the note, or switch an editor extension off until a restart.

### Changed

- **The settings say what does not work, and why.** The pop-out window
  buttons' toggle is greyed out while the top row does not fade, and the top
  row's toggle names the reason when it cannot run on a device.
- **Less motion when asked for:** the top row appears and goes without its
  fade under the system's "Reduce motion".
- **Hyphenation keeps tags, keys and maths whole**, like code and links.
- **Less work while typing:** Live Preview reads a note's language again
  only when an edit touches the stretch it is read from; the table watcher
  does nothing while its switch is off; a scroll inside a base from anything
  but its scroller no longer forces a style recalculation; Reading view is
  redrawn once, not twice, when tables and hyphenation change together.
- **One voice in the console:** every line starts with `[klartext]`, and a
  failure is logged once per place, however its message varies.
- **Release and CI:** actions pinned to commits, no token kept on disk,
  dependencies installed without their scripts, a weekly audit (and one on
  every dependency change) for high-severity advisories, the publishing
  token kept away from the build, a release that needs its changelog section
  and refuses when it cannot tell whether its tag exists. Four advisories in
  the build tools fixed.

### Removed

- **Pasted lines staying in their quote, and the command that put
  slipped-out lines back** (0.9.0). The quote problem they worked around was
  fixed earlier, so the workaround goes: the setting *Keep pasted lines in
  their quote* is gone, and a stored value for it is ignored.
- **The command Copy diagnostics**, with the report and the counters behind
  it. A failure is still logged to the console, once.
- **The 0.4 settings migration** (0.4's one header switch for the phone, now
  two): the plugin has no outside users to carry over.

## [0.9.0] — 2026-10-21

### Added

- **Pasted lines stay in their quote** (Text → Keep pasted lines in their
  quote, on by default). A paste of several lines into a quote or callout
  gives every line its `>`, at the quote's depth, and a line break the paste
  starts with no longer pushes its first line out under `> [!quote]`. HTML is
  converted as Obsidian would; files, single lines, code blocks and quotes
  pasted into quotes are left to Obsidian.
- **Command: Put lines that slipped out of a quote back in.** Adds the
  missing `>` to the lines Markdown already counts as a quote's in the
  current note, in one undoable step; the note looks the same afterwards.
- Diagnostics count quoted pastes and repaired lines.

## [0.8.0] — 2026-10-21

### Added

- **Automatic hyphenation** (Text → Hyphenate long words, off by default).
  Long words such as *Gewinnerzielungsabsicht* break at a syllable at the end
  of a line, so lines stay full, most of all on a phone. The language is read
  from the note's own words (German, English, French, Spanish, Italian,
  Dutch), a paragraph in another language keeps its own, and a note too short
  to tell takes the app's language. Body text, lists, callouts and tables in
  Reading view and Live Preview; headings, code and links stay whole. The
  note is not changed.

## [0.7.0] — 2026-10-10

### Added

- **The theme's task markers** (Tasks → Draw the theme's task markers, off by
  default). Asks the Klartext theme to give each marker the Minimal theme made
  common — `[>]` forwarded, `[?]` question, `[!]` important and the rest — a
  box of its own. Off, they look like an open task. Either way they are open
  work: Schreibstube counts them as to do. The plugin only sets the class;
  the theme draws the boxes.

## [0.6.0] — 2026-10-08

### Added

- **A table cell can reach down** (Tables → Let a cell reach down over missing
  cells, off by default). A row with fewer cells than the header leaves its
  last columns to the cell above, which then spans the rows down to the next
  one that has the cell again, its text centred. Empty cells stay cells, the
  header never reaches down, and the note is not changed. In Reading view and
  Live Preview.

## [0.5.3] — 2026-10-02

### Fixed

- **A base's toolbar pulled back mid-base reaches the top edge.** The band
  above it (the safe area under the clock) belongs to the room the rows
  flow into, so a toolbar returned in the middle of a base floated under a
  see-through strip with the cards showing in it. The toolbar now carries
  that band as its ground, moving and fading with it: back, it closes the
  top of the screen; gone, it leaves the band to the rows again.

## [0.5.2] — 2026-10-02

### Changed

- **A base's toolbar follows your finger.** Scrolling down pushes it up by
  exactly the distance scrolled until it has gone, scrolling up pulls it back
  the same way, and where you stop with it half way it settles to the nearer
  end. 0.5 switched it with a short slide once you had scrolled 24px, which
  read as the toolbar being suddenly gone. The toolbar now floats over the
  base, so its moves shift no rows; a table's column names stick right under
  it and, once it has gone, at the top with the band above them as their
  ground. While the base's search is open the toolbar stays, also when the
  search is opened with the toolbar away. A finger resting mid-drag holds a
  half-way toolbar; it settles once the finger lifts, and becomes hidden only
  at the end of its slide. Pushed up, the toolbar slides under Obsidian's
  floating bar and never takes its taps.

## [0.5.1] — 2026-10-02

### Changed

- **A base flows up under the status bar while its toolbar is away**, and
  fades there, as a note does. With Obsidian's floating navigation or Auto
  full screen, the band Obsidian keeps above a base (the clock, and the bar
  while it is shown) stayed blank once the toolbar had slid away; the rows
  now run up into it under Obsidian's own fade, to the foot of the bar while
  it is there and to the foot of the safe area once it is hidden. The band
  comes back with the toolbar.

## [0.5.0] — 2026-10-02

### Added

- **A base's toolbar steps aside while you scroll on the phone** (Hide a base's
  toolbar while scrolling on the phone). The row with views, sort, filter,
  search and + slides away as the base is scrolled down, and the rows take its
  52px; it comes back as soon as you scroll up or reach the top. It waits
  until the base has scrolled past the toolbar and ignores a finger that
  wobbles, and it does not flicker at the foot of a base, where taking the
  room back moves the scroll position. A base embedded in a note is left
  alone. No slide with the system's reduced motion on.

### Changed

- **The phone header is two settings: the title, and the buttons.** *Hide the
  title on the phone* hides the folder and file name, in a note, a base, a
  canvas or a PDF; *Hide the header buttons on the phone* hides the sidebar,
  reading-view and ⋯ buttons in a note or a base. One alone leaves the bar and
  the page where they are. Both together hide the whole bar, as the old
  *Hide the note header on the phone* did, and now in a base too, which moves
  up into its place. The old setting carries over as both.

### Fixed

- **Without Obsidian's floating navigation, a phone note with its header
  hidden no longer starts under the clock.** The header's top padding is the
  safe area, and hiding the header took it along: the first line sat 8px from
  the top of the screen. The bar is now emptied instead of removed, so the
  page starts below the safe area, as it does with the header shown.
- **A note in a phone sidebar keeps the room under its header.** With the
  header hidden and floating navigation, the reduced top spacing reached
  every note, including one in a drawer, whose header is never hidden: its
  first lines started under the header.

### Diagnostics

- *Copy diagnostics* now says whether the device counts as a phone, and
  carries Obsidian's floating navigation and Auto full screen classes. It
  counts the times a base's toolbar slid away or came back, and the scroll
  events from inside a base that were not its own scroller, so a later
  Obsidian that scrolls a different element shows up as such.

## [0.4.3] — 2026-09-30

### Fixed

- **A window in front of a focused pop-out gets its row back.** The plugin
  takes the focused window to be the one in front, and lets it claim the
  pointer wherever its rectangle covers. macOS keeps a window in front without
  the focus, and a screen-filling pop-out (New doc) behind the main window then
  covered the main window's whole top band: hovering brought nothing back, and
  with the tab bar hidden nothing else closed the tab. The windows' own mouse
  events now decide: the window that saw the pointer more recently is the one
  it is over. Verified in the harness with a focused, screen-filling pop-out
  behind the main window.

## [0.4.2] — 2026-09-30

### Fixed

- **No stutter while a pop-out window is resized.** The window being resized
  already held its asks of Electron (0.4.0), but the other windows kept
  asking, the main window among them: every window shares one page thread
  and one main process, and the main process is the one busy with the resize,
  so each ask stalled the pop-out's frame too. Measured: 8 asks during a 1.4 s
  pop-out resize. While any window resizes, no window is asked about.

## [0.4.1] — 2026-09-29

### Added

- **Hide the note header on the phone.** A switch for the bar at the top of a
  note on a phone: the sidebar button, the path, the reading-view button and the
  ⋯ menu. The note moves up into its place, through Obsidian's own spacing and
  fade tokens, so it works with floating navigation and Auto full screen alike.
  Other views keep their header. Reading view is one command away ("Toggle
  reading view"), the sidebar one swipe. Shown in the settings tab on a phone
  only, so it is switched on there.

## [0.4.0] — 2026-09-28

### Fixed

- **No stutter while a window is resized.** The top row used to ask Electron
  where the pointer was during a resize, a synchronous round trip to a main
  process busy resizing the window, and measured its own height on every resize
  event, forcing a layout each time. It now asks nothing until the window has
  held still for 250ms and measures once afterwards. Measured on Linux over a
  resize burst: a third less script time, and no asks at all.
- **With "Show the top row only on hover" off, the plugin is idle.** Its loop
  ran twenty times a second regardless; it now runs only while the row fades,
  and the window buttons are given back the moment the setting goes off.
- **A failure no longer floods the console.** A poll that failed logged the same
  line twenty times a second; each distinct failure is logged once and counted.
- **A build without Electron in reach still loads the switches**, instead of
  stopping in `onload`; and the "top row stays as it is" notice appears only to
  someone who has the fading switched on.
- **Pop-out windows read their own computed style** for the row's height and the
  window-button position.

### Added

- **Klartext: Copy diagnostics**, a command that puts a JSON report of the
  plugin's state and counters on the clipboard for a bug report.
- **The settings tab shows only what can act here**: the macOS-only switches
  on a Mac, the desktop-only ones on a desktop.

### Changed

- Open menus are found as children of the body, not by searching the whole
  document twenty times a second.
- The tests are typechecked with the sources, and CI runs `npm run check` on
  every push and pull request.
