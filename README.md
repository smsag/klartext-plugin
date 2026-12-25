# Klartext

An Obsidian plugin for Obsidian's furniture. The window's top row (tab strip,
note header with back and forward, and on macOS a pop-out's red, yellow and
green window buttons) shows only while the pointer is at the top of the window,
and a set of switches hides the rest of what a quiet window can do without.

It is the companion to the [Klartext theme](https://github.com/smsag/Klartext),
and works under any theme. **The split:** the theme decides how Klartext
*looks* (type, spacing, colour, marks, diagrams); this plugin decides which
parts of Obsidian are *there*, and when. No setting lives in both.

One switch reaches into the note: **a table cell can reach down** over the
rows below it. That is how a table looks, so by the split it would be the
theme's, but a stylesheet cannot do it (see below), and it works under any
theme.

One switch is only a request to the theme: **the theme's task markers**
(Tasks, off by default). The plugin draws nothing for it; it sets a class the
Klartext theme draws its extra task boxes under (see below).

One switch helps the text itself: **automatic hyphenation** (Text, off by
default). Long words break at a syllable at the end of a line, in the
language the note is written in (see below). Like the table cells it is how
the note looks, yet it lives here: a browser hyphenates only text that says
its language, and only the plugin can read that from the note. Its rules sit
in the plugin's own stylesheet, so it works under any theme.

## The switches

| Setting | Default | Does |
|---|---|---|
| Show the top row only on hover | **on** | tab strip and note header fade out, and return when the pointer reaches the top |
| Hide a pop-out's window buttons with its row | **on** | macOS, frame hidden: a pop-out's buttons come and go with its row. The main window always keeps its buttons |
| Hide the tab bar | off | the window's tab strip; the note header takes its place, inset clear of the window buttons and draggable. Kept while Obsidian's *Show tab title bar* is off, since there is no header then |
| Align the window buttons with the row | off | macOS, frame hidden: moves the buttons onto the icons' axis |
| Hide the status bar | off | word count, character count, backlink count |
| Hide the Sync button | off | Obsidian Sync's status button: in the status bar on a desktop, beside the right sidebar on a phone or a tablet. Sync keeps running (see below) |
| Hide the vault name | off | the vault profile, **with the settings gear, help button and vault switcher** (desktop only) |
| Hide scroll bars | off | every scroll bar; scrolling is unaffected |
| Hide the sidebar buttons | off | both sidebar toggles |
| Hide the left sidebar's tab icons | off | the pane icons along the top of the left sidebar; the strip stays as plain room, without its band or rule, so nothing moves and the window buttons keep their place (desktop only) |
| Hide the right sidebar's tab icons | off | the same for the right sidebar (desktop only) |
| Hide tooltips | off | hover tooltips; error messages still show |
| Hide the file explorer's buttons | off | new note, new folder, sort, collapse |
| Hide properties in Reading view | off | the properties block, Reading view only |
| Hide search suggestions | off | the "Search options" panel of a search field |
| Hide search match counts | off | the per-file counts in the search pane |
| Hide prompt instructions | off | the keyboard hints at the foot of every prompt |
| Hide the title on the phone | off | the folder and file name at the top of a note, a base, a canvas or a PDF on a phone; the buttons and the page stay where they are (phone only) |
| Hide the header buttons on the phone | off | the sidebar, reading-view and ⋯ buttons at the top of a note or a base on a phone. With the title hidden too, the whole bar goes and the page moves up into its place (phone only) |
| Hide a base's toolbar while scrolling on the phone | off | the row with views, sort, filter, search and + above a base moves out of the way as you scroll down, following your finger, and comes back the same way when you scroll up (phone only) |

Several reach further than their names, and their descriptions say what goes
with them and how to get it back.

### Aligning the window buttons

Obsidian places the macOS window buttons itself, from two of its own CSS
variables (`--traffic-lights-offset-x` and `-y`, 40px by default; it uses 32px
for a pop-out modal). The switch sets the vertical one to 32px and applies it
at once, with a copy of Obsidian's own formula (`src/windowButtons.ts`).
Obsidian's next placement reads the same variable and lands on the same point,
so the two never fight. Nothing on the page moves.

The 32 is calibrated on one Mac, where the buttons' centre measured 11.5px
below the position Obsidian gives them (23.5 against a row at 19.5). A
different macOS version may draw them differently. **Not verified on a Mac.**

### The Sync button

Obsidian's Sync core plugin is on in a new vault, so its button shows even
where Sync was never set up. If you don't use Sync, turning the core plugin
off (Settings → Core plugins → Sync) removes the button on every device with
no switch at all. This switch is for a vault that syncs but doesn't want the
button in view. Sync keeps running either way, and Settings → Sync still
reaches it.

On a desktop the button is a status bar item and `styles.css` hides it. On a
phone or a tablet Sync adds one button that Obsidian shows in two places: the
right sidebar's header, and, where the iOS app draws its bars natively, the
native bar beside the sidebar. No stylesheet reaches the native bar, so the
plugin sets the button's own hidden flag, which the native bar honours and
which also hides the header copy (`src/syncButton.ts`). That flag is not
public API (`internalPlugins`, Sync's `statusButton`, `setHidden`, read from
Obsidian 1.16.2's app code). Every step is checked before it is used, and if
Obsidian renames one, the button simply stays. Turning Sync off and on draws
a new button, which is hidden at the next layout change, such as opening a
note. **Not verified on a phone or a tablet.**

## The top row on hover

- **The band is the window's top edge, across its full width.** It is as tall as
  the row it reveals, measured from the layout: about 80px with a tab strip,
  40px when a theme hides the strip. The window-button corner counts.
- **The row stays about 0.4s after the pointer leaves**, so a pointer that
  overshoots on its way down does not make it flicker.
- **It stays while something it opened is open.** A menu from the note header
  keeps it shown, and so does dragging a tab. A menu opened in the note does not
  reveal it.
- **Keyboard focus inside the row reveals it** just as the pointer does.
- **A pop-out's window buttons follow its row** (macOS, with the window frame
  set to hidden). There is a setting to leave them alone. **The main window
  always keeps its buttons**: it is the window Obsidian is closed, minimised and
  fullscreened by, so only the rest of its row fades. In fullscreen, and with a
  title bar, they are never touched: in fullscreen macOS draws them in its own
  menu bar, and in a title bar no pointer in the band could bring them back.
- **Disabling the plugin puts everything back**, the window buttons included.

Only the main area's top row is affected: the root tab strip and the headers of
its top panes. A pane stacked below another keeps its own strip and header, and
the sidebars are left alone.

**Every window has its own row.** A pop-out window hides its tab strip, note
header and window buttons, and brings them back when the pointer reaches its
own top, independently of the main window, whose buttons stay. Where a pop-out overlaps the main
window's top edge, the pointer belongs to the window in front, the focused one,
so hovering a pop-out's row does not bring up the main window's row behind it.

## How it knows where the pointer is

With the window frame hidden, the empty part of the top strip is the window's
drag handle, and macOS does not deliver mouse movement over a drag handle to the
page. A page listening for the pointer alone would never see it arrive at the
top, and never see it leave again. So the plugin asks Electron where the cursor
is, which works over a drag handle as well.

Each ask is two synchronous calls to Electron's main process, measured at
2.5ms. The plugin therefore asks only where the page cannot see for itself:

| where the pointer is | asks per second | |
|---|---|---|
| resting deep in the note | 1 | measured |
| just below the row | about 10 | measured |
| in the row, where the page can see it | 0 | measured |
| in the row, over a drag handle (macOS) | about 10, while shown | by design; Linux has no blind drag handle to measure |
| outside the window | about 3 | by design |

The cursor is asked for once per look, however many windows are open; each
extra pop-out adds one read of its own window's position to each ask. Measured
with one pop-out and the pointer resting: 3.2 cursor reads and 6.4 position
reads a second, against 3.2 and 3.2 with the main window alone.

The one ask a second deep in the note is a heartbeat. It exists for a pointer
that reaches the top without producing any mouse event, for example when the
window moves under a pointer that is standing still. Measured, such a pointer is
found within 0.7s; without the heartbeat it was never found.

**Nothing is asked while a window is being resized.** A resize keeps Electron's
main process busy, and each ask waits for it, so asking then made the text
stutter under a resize that should only reflow it. The plugin skips every ask
until the window has held still for 250ms, and measures the row's height once,
after the resize, instead of on every resize event. Measured on Linux over a
resize burst: 0 asks and 0 measurements during it, one measurement after it,
and a third less script time than before.

**With the fading off there is no loop at all.** The plugin looks at nothing
until the setting is switched on again.

## Tables: a cell reaching down

With *Let a cell reach down over missing cells* on (Tables, off by default), a
table row with fewer cells than the header leaves its missing last columns to
the cell above it. That cell reaches down over the row, to the next row that
has a cell in that column again, and its text is centred both ways:

```markdown
| Spalte 1 | Spalte 2 | Spalte 3 |
| --- | --- | --- |
| content | Content | content |
| content | content |
| Content | Content |
```

Here the last `content` fills column 3 for all three rows.

- **Only missing cells.** `|  |` is a cell with nothing in it and stays one.
- **The header never reaches down.** A cell missing from the first row stays
  empty, and so does its column below until a row has the cell.
- **Reading view and Live Preview.** The note is not changed: the same table
  shows empty cells with the switch off, and in any other Markdown reader.
- **Why not the theme:** CSS has no rowspan, and in Obsidian's rendered table a
  missing cell is an empty cell like one written empty. Only the source tells
  them apart, so the plugin reads it: in Reading view from the section it is
  given, in Live Preview from the editor beside the table widget.
- **Hidden, not removed.** A covered cell is taken out of the layout, not out
  of the table: Live Preview's table widget keeps its own count of cells for
  editing and moving between them.

## Tasks: the theme's markers

Obsidian ticks a box for any character between the brackets; what `[/]` or
`[?]` means is a theme's convention. The four everyone uses, `[ ]` open,
`[/]` in progress, `[-]` cancelled and `[x]` done, are not part of this switch.
With *Draw the theme's task markers* on (Tasks, off by default) it also draws
the set the Minimal theme made common, each with a box of its own:

| Marker | Meaning | Marker | Meaning | Marker | Meaning |
| --- | --- | --- | --- | --- | --- |
| `[>]` | forwarded | `[*]` | star | `[I]` | idea |
| `[<]` | scheduled | `["]` | quote | `[p]` | pro |
| `[?]` | question | `[l]` | location | `[c]` | con |
| `[!]` | important | `[b]` | bookmark | `[f]` | fire |
| `[i]` | information | `[S]` | savings | `[k]` | key |
| `[w]` | win | `[u]` | up | `[d]` | down |

- **Off, they are open tasks.** Without the switch a task marked `[>]` looks
  like `[ ]`, which is what it is to anything that counts.
- **Either way, open work.** The switch changes how a box looks, never what it
  means: Schreibstube counts every one of these as a task still to do.
- **The plugin holds the choice, the theme the look.** The switch sets
  `klartext-task-markers` on the window's body and the theme keys its boxes
  on it; the plugin's own stylesheet has no rule for it. Under another theme
  nothing changes.

## Text: automatic hyphenation

With *Hyphenate long words* on (Text, off by default), a long word such as
*Gewinnerzielungsabsicht* breaks at a syllable at the end of a line instead
of leaving the line short. Under a monospace font, and on a phone, that is
the difference between a ragged column and an even one.

- **The language comes from the note's words.** A browser hyphenates only
  text whose language it is told (`lang`), with that language's dictionary,
  and neither Obsidian nor a note says one. The plugin counts the short
  function words every sentence is made of (*der, und, ist* against *the,
  and, is*) and puts the language they point to on the note. German,
  English, French, Spanish, Italian and Dutch are told apart. Code, URLs,
  link targets and the frontmatter are not counted.
- **A paragraph in another language keeps its own.** An English quote in a
  German note is hyphenated as English: a paragraph, list item or table cell
  (in Live Preview: a line) whose words clearly point elsewhere gets its own
  `lang`. One too short to tell keeps the note's.
- **No guess.** A note too short or too mixed to tell takes Obsidian's app
  language. A wrong dictionary breaks words in the wrong places, so a close
  call between two languages is no answer.
- **Prose only.** Body text, lists, callouts and tables, in Reading view and
  Live Preview. Headings, the inline title, code, links and properties stay
  whole; Source mode shows the Markdown as typed. The note is not changed.
- **The browser does the breaking.** `hyphens: auto` with the system's
  dictionaries: Chromium on macOS, the WebKit of iOS and iPadOS. Where a
  platform has no dictionary for the language, words simply stay whole.

## Not here, on purpose

**The heading level marks** (`#₁`…`#₆` in Live Preview's margin) stay in the
theme, which can switch them off (Style Settings → Hide Heading Level Marks).
They are part of the theme's layout rather than a feature of their own: they
hang in the margin column that gives lists, quotes and callouts their shared
edge, and hide the typed hashes with a monospace-only trick. Under another
theme a plugin would have to bring that column along and move that theme's
text edge. What would make a plugin worth it is behaviour, not looks: a mark
that folds or changes the level when clicked, or that shows in Reading view.
That would be built as editor decorations, which work under any theme.

## Failures

Every line the plugin writes to the developer console starts with
`[klartext]`, so a bug report can be filtered to it. A failure is logged the
first time it happens in a place (the poll, a table, a note's language) and
any later failure there stays quiet, whatever its message: the top row polls
twenty times a second, and a table is drawn again on every keystroke.

Each piece of work that Obsidian or the browser hands the plugin (drawing a
table, reading a note's language, following a base's scroll, the poll) is
caught on its own, so a failure costs that piece and never the note's
rendering or the rest of the plugin. Two failures are said where they are
missed as well: a top row that cannot run says why under its own switch in
the settings, and a setting that could not be saved says so in a notice
(it still applies until Obsidian restarts). A `data.json` that no longer
parses leaves the defaults in place and is logged; the plugin still starts.

## Verified, and not

Verified in Obsidian 1.13.7 on Linux with the Klartext theme 2.0.0, by moving
the real X pointer and reading what paints:

- **Every switch through its own setting.** Each hides its element and brings it
  back when it is switched off again. The settings tab shows two groups and 17
  toggles (18 since *Hide the Sync button*, which came later and is not in this run).
- **The sidebar tab icons:** with either switch on its sidebar's icons go (10
  and 12 of them in the test vault) while the strip keeps its 40px, its drag
  region and the sidebar button, and loses its band and the rule under it, and the pane below stays at the same height;
  the other sidebar keeps its icons, and the panes are still reached by their
  commands (Search, Bookmarks).
- **The scopes that were got wrong once:**
  - scroll bars go from 15px to 0 in Obsidian's macOS mode and from 12px to 0 in
    its styled mode, and the wheel still scrolls;
  - hover tooltips hide while the rename error still paints;
  - match counts go from 3 to 0 in the search pane, while the backlinks pane
    (2) and the tag pane (4) keep theirs;
  - the search options panel and the prompt hints hide, in the quick switcher and
    the command palette alike.
- **The tab bar and the button alignment across the four frame styles.** Only
  with the frame hidden does the header get the inset (44px) and the drag
  handle, the variable 32px and the buttons (14, 8). With Obsidian's frame the
  buttons stay at Obsidian's default (14, 12); with the native frame nothing is
  touched. Disabling the plugin while aligned puts them back at (14, 12).
- **Pop-out windows:** a pop-out opened before or after the plugin starts has
  its own row, which hides with the pointer in its note and returns at its top
  edge while the main window's row stays as it is, and the reverse; hovering a
  pop-out's top edge where it overlaps the main window's band leaves the main
  row hidden. Its window buttons follow its own row (recorded against a
  stand-in), while the main window's stay visible with its row faded or shown,
  and nothing asks to hide them. A switch reaches its body, disabling the plugin
  gives its buttons back, and a closed pop-out is forgotten.
- **The top row:** every state in "The top row on hover", the poll rates in the
  table above, and a pointer that reached the top without any mouse event found
  in 0.73s. With the fading switched off the row stays, the poll loop stops,
  and the plugin makes no calls at all; switched on again, the loop resumes.
- **A resize:** no ask of Electron and no forced layout while it lasts, one
  measurement of the row once it ends.

**Not verified: anything that happens on macOS itself.** Linux has no window
buttons, so every call to them was recorded against a stand-in; Linux also
delivers mouse events over drag handles, so the blind case was simulated.
Worth checking on a Mac:

1. The buttons sit on the icons' axis with *Align the window buttons* on. The
   32px is calibrated on one Mac.
2. A pop-out's disappear and return with its row; the main window's stay.
3. The row appears when the pointer arrives over the empty strip, not only over
   a tab or button.
4. The window drags from the note header with *Hide the tab bar* on.

## Install

Copy `main.js`, `manifest.json` and `styles.css` into
`<vault>/.obsidian/plugins/klartext/`, then enable **Klartext** under
Settings → Community plugins. The settings tab shows only what can act on the
device it is open on: the macOS switches on a Mac, the desktop ones on a
desktop. The switches work on mobile too; the top row on
hover and the window buttons are desktop only, since they need Electron.

## Development

```sh
npm install
npm run check   # unit tests, then typecheck (sources and tests) and build
npm run dev     # rebuild on change
```

CI runs the same check on every push and pull request. Actions are pinned to
a commit and dependencies install with `--ignore-scripts`, in CI and in the
release. The **Audit** workflow fails on a known high-severity advisory in the
build tools, weekly and on any change to the dependencies, but not on every
change: an advisory published for a build tool says nothing about a docs fix.

### Releasing

Obsidian installs a plugin from its GitHub release, not from the repository.
A release is cut by the **Release** workflow (Actions → Release → Run
workflow, on `main`, with the version) after `manifest.json` and
`package.json` (and `package-lock.json`) carry that version on `main`, and
`CHANGELOG.md` has a section for it. It refuses, before anything is
published, if the version is not `x.y.z`, differs from any of those files,
has no changelog section or is already tagged, or if `npm run check` fails.
The build runs with read access only; a separate job, which installs and runs
nothing, is the only one that can publish. Otherwise it tags the commit with
the bare version, as Obsidian expects, and attaches the `main.js` it built with
`manifest.json` and `styles.css`. The notes are GitHub's, generated from the
merged pull requests.

Every decision lives in `src/topRow.ts`, `src/settings.ts`, `src/switches.ts`,
`src/windowButtons.ts`, `src/tableSpans.ts`, `src/language.ts`,
`src/baseToolbar.ts` and `src/log.ts`, which import neither Obsidian nor
Electron and have unit tests. `src/tableCells.ts` marks a table's cells
through a small interface the tests stand in for; `src/hyphenation.ts` and
`src/baseToolbarWiring.ts` apply the language and the toolbar's offset to the
editor and the DOM. `src/main.ts` only reads the pointer, the window and the DOM, and
applies the answer. `tests/styles.test.ts` holds the stylesheet's scopes — each
one a class Obsidian reuses elsewhere, got wrong once and measured — and fails
in the forbidden direction for every one of them.

## License

By [Steffen Seitz](https://smsag.de), under the [MIT License](LICENSE).
