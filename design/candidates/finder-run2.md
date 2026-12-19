# Finder run 2 (sonnet, prompt v1, task "Do your job.", notes.md with Decisions + IBM "structure only")

48.5k tokens, 10 tool calls, 59 s. Output saved as returned.

All greys are linear mixes of `#212121` and `#eeeeee`: 10% `#363636`, 20% `#4a4a4a`, 30% `#5f5f5f`, 40% `#737373`, 50% `#878787`, 60% `#9c9c9c`, 70% `#b0b0b0`, 80% `#c5c5c5`, 90% `#dadada`, 95% `#e4e4e4`. No hue accents. Success and destructive are 1-bit (ink or paper), shown with words and symbols.

---

## Candidate A: "Raw Document"

Plain document. Mono text, full-ink 1px rules, inversion as the only emphasis.

```css
:root {
  --background: #eeeeee;
  --foreground: #212121;
  --card: #eeeeee;
  --card-foreground: #212121;
  --popover: #eeeeee;
  --popover-foreground: #212121;
  --primary: #212121;
  --primary-foreground: #eeeeee;
  --secondary: #dadada;
  --secondary-foreground: #212121;
  --muted: #dadada;
  --muted-foreground: #4a4a4a;
  --accent: #212121;
  --accent-foreground: #eeeeee;
  --destructive: #212121;
  --border: #212121;
  --input: #212121;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #4a4a4a;
  --chart-3: #737373;
  --chart-4: #9c9c9c;
  --chart-5: #c5c5c5;
  --radius: 0rem;
  --sidebar: #eeeeee;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #eeeeee;
  --sidebar-accent: #212121;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #212121;
  --sidebar-ring: #212121;
  --blueprint: #1b3f6b;
  --blueprint-foreground: #eeeeee;
  --success: #212121;
}
.dark {
  --background: #212121;
  --foreground: #eeeeee;
  --card: #212121;
  --card-foreground: #eeeeee;
  --popover: #212121;
  --popover-foreground: #eeeeee;
  --primary: #eeeeee;
  --primary-foreground: #212121;
  --secondary: #363636;
  --secondary-foreground: #eeeeee;
  --muted: #363636;
  --muted-foreground: #c5c5c5;
  --accent: #eeeeee;
  --accent-foreground: #212121;
  --destructive: #eeeeee;
  --border: #eeeeee;
  --input: #eeeeee;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #c5c5c5;
  --chart-3: #9c9c9c;
  --chart-4: #737373;
  --chart-5: #4a4a4a;
  --sidebar: #212121;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #eeeeee;
  --sidebar-accent-foreground: #212121;
  --sidebar-border: #eeeeee;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| Token | Value (light / dark) | Reference |
|---|---|---|
| background, foreground | #eeeeee / #212121, swapped in dark | blackhole.png |
| border, input, ring, sidebar-border | #212121 / #eeeeee (full-strength 1px) | Brutalism.png |
| primary, accent | ink / paper, hover = full invert | Brutalism.png, boolean.png |
| secondary, muted | #dadada / #363636 | Brutalism.png |
| muted-foreground | #4a4a4a / #c5c5c5 (kept dark, avoids grey body text) | Blueprint.png (Leave) |
| destructive, success | ink / paper, no hue | blackhole.png, boolean.png (Leave: red) |
| chart-1..5 | grey ramp | blackhole.png |
| radius | 0 | Brutalism.png |
| blueprint | #1b3f6b light, #212121 dark | Blueprint.png |
| blueprint-foreground | #eeeeee | blackhole.png, Blueprint.png |

Fonts: heading IBM Plex Mono 700-800 huge uppercase; body IBM Plex Mono 400; label IBM Plex Mono 500, 11px, uppercase, 0.2em tracking.

---

## Candidate B: "Drafting Table"

Blueprint-derived. Thin mid-grey grid lines for structure, strong ink for text and actions. Soft emphasis with grey fills instead of inversion.

```css
:root {
  --background: #eeeeee;
  --foreground: #212121;
  --card: #e4e4e4;
  --card-foreground: #212121;
  --popover: #e4e4e4;
  --popover-foreground: #212121;
  --primary: #212121;
  --primary-foreground: #eeeeee;
  --secondary: #e4e4e4;
  --secondary-foreground: #212121;
  --muted: #dadada;
  --muted-foreground: #4a4a4a;
  --accent: #dadada;
  --accent-foreground: #212121;
  --destructive: #212121;
  --border: #878787;
  --input: #212121;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #5f5f5f;
  --chart-3: #878787;
  --chart-4: #b0b0b0;
  --chart-5: #dadada;
  --radius: 0rem;
  --sidebar: #e4e4e4;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #eeeeee;
  --sidebar-accent: #dadada;
  --sidebar-accent-foreground: #212121;
  --sidebar-border: #878787;
  --sidebar-ring: #212121;
  --blueprint: #1b3f6b;
  --blueprint-foreground: #eeeeee;
  --success: #212121;
}
.dark {
  --background: #212121;
  --foreground: #eeeeee;
  --card: #2b2b2b;
  --card-foreground: #eeeeee;
  --popover: #2b2b2b;
  --popover-foreground: #eeeeee;
  --primary: #eeeeee;
  --primary-foreground: #212121;
  --secondary: #2b2b2b;
  --secondary-foreground: #eeeeee;
  --muted: #363636;
  --muted-foreground: #c5c5c5;
  --accent: #363636;
  --accent-foreground: #eeeeee;
  --destructive: #eeeeee;
  --border: #737373;
  --input: #eeeeee;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #b0b0b0;
  --chart-3: #878787;
  --chart-4: #5f5f5f;
  --chart-5: #363636;
  --sidebar: #2b2b2b;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #363636;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #737373;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| Token | Value (light / dark) | Reference |
|---|---|---|
| background, foreground | #eeeeee / #212121, swapped in dark | blackhole.png |
| border, sidebar-border | #878787 / #737373 (thin grid line) | Blueprint.png |
| input, ring | ink / paper (form fields stay strong) | Brutalism.png |
| card, popover, sidebar | #e4e4e4 / #2b2b2b (a "sheet" on the table) | Blueprint.png |
| secondary, muted, accent | #e4e4e4, #dadada / #2b2b2b, #363636 (soft hover) | Blueprint.png |
| muted-foreground | #4a4a4a / #c5c5c5 | Blueprint.png (Leave) |
| chart-1..5 | 5-step grey ramp | IBM_learning.png (structure only) |
| destructive, success | ink / paper | blackhole.png |
| radius | 0 | Brutalism.png |
| blueprint, blueprint-foreground | #1b3f6b / #eeeeee light; #212121 / #eeeeee dark | Blueprint.png, blackhole.png |

Fonts: heading Roboto Mono 700 uppercase, letter-spaced; body Roboto Mono 400; label Roboto Mono 500, 11px, uppercase, 0.25em tracking, for `SECTION 02 // …` boxes.

---

## Candidate C: "Retro Windows"

Cards are windows: solid ink title bar (`secondary`), body on cream. Huge bold grotesk headings, 0/1 cell grids. Uses the optional cream `#f9f6ef` (de_school.png) on cards only, never the page.

```css
:root {
  --background: #eeeeee;
  --foreground: #212121;
  --card: #f9f6ef;
  --card-foreground: #212121;
  --popover: #f9f6ef;
  --popover-foreground: #212121;
  --primary: #212121;
  --primary-foreground: #f9f6ef;
  --secondary: #212121;
  --secondary-foreground: #eeeeee;
  --muted: #dadada;
  --muted-foreground: #4a4a4a;
  --accent: #212121;
  --accent-foreground: #eeeeee;
  --destructive: #212121;
  --border: #212121;
  --input: #212121;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #4a4a4a;
  --chart-3: #878787;
  --chart-4: #c5c5c5;
  --chart-5: #f9f6ef;
  --radius: 0rem;
  --sidebar: #f9f6ef;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #f9f6ef;
  --sidebar-accent: #212121;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #212121;
  --sidebar-ring: #212121;
  --blueprint: #1b3f6b;
  --blueprint-foreground: #f9f6ef;
  --success: #212121;
}
.dark {
  --background: #212121;
  --foreground: #eeeeee;
  --card: #2b2b2b;
  --card-foreground: #eeeeee;
  --popover: #2b2b2b;
  --popover-foreground: #eeeeee;
  --primary: #eeeeee;
  --primary-foreground: #212121;
  --secondary: #eeeeee;
  --secondary-foreground: #212121;
  --muted: #363636;
  --muted-foreground: #c5c5c5;
  --accent: #eeeeee;
  --accent-foreground: #212121;
  --destructive: #eeeeee;
  --border: #eeeeee;
  --input: #eeeeee;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #c5c5c5;
  --chart-3: #878787;
  --chart-4: #4a4a4a;
  --chart-5: #363636;
  --sidebar: #2b2b2b;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #eeeeee;
  --sidebar-accent-foreground: #212121;
  --sidebar-border: #eeeeee;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| Token | Value (light / dark) | Reference |
|---|---|---|
| background, foreground | #eeeeee / #212121, swapped in dark | blackhole.png |
| card, popover, sidebar | #f9f6ef / #2b2b2b (cream window body) | de_school.png |
| secondary (window title bar) | #212121 / #eeeeee, text opposite | delirium.png |
| accent, primary | ink / paper, full invert on hover | delirium.png, boolean.png |
| border, input, ring | ink / paper, 1px | delirium.png, Brutalism.png |
| muted | #dadada / #363636 (with dotted texture) | de_school.png |
| muted-foreground | #4a4a4a / #c5c5c5 | Blueprint.png (Leave) |
| chart-1..5 | ink to cream ramp | de_school.png |
| destructive, success | ink / paper, no hue | boolean.png (Leave: red) |
| blueprint-foreground | #f9f6ef light, #eeeeee dark | de_school.png, blackhole.png |
| radius | 0 | Brutalism.png, delirium.png |

Fonts: heading Archivo (width 125, weight 800-900, oversized), like the boolean grotesk; body DM Mono 400; label DM Mono 500, 11px, uppercase, 0.2em tracking.

---

## How they differ

- **A**: full-ink lines and inversion only. Most document-like.
- **B**: grey grid lines, grey fills, sheet-on-table layering. Most "instrument".
- **C**: ink title bars, cream windows, heavy grotesk. Most playful. Flagged: cream is optional in the notes, used on cards only.
