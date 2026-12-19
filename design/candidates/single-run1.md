# single-run1

## A. Paper and Void
Strict ink-on-paper: full-strength ink borders and the two black-hole colours, with grey only for hover and muted surfaces.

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
  --secondary: #dcdcdc;
  --secondary-foreground: #212121;
  --muted: #e0e0e0;
  --muted-foreground: #5c5c5c;
  --accent: #d0d0d0;
  --accent-foreground: #212121;
  --destructive: #212121;
  --border: #212121;
  --input: #212121;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #5c5c5c;
  --chart-3: #8a8a8a;
  --chart-4: #b4b4b4;
  --chart-5: #d0d0d0;
  --radius: 0rem;
  --sidebar: #eeeeee;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #eeeeee;
  --sidebar-accent: #d0d0d0;
  --sidebar-accent-foreground: #212121;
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
  --secondary: #333333;
  --secondary-foreground: #eeeeee;
  --muted: #2b2b2b;
  --muted-foreground: #a8a8a8;
  --accent: #404040;
  --accent-foreground: #eeeeee;
  --destructive: #eeeeee;
  --border: #eeeeee;
  --input: #eeeeee;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #b4b4b4;
  --chart-3: #8a8a8a;
  --chart-4: #5c5c5c;
  --chart-5: #404040;
  --radius: 0rem;
  --sidebar: #212121;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #404040;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #eeeeee;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| token | value | reference file |
|---|---|---|
| background / foreground | #eeeeee / #212121 (swapped in dark) | blackhole.png |
| border, input, ring | full ink / paper, 1px | Brutalism.png, de_school.png |
| primary (title bar, selected) | ink / paper | delirium.png |
| accent (hover) | #d0d0d0 / #404040 | Brutalism.png (grey) |
| muted-foreground | #5c5c5c / #a8a8a8 | Brutalism.png (grey) |
| destructive, success | same as foreground, words + dashed vs filled | boolean.png (0/1 cells), notes.md |
| blueprint | #1b3f6b light, #212121 dark | Blueprint.png |
| radius | 0 | Brutalism.png, delirium.png |

## B. Cream Sheets
Same two colours, but cards are lighter paper sheets (De School cream cut to a neutral #f6f6f6, since cream breaks the 1-bit decision) with softer grey lines in dark.

```css
:root {
  --background: #eeeeee;
  --foreground: #212121;
  --card: #f6f6f6;
  --card-foreground: #212121;
  --popover: #f6f6f6;
  --popover-foreground: #212121;
  --primary: #212121;
  --primary-foreground: #eeeeee;
  --secondary: #dcdcdc;
  --secondary-foreground: #212121;
  --muted: #e0e0e0;
  --muted-foreground: #5c5c5c;
  --accent: #d0d0d0;
  --accent-foreground: #212121;
  --destructive: #212121;
  --border: #212121;
  --input: #5c5c5c;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #5c5c5c;
  --chart-3: #8a8a8a;
  --chart-4: #b4b4b4;
  --chart-5: #d0d0d0;
  --radius: 0rem;
  --sidebar: #f6f6f6;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #eeeeee;
  --sidebar-accent: #d0d0d0;
  --sidebar-accent-foreground: #212121;
  --sidebar-border: #212121;
  --sidebar-ring: #212121;
  --blueprint: #1b3f6b;
  --blueprint-foreground: #eeeeee;
  --success: #212121;
}
.dark {
  --background: #212121;
  --foreground: #eeeeee;
  --card: #2a2a2a;
  --card-foreground: #eeeeee;
  --popover: #2a2a2a;
  --popover-foreground: #eeeeee;
  --primary: #eeeeee;
  --primary-foreground: #212121;
  --secondary: #333333;
  --secondary-foreground: #eeeeee;
  --muted: #2b2b2b;
  --muted-foreground: #a8a8a8;
  --accent: #404040;
  --accent-foreground: #eeeeee;
  --destructive: #eeeeee;
  --border: #9a9a9a;
  --input: #9a9a9a;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #b4b4b4;
  --chart-3: #8a8a8a;
  --chart-4: #5c5c5c;
  --chart-5: #404040;
  --radius: 0rem;
  --sidebar: #2a2a2a;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #404040;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #9a9a9a;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| token | value | reference file |
|---|---|---|
| card, popover, sidebar (light) | #f9f6ef | de_school.png |
| background / foreground | #eeeeee / #212121 | blackhole.png |
| border (dark) | #9a9a9a | Brutalism.png (grey lines) |
| accent, muted | greys | Brutalism.png |
| blueprint | #1b3f6b / #212121 | Blueprint.png |
| radius | 0 | delirium.png |

## C. Soft Grid
Windows on paper with a darker grey card and grey grid lines (De School grid, Blueprint thin lines), ink only on title bars and text.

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
  --secondary: #d6d6d6;
  --secondary-foreground: #212121;
  --muted: #d9d9d9;
  --muted-foreground: #4a4a4a;
  --accent: #c4c4c4;
  --accent-foreground: #212121;
  --destructive: #212121;
  --border: #6e6e6e;
  --input: #6e6e6e;
  --ring: #212121;
  --chart-1: #212121;
  --chart-2: #4a4a4a;
  --chart-3: #6e6e6e;
  --chart-4: #9a9a9a;
  --chart-5: #c4c4c4;
  --radius: 0rem;
  --sidebar: #e4e4e4;
  --sidebar-foreground: #212121;
  --sidebar-primary: #212121;
  --sidebar-primary-foreground: #eeeeee;
  --sidebar-accent: #c4c4c4;
  --sidebar-accent-foreground: #212121;
  --sidebar-border: #6e6e6e;
  --sidebar-ring: #212121;
  --blueprint: #1b3f6b;
  --blueprint-foreground: #eeeeee;
  --success: #212121;
}
.dark {
  --background: #212121;
  --foreground: #eeeeee;
  --card: #2e2e2e;
  --card-foreground: #eeeeee;
  --popover: #2e2e2e;
  --popover-foreground: #eeeeee;
  --primary: #eeeeee;
  --primary-foreground: #212121;
  --secondary: #3a3a3a;
  --secondary-foreground: #eeeeee;
  --muted: #383838;
  --muted-foreground: #b8b8b8;
  --accent: #4a4a4a;
  --accent-foreground: #eeeeee;
  --destructive: #eeeeee;
  --border: #8c8c8c;
  --input: #8c8c8c;
  --ring: #eeeeee;
  --chart-1: #eeeeee;
  --chart-2: #b8b8b8;
  --chart-3: #8c8c8c;
  --chart-4: #666666;
  --chart-5: #4a4a4a;
  --radius: 0rem;
  --sidebar: #2e2e2e;
  --sidebar-foreground: #eeeeee;
  --sidebar-primary: #eeeeee;
  --sidebar-primary-foreground: #212121;
  --sidebar-accent: #4a4a4a;
  --sidebar-accent-foreground: #eeeeee;
  --sidebar-border: #8c8c8c;
  --sidebar-ring: #eeeeee;
  --blueprint: #212121;
  --blueprint-foreground: #eeeeee;
  --success: #eeeeee;
}
```

| token | value | reference file |
|---|---|---|
| border light / dark | #6e6e6e / #8c8c8c | Blueprint.png (thin grid lines), de_school.png |
| card | #e4e4e4 / #2e2e2e | Brutalism.png (grey) |
| primary | ink / paper | delirium.png |
| blueprint | #1b3f6b / #212121 | Blueprint.png |
| radius | 0 | Brutalism.png |
