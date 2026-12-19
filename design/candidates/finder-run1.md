# Finder run 1 (sonnet, prompt v1, task "Do your job.")

49.6k tokens, 10 tool calls, 68 s. Output saved as returned.

Notes from the finder:
- `--success` has no source: no reference contains a green. Derived dark green (light) / light green (dark).
- `--destructive` avoids boolean.png's red (Leave). Derived from IBM composer pink `#ff7eb6`; light version darkened to `#a2195b`.
- IBM blue `#0f62fe` and tint `#78a9ff` come from the "View all courses" button and link text in IBM_learning.png.
- `#fde8e6` is the pale pink of the "boolean" lettering in boolean.png, not the red.

---

## Candidate A: "Raw Ledger"

Cream or charcoal document, 1px ink rules, no shadows or rounding, all mono type. Only accent: IBM blue, used sparingly.

```css
:root {
    --background: #f9f6ef;
    --foreground: #212121;
    --card: #f9f6ef;
    --card-foreground: #212121;
    --popover: #f9f6ef;
    --popover-foreground: #212121;
    --primary: #212121;
    --primary-foreground: #f9f6ef;
    --secondary: #eeeeee;
    --secondary-foreground: #212121;
    --muted: #eeeeee;
    --muted-foreground: #4d4d4d;
    --accent: #0f62fe;
    --accent-foreground: #f9f6ef;
    --destructive: #a2195b;
    --border: #212121;
    --input: #212121;
    --ring: #0f62fe;
    --chart-1: #212121;
    --chart-2: #4d4d4d;
    --chart-3: #808080;
    --chart-4: #b3b3b3;
    --chart-5: #0f62fe;
    --radius: 0rem;
    --sidebar: #eeeeee;
    --sidebar-foreground: #212121;
    --sidebar-primary: #212121;
    --sidebar-primary-foreground: #f9f6ef;
    --sidebar-accent: #f9f6ef;
    --sidebar-accent-foreground: #212121;
    --sidebar-border: #212121;
    --sidebar-ring: #0f62fe;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #1f7a3d;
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
    --secondary: #2e2e2e;
    --secondary-foreground: #eeeeee;
    --muted: #2e2e2e;
    --muted-foreground: #b8b8b8;
    --accent: #78a9ff;
    --accent-foreground: #212121;
    --destructive: #ff7eb6;
    --border: #eeeeee;
    --input: #eeeeee;
    --ring: #78a9ff;
    --chart-1: #eeeeee;
    --chart-2: #b8b8b8;
    --chart-3: #808080;
    --chart-4: #4d4d4d;
    --chart-5: #78a9ff;
    --radius: 0rem;
    --sidebar: #2e2e2e;
    --sidebar-foreground: #eeeeee;
    --sidebar-primary: #eeeeee;
    --sidebar-primary-foreground: #212121;
    --sidebar-accent: #212121;
    --sidebar-accent-foreground: #eeeeee;
    --sidebar-border: #eeeeee;
    --sidebar-ring: #78a9ff;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #6fdc8c;
}
```

| token | value (light / dark) | source |
|---|---|---|
| background | `#f9f6ef` / `#212121` | de_school.png / blackhole.png |
| foreground | `#212121` / `#eeeeee` | blackhole.png |
| card, popover | same as background | Brutalism.png (no layering) |
| primary | `#212121` / `#eeeeee` | blackhole.png, Brutalism.png |
| secondary, muted | `#eeeeee` / `#2e2e2e` | blackhole.png (dark is a tone of `#212121`) |
| muted-foreground | `#4d4d4d` / `#b8b8b8` | Brutalism.png grey, tones of blackhole.png |
| accent, ring | `#0f62fe` / `#78a9ff` | IBM_learning.png (the one accent) |
| destructive | `#a2195b` / `#ff7eb6` | IBM_learning.png (pink, derived) |
| border, input | `#212121` / `#eeeeee` | Brutalism.png (1px solid ink) |
| chart-1 to chart-4 | grey ramp | blackhole.png tones |
| chart-5 | accent blue | IBM_learning.png |
| radius | `0rem` | Brutalism.png |
| sidebar-* | map to secondary, primary, border | Brutalism.png |
| blueprint, blueprint-foreground | `#1b3f6b`, `#ffffff` | Blueprint.png |
| success | `#1f7a3d` / `#6fdc8c` | no source |

Fonts: heading JetBrains Mono 800 large uppercase; body IBM Plex Mono; label IBM Plex Mono 600 small uppercase, wide spacing.

---

## Candidate B: "Cyanotype Atlas"

