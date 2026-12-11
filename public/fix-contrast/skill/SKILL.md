---
name: fix-contrast
description: Checks text and UI colors against WCAG 2.2 contrast and fixes failures by moving to the nearest passing color that keeps the brand hue, instead of only reporting pass or fail. Use when writing or reviewing UI code, design tokens, themes, dark mode, buttons, links, placeholder or muted text, badges, charts, or when the user mentions contrast, accessibility, a11y, WCAG, readability or "is this readable".
---

# Fix contrast

Contrast checkers tell you 3.9:1 fails. They don't tell you what to use instead. This skill does both: it finds every text and UI color pair, checks it, and when it fails, changes it to the closest color that passes while keeping the hue, so the brand still looks like the brand.

## The tool

`scripts/contrast.mjs` does the maths. Never estimate a contrast ratio by eye or from memory: run it.

```bash
node scripts/contrast.mjs "<text>" "<background>"            # body text, AA (4.5:1)
node scripts/contrast.mjs "<text>" "<background>" --large    # 18.66px bold / 24px regular and up (3:1)
node scripts/contrast.mjs "<color>" "<background>" --ui      # icons, borders, focus rings, chart marks (3:1)
node scripts/contrast.mjs "<text>" "<background>" --aaa      # stricter target
node scripts/contrast.mjs "<text>" "<background>" --json     # for scripting
```

It moves lightness in OKLCH and keeps the hue, only reducing saturation when the color can't exist on screen otherwise. A fix never swaps which color is lighter. `change` is the distance from the original color: under 0.05 is invisible to most people, over 0.15 is a noticeable redesign.

## How to work

1. **Find the real pairs.** Text color against the background it actually sits on, including nested surfaces: a card on a page, a badge on a card, text in a hovered row. Check every state: default, hover, focus, selected, and both light and dark themes.
2. **Pick the right target.** Body text 4.5:1. Large text 3:1. Icons, input borders, focus rings and anything you need to see to use the UI: 3:1 against what's next to it. Disabled controls, logos and pure decoration are exempt in WCAG, but say so rather than skipping them silently.
3. **Run the tool on each pair.**
4. **Fix the token, not the instance.** If `--color-text-muted` fails, change the token so every use is fixed. Don't patch one component with a one-off hex.
5. **Report in a table:** pair, where it's used, ratio before, ratio after, the change. Then make the edit.

## Opinions

- **Prefer changing the text, not the background.** Backgrounds carry the brand and the layout. Text can usually move a little and nobody notices.
- **Move lightness, never hue.** A purple button that fails should become a deeper purple, not a blue one.
- **Muted text is where most failures live.** Placeholder text, timestamps, helper text, captions. "It's secondary" is not an exemption. Placeholder text that carries meaning must pass too.
- **Don't fake grey with opacity.** `opacity: 0.6` text changes contrast on every surface it lands on. Use a solid token per surface.
- **Check dark mode separately.** A color that passes on white often fails on #121212, and the fix goes the other direction.
- **Text on images and gradients: check the worst spot,** not the average. If no single color can pass everywhere, add a scrim or a solid chip behind the text. The tool says so when no color with that hue can pass.
- **Brand colors on white often fail as text.** Yellow, orange, light green and cyan rarely reach 4.5:1. Keep the brand color for fills and large text, and use a darker sibling for links and small text.
- **Don't over-correct.** Pass the target with a little room (4.6:1 is fine). Jumping to pure black flattens the design.

## When it can't be fixed with color

If neither fix exists, say so plainly and offer the layout change: a background chip, a scrim, a heavier weight with a larger size so the 3:1 target applies, or moving the text off the busy area.

## What this is not

WCAG 2.2 contrast is a pass-or-fail minimum. It doesn't measure font weight or how thin a typeface is, and readability also depends on size, spacing and the reader's eyes and screen. Passing is the floor, not the goal.
