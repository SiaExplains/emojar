---
slug: csv-to-css-bar-chart-readable-colours
title: Turn a CSV Into a CSS Bar Chart With Readable Colours
description: Convert a spreadsheet export to JSON, draw a bar chart with a few lines of CSS and JavaScript, and pick bar colours that colour-blind readers can tell apart.
tags: [CSS, Data, Accessibility]
---

You can turn a CSV into a bar chart on a web page without a chart library. Convert the file to JSON, find the largest value, and give each bar a width equal to its value divided by that maximum, as a percentage. The drawing takes about 20 lines of JavaScript. The slower part is checking that the numbers survived the export and choosing bar colours that people can see and tell apart.

The example is a made-up library service that wants to show last quarter's loans on its website: three branches, each with books, audiobooks and films. The brand colour is purple. The tools used here run in your browser, and the data and colours you enter aren't uploaded.

## How do you turn the CSV into chart data?

The export from the office spreadsheet looks like this:

```
Branch;Books;Audiobooks;Films
Central;4.820;1.310;960
Harbour;2.150;740;1.085
Northgate;1.390;415;620
```

Paste it into the [CSV to JSON](/online-tool/developer-tools/csv-to-json) converter and set **Delimiter** to Semicolon (;). With the default comma, the whole line `Branch;Books;Audiobooks;Films` becomes a single key. Leave **First row is a header** and **Detect numbers & booleans** ticked.

The first row of the output shows a problem:

```json
{ "Branch": "Central", "Books": 4.82, "Audiobooks": 1.31, "Films": 960 }
```

The spreadsheet used a dot as the thousands separator, so 4.820 was read as a decimal number. You get no error message, and a chart drawn from this would show Central lending 960 films and about five books. A comma separator fails in a different way: `4,820` in a semicolon file stays a string, and dividing it in JavaScript gives `NaN`.

Fix it in the spreadsheet. Format the cells as plain numbers without a thousands separator, export again and convert again. Central now reads 4820, 1310 and 960. Compare one row with the original before you go on.

## How do you get three bar colours from one brand colour?

The library's style guide gives its purple as `rgb(109, 40, 217)`. Type that into the [Color Converter](/online-tool/color-tools/color-converter) and copy the HEX value, `#6d28d9`. The HSL line, `hsl(263, 70%, 50%)`, is useful later, because lightness is a number of its own there.

In the [Color Palette Generator](/online-tool/color-tools/color-palette-generator), set **Base color** to `#6d28d9` and **Harmony** to Triadic. You get five swatches: three hues 120° apart, then lighter versions of the first two. The first three are `#6b26d9`, `#d96b26` and `#26d96b`. The purple is slightly off because the generator rounds to whole HSL values, so keep your own `#6d28d9` for the first series.

That gives purple for books, orange for audiobooks and green for films.

## Can people see the bars against the page?

WCAG asks for a contrast of at least 3:1 for graphics that people need in order to understand the content, and bars in a chart count. In the [Contrast Checker](/online-tool/color-tools/contrast-checker), put a bar colour in **Text color**, leave **Background color** at `#ffffff` and read the **UI components & icons** line.

Purple scores 7.10:1 and orange 3.45:1, so both pass. The green gets 1.87:1 and fails.

To darken it, go back to the Color Converter and enter the green as HSL, `hsl(143, 70%, 50%)`. Then lower the last number and check each result:

| HSL                  | HEX       | Contrast on white | 3:1  |
| -------------------- | --------- | ----------------- | ---- |
| `hsl(143, 70%, 50%)` | `#26d96b` | 1.87:1            | Fail |
| `hsl(143, 70%, 40%)` | `#1fad55` | 2.93:1            | Fail |
| `hsl(143, 70%, 35%)` | `#1b984b` | 3.72:1            | Pass |
| `hsl(143, 70%, 25%)` | `#136c35` | 6.51:1            | Pass |

The 35% version is the lightest green in the table that passes.

## Can colour-blind readers tell the bars apart?