Blueprint is the identity. Dark mode is the blueprint itself (`#1b3f6b`, white text, grid); light mode is the inverse, pale blue-white sheet with blue ink. No accent hue, only the blue ramp and white.

```css
:root {
    --background: #eef2f7;
    --foreground: #1b3f6b;
    --card: #f7f9fc;
    --card-foreground: #1b3f6b;
    --popover: #f7f9fc;
    --popover-foreground: #1b3f6b;
    --primary: #1b3f6b;
    --primary-foreground: #ffffff;
    --secondary: #dbe4ef;
    --secondary-foreground: #1b3f6b;
    --muted: #dbe4ef;
    --muted-foreground: #3d5f8a;
    --accent: #c5d3e4;
    --accent-foreground: #1b3f6b;
    --destructive: #a2195b;
    --border: #1b3f6b;
    --input: #1b3f6b;
    --ring: #4a6fa0;
    --chart-1: #1b3f6b;
    --chart-2: #3d5f8a;
    --chart-3: #6c8bb2;
    --chart-4: #9db4d0;
    --chart-5: #c5d3e4;
    --radius: 0rem;
    --sidebar: #dbe4ef;
    --sidebar-foreground: #1b3f6b;
    --sidebar-primary: #1b3f6b;
    --sidebar-primary-foreground: #ffffff;
    --sidebar-accent: #c5d3e4;
    --sidebar-accent-foreground: #1b3f6b;
    --sidebar-border: #1b3f6b;
    --sidebar-ring: #4a6fa0;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #1f7a3d;
}
.dark {
    --background: #1b3f6b;
    --foreground: #ffffff;
    --card: #153258;
    --card-foreground: #ffffff;
    --popover: #153258;
    --popover-foreground: #ffffff;
    --primary: #ffffff;
    --primary-foreground: #1b3f6b;
    --secondary: #2a5282;
    --secondary-foreground: #ffffff;
    --muted: #2a5282;
    --muted-foreground: #c5d3e4;
    --accent: #3a6296;
    --accent-foreground: #ffffff;
    --destructive: #ff7eb6;
    --border: #8fa8c6;
    --input: #8fa8c6;
    --ring: #c5d3e4;
    --chart-1: #ffffff;
    --chart-2: #c5d3e4;
    --chart-3: #9db4d0;
    --chart-4: #6c8bb2;
    --chart-5: #4a6fa0;
    --radius: 0rem;
    --sidebar: #153258;
    --sidebar-foreground: #ffffff;
    --sidebar-primary: #ffffff;
    --sidebar-primary-foreground: #1b3f6b;
    --sidebar-accent: #2a5282;
    --sidebar-accent-foreground: #ffffff;
    --sidebar-border: #8fa8c6;
    --sidebar-ring: #c5d3e4;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #7ee2a0;
}
```

| token | value (light / dark) | source |
|---|---|---|
| background | `#eef2f7` / `#1b3f6b` | Blueprint.png (light is a tint) |
| foreground | `#1b3f6b` / `#ffffff` | Blueprint.png |
| card, popover | `#f7f9fc` / `#153258` | Blueprint.png (tint, darker tone) |
| primary | `#1b3f6b` / `#ffffff` | Blueprint.png |
| secondary, muted | `#dbe4ef` / `#2a5282` | Blueprint.png |
| muted-foreground | `#3d5f8a` / `#c5d3e4` | Blueprint.png (kept bright, per Leave) |
| accent | `#c5d3e4` / `#3a6296` | Blueprint.png |
| destructive | `#a2195b` / `#ff7eb6` | IBM_learning.png (pink, derived) |
| border, input | `#1b3f6b` / `#8fa8c6` | Blueprint.png grid lines |
| ring | `#4a6fa0` / `#c5d3e4` | Blueprint.png |
| chart-1 to chart-5 | blue ramp | Blueprint.png |
| radius | `0rem` | Blueprint.png |
| sidebar-* | map to card, primary, secondary | Blueprint.png |
| blueprint, blueprint-foreground | `#1b3f6b`, `#ffffff` | Blueprint.png |
| success | `#1f7a3d` / `#7ee2a0` | no source |

Fonts: heading Roboto Mono 700 uppercase, spaced; body Roboto Mono 400; label Roboto Mono 500 small uppercase in `SECTION 02 // …` boxes.

---

## Candidate C: "Retro Window Classroom"

Friendly course platform. Cards are delirium-style windows with a black title bar, square corners. Layout follows IBM's modules, blue call to action, pale pink highlights, big wide type from boolean.png. In dark mode the windows stay light on `#212121`.

