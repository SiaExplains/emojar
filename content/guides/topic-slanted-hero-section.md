---
slug: css-hero-section-slanted-edge-readable-text
title: Build a CSS Hero Section With a Slanted Edge and Readable Text
description: Pick gradient colours that keep white text readable, stack the hero with flexbox, size the headline and cut a slanted edge that also looks right on phones.
tags: [CSS, Web Design, Accessibility]
---

To build a hero section with a slanted edge, put a `linear-gradient()` behind the text, stack the content with a flexbox column, and cut the bottom with a four-point `clip-path: polygon()`. Two things can go wrong. The text can be hard to read at the lighter end of the gradient, and a slant that looks gentle on a laptop can turn steep on a phone. You can catch the first with a contrast check on each colour stop, and fix the second by measuring the slant in `vw` instead of percent.

The example is the home page of a made-up swimming school. The hero has a headline, one sentence and a "Book a trial lesson" button. The text is white, and the owner wants a teal background that runs "from deep water to shallow". All the tools below run in your browser, and the CSS and colours you enter aren't uploaded.

## Which gradient colours keep white text readable?

Check the colours before you draw anything. The first idea is a dark teal, `#0f766e`, fading to a pale one, `#5eead4`. Open the [Contrast Checker](/online-tool/color-tools/contrast-checker), set **Text color** to `#ffffff` and try each stop as the **Background color**. These are the results for the two stops and three replacements for the pale one:

| Background | White text | AA normal text (4.5:1) | AA large text (3:1) |
| ---------- | ---------- | ---------------------- | ------------------- |
| `#0f766e`  | 5.47:1     | Pass                   | Pass                |
| `#5eead4`  | 1.48:1     | Fail                   | Fail                |
| `#14b8a6`  | 2.49:1     | Fail                   | Fail                |
| `#0d9488`  | 3.74:1     | Fail                   | Pass                |
| `#0369a1`  | 5.93:1     | Pass                   | Pass                |

The pale teal is out, because white text nearly disappears on it. `#0d9488` would do for the headline, but the sentence under it is normal-size text and needs 4.5:1. The deep blue `#0369a1` passes both, so the school gets teal to blue.

With white text, checking the stops is enough. A default CSS gradient never gets brighter between two stops than it is at the brighter one, so the worst spot for white text is always a stop. Dark text needs one more check, because the middle can be darker than both ends. Take `#0f172a` text on orange `#ff7a00` fading to blue `#00b8ff`. It scores 6.83:1 and 7.91:1 at the ends and 5.77:1 at the halfway colour, `rgb(128, 153, 128)`. That still passes, but a closer pair might not.

## How do you write the background?

In the [CSS Gradient Generator](/online-tool/color-tools/gradient-generator), leave **Type** on Linear and set **Angle** to 120°, so the colour runs towards the lower right. Click each swatch under **Color stops** and set the first to `#0f766e` at 0% and the second to `#0369a1` at 100%. The CSS panel shows:

```css
background: #0f766e;
background: linear-gradient(120deg, #0f766e 0%, #0369a1 100%);
```

If you add a third stop with **+ Add stop**, take that colour back to the Contrast Checker too.

## How do you stack the headline, text and button?

Open the [CSS Flexbox Playground](/online-tool/developer-tools/flexbox-playground) and set **Items** to 3. Choose `column` for **flex-direction**, `center` for **justify-content** and `flex-start` for **align-items**. In a column, justify-content works from top to bottom, so `center` puts the group halfway down the hero. The default align-items value, `stretch`, would pull the button across the full width, and `flex-start` keeps it as wide as its label.

Set **row-gap** and **column-gap** to 24px and copy the `.container` block:

```css
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
}
```

You can leave out the `.item` block, which only adds 16px of padding to each box in the preview.

## How big should the hero and headline be?

The [CSS Unit Visualizer](/online-tool/developer-tools/css-unit-visualizer) turns relative units into pixels for any window size. Type 1440 and 900 into **Viewport width** and **Viewport height** for a laptop, then 375 and 812 for a phone. With the root font at 16px, the values this hero needs come out like this:

| Value  | 1440 × 900 | 375 × 812 |
| ------ | ---------- | --------- |
| `80vh` | 720px      | 649.6px   |
| `5vw`  | 72px       | 18.75px   |
| `6vw`  | 86.4px     | 22.5px    |
| `2rem` | 32px       | 32px      |
| `4rem` | 64px       | 64px      |

A height of `80vh` leaves the top of the next section visible on both screens. A plain `5vw` headline would shrink to 18.75px on the phone, about the size of body text. Writing `clamp(2rem, 5vw, 4rem)` keeps it between 32px and 64px, and it scales with the window between 640px and 1280px wide.

## How do you cut the slanted edge?

In the [CSS Clip-Path Generator](/online-tool/developer-tools/clip-path-generator), keep **Shape** on Polygon and pick the **Trapezoid** preset, which already has four points. In the **Points** list, change the x of point 1 to 0, the x of point 2 to 100 and the y of point 4 to 85. The bottom edge now starts higher on the left and drops to the right:

```css
clip-path: polygon(
  0% 0%,
  100% 0%,
  100% 100%,
  0% 85%
);
```

The preview is square, so expect the slant to look flatter on a wide hero.

## Why does the slant look steeper on a phone?

The y values are percentages of the hero's height, and the height barely changes between the two screens while the width does. On the laptop, 15% of 720px is a 108px drop across 1440px, an angle of about 4.3°. On the phone it's a 97px drop across 375px, which is about 14.6°.

To keep the angle the same, tie the drop to the width. The generator writes percentages only, so edit the last point by hand after you copy the CSS: replace `0% 85%` with `0% calc(100% - 6vw)`. The drop is now 6% of the window width, or 86.4px on the laptop and 22.5px on the phone. On a full-width hero that's an angle of about 3.4° at any size.

The cut also removes whatever sits in that corner, and the clipped part can't be clicked. Add the same `6vw` to the bottom padding so the button stays clear of it.

## How do you put the pieces together?

Paste everything into the [CSS Formatter](/online-tool/developer-tools/css-formatter), keep **Indent** on 2 spaces and click **Format CSS**. The finished block looks like this:

```css
.hero {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 24px;
  min-height: 80vh;
  padding: 4rem 1.5rem calc(4rem + 6vw);
  color: #ffffff;
  background: #0f766e;
  background: linear-gradient(120deg, #0f766e 0%, #0369a1 100%);
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% calc(100% - 6vw));
}
.hero h1 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
}
.hero p {
  margin: 0;
  max-width: 40rem;
}
.hero a {
  padding: 16px;
  color: #0f766e;
  background: #ffffff;
}
```

`box-sizing: border-box` counts the padding as part of the `80vh`. Without it, the hero would be taller than the table says. The button swaps the colours, with teal text on white, and scores the same 5.47:1.

The formatter also catches slips from copying and pasting. If you lose a bracket in `clamp()`, it reports "Unclosed bracket" with a line and column, and a missing final brace gives "Unclosed block". It checks syntax only, so a misspelled property name goes through unchanged.

## FAQ

### Can the slant go the other way?

Yes. Put the shorter side on the right: `polygon(0% 0%, 100% 0%, 100% calc(100% - 6vw), 0% 100%)`. The angle stays the same.

### What shows in the cut-off corner?

Whatever is behind the hero, which is usually the page background. If the next section has its own colour, give it `margin-top: -6vw` and add `position: relative` and `z-index: 1` to the hero, so the section slides up behind the slant. Add `6vw` to that section's top padding as well, to keep its text out from under the hero.

### Does clip-path move the content below the hero?

No. The hero keeps its full box in the layout and only the painted area changes, so the next section starts below the lowest point of the slant.

### Is 3:1 contrast enough for a hero headline?

For WCAG AA, yes, if the text counts as large: at least 24px, or about 18.7px in bold. This headline never drops below 32px. The sentence under it is smaller and needs 4.5:1.

More palette and contrast tools are in [Color Tools](/online-tool/color-tools), and the other CSS generators are in [Developer Tools](/online-tool/developer-tools).