Open the [Color Blindness Simulator](/online-tool/color-tools/color-blindness-simulator), scroll to **Palette checker** and enter `#6d28d9 #d96b26 #1b984b`. The tool starts on Deuteranopia and finds no pairs that are hard to tell apart. Click **Protanopia** and it lists one: the orange and the green, with ΔE 54 → 7.0. ΔE measures how different two colours look, and the tool flags pairs that fall below 10 after the simulation.

Swap the green for the 25% version, `#136c35`, and Protanopia, Deuteranopia and Tritanopia all come back without a warning.

Achromatopsia, which is very rare, still flags the purple and the dark green, because in grey they are almost the same shade. A black-and-white printout has a similar problem. The chart below handles that by writing the series name and the value next to every bar.

## How do you round only the outer end of a bar?

The bars grow from the left, so the left end should stay square on the baseline. In the [CSS Border Radius Generator](/online-tool/developer-tools/border-radius-generator), untick **Link all corners**, then set **Top left** and **Bottom left** to 0 and **Top right** and **Bottom right** to 6. The result is:

```css
border-radius: 0 6px 6px 0;
```

Keep the radius small. Readers judge a value by where the bar ends, and a full half-circle makes that point harder to see.

## What does the finished chart code look like?

Put `<div id="chart"></div>` in the page and add the styles:

```css
.row {
  display: grid;
  grid-template-columns: 6rem 1fr 4rem;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 4px;
}
.bar {
  height: 20px;
  border-radius: 0 6px 6px 0;
}
```

Then add the script, with the full JSON output pasted in as `rows`:

```js
const rows = [
  { Branch: 'Central', Books: 4820, Audiobooks: 1310, Films: 960 },
  { Branch: 'Harbour', Books: 2150, Audiobooks: 740, Films: 1085 },
  { Branch: 'Northgate', Books: 1390, Audiobooks: 415, Films: 620 },
];
const colours = { Books: '#6d28d9', Audiobooks: '#d96b26', Films: '#136c35' };
const names = Object.keys(colours);
const max = Math.max(...rows.flatMap((r) => names.map((n) => r[n])));

const add = (parent, tag, text = '') => {
  const el = parent.appendChild(document.createElement(tag));
  el.textContent = text;
  return el;
};

const chart = document.getElementById('chart');
for (const r of rows) {
  add(chart, 'h3', r.Branch);
  for (const n of names) {
    const row = add(chart, 'div');
    row.className = 'row';
    add(row, 'span', n);
    const bar = add(add(row, 'div'), 'div');
    bar.className = 'bar';
    bar.style.width = `${(r[n] / max) * 100}%`;
    bar.style.background = colours[n];
    add(row, 'span', r[n].toLocaleString());
  }
}
```

The largest value is Central's 4,820 books, so that bar fills its track. Harbour's 2,150 books come out at 44.6% and Northgate's 415 audiobooks at 8.6%. Every bar shares the same maximum, so you can compare any two of them. If you worked out a maximum per branch instead, all three branches would seem to lend the same number of books.

The names and values are ordinary text, so a screen reader can read them, and `toLocaleString()` puts the thousands separator back in the visitor's own format.

## FAQ

### Can I convert an Excel file directly?

No, the converter reads CSV text. Export the sheet as CSV first, or copy the cells, paste them in and set **Delimiter** to Tab.

### What happens to empty cells?

An empty cell becomes an empty string, `""`. In the script above, that gives a bar with no width and no number beside it. If the figure is missing rather than zero, say so in the row, because readers can't tell the two apart.

### Why is the first palette colour slightly different from my brand colour?

The generator converts the base colour to HSL with whole numbers and back again, which can shift the red, green or blue value a little. Here `#6d28d9` became `#6b26d9`. Use your original HEX for the brand colour and take only the other hues from the palette.

### Is a contrast check enough for chart colours?

No. It compares one colour with the background, so it can't tell you whether two bars look alike. Check the whole set in the simulator as well, and label the bars so that nobody has to rely on colour.

You can find more tools for this kind of work in [color tools](/online-tool/color-tools) and [developer tools](/online-tool/developer-tools).