```css
:root {
    --background: #eeeeee;
    --foreground: #212121;
    --card: #f9f6ef;
    --card-foreground: #212121;
    --popover: #f9f6ef;
    --popover-foreground: #212121;
    --primary: #0f62fe;
    --primary-foreground: #ffffff;
    --secondary: #fde8e6;
    --secondary-foreground: #212121;
    --muted: #e2e2e2;
    --muted-foreground: #4d4d4d;
    --accent: #fde8e6;
    --accent-foreground: #212121;
    --destructive: #a2195b;
    --border: #212121;
    --input: #212121;
    --ring: #0f62fe;
    --chart-1: #0f62fe;
    --chart-2: #a56eff;
    --chart-3: #ff7eb6;
    --chart-4: #212121;
    --chart-5: #808080;
    --radius: 0.25rem;
    --sidebar: #f9f6ef;
    --sidebar-foreground: #212121;
    --sidebar-primary: #0f62fe;
    --sidebar-primary-foreground: #ffffff;
    --sidebar-accent: #fde8e6;
    --sidebar-accent-foreground: #212121;
    --sidebar-border: #212121;
    --sidebar-ring: #0f62fe;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #1f7a3d;
}
.dark {
    --background: #212121;
    --foreground: #eeeeee;
    --card: #eeeeee;
    --card-foreground: #212121;
    --popover: #eeeeee;
    --popover-foreground: #212121;
    --primary: #78a9ff;
    --primary-foreground: #212121;
    --secondary: #333333;
    --secondary-foreground: #eeeeee;
    --muted: #333333;
    --muted-foreground: #b8b8b8;
    --accent: #fde8e6;
    --accent-foreground: #212121;
    --destructive: #ff7eb6;
    --border: #eeeeee;
    --input: #eeeeee;
    --ring: #78a9ff;
    --chart-1: #78a9ff;
    --chart-2: #a56eff;
    --chart-3: #ff7eb6;
    --chart-4: #eeeeee;
    --chart-5: #808080;
    --radius: 0.25rem;
    --sidebar: #2b2b2b;
    --sidebar-foreground: #eeeeee;
    --sidebar-primary: #78a9ff;
    --sidebar-primary-foreground: #212121;
    --sidebar-accent: #333333;
    --sidebar-accent-foreground: #eeeeee;
    --sidebar-border: #eeeeee;
    --sidebar-ring: #78a9ff;
    --blueprint: #1b3f6b;
    --blueprint-foreground: #ffffff;
    --success: #6fdc8c;
}
```

| token | value (light / dark) | source |
|---|---|---|
| background | `#eeeeee` / `#212121` | blackhole.png |
| foreground | `#212121` / `#eeeeee` | blackhole.png |
| card, popover | `#f9f6ef` / `#eeeeee` | de_school.png (light), delirium.png (windows stay light in dark) |
| card-foreground | `#212121` both | delirium.png |
| primary | `#0f62fe` / `#78a9ff` | IBM_learning.png (CTA button) |
| secondary, accent | `#fde8e6` | boolean.png (pale pink lettering) |
| muted | `#e2e2e2` / `#333333` | blackhole.png tones |
| muted-foreground | `#4d4d4d` / `#b8b8b8` | blackhole.png tones |
| destructive | `#a2195b` / `#ff7eb6` | IBM_learning.png (pink, derived) |
| border, input | `#212121` / `#eeeeee` | delirium.png (black window outlines) |
| ring | `#0f62fe` / `#78a9ff` | IBM_learning.png |
| chart-1 | blue | IBM_learning.png |
| chart-2 | `#a56eff` purple (book, composer nodes) | IBM_learning.png |
| chart-3 | `#ff7eb6` pink | IBM_learning.png |
| chart-4, chart-5 | grey | blackhole.png |
| radius | `0.25rem` | IBM_learning.png (slight softening) |
| sidebar-* | map to card, primary, accent | IBM_learning.png |
| blueprint, blueprint-foreground | `#1b3f6b`, `#ffffff` | Blueprint.png |
| success | `#1f7a3d` / `#6fdc8c` | no source |

Fonts: heading Archivo 800 wide (close to boolean.png); body IBM Plex Sans; label Space Mono 700 small, in title bars.

---

## How the three differ

| | A | B | C |
|---|---|---|---|
| Idea | document | drafting sheet | classroom of windows |
| Ground | cream / charcoal | blue | grey / cream |
| Accent | one blue | none, blue ramp | blue + pink |
| Radius | 0 | 0 | 0.25rem |
| Type | all mono | all mono | grotesque + sans + mono |
