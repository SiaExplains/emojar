---
slug: format-an-instagram-caption-with-bold-text-and-blank-lines
title: 'Format an Instagram Caption: Bold Text, Blank Lines and Symbols'
description: Add a bold headline, keep blank lines from collapsing, line up a menu with check marks and arrows, flip a sign-off upside down, then check the length.
tags: [Text, Social Media, Unicode, How-to]
---

Instagram has no bold button and no font menu, so to format a caption you paste in Unicode characters that look styled. A bold headline comes from the Mathematical Bold letters, a blank line that stays put comes from an invisible character such as Braille Pattern Blank, and ticks and arrows are ordinary text symbols. Emojar's Fancy Text Generator, Invisible Character, Special Characters and Upside Down Text Generator give you each piece to copy, and the Character Counter checks the finished caption against the 2,200-character caption limit. All five run in your browser, and nothing you type is sent anywhere.

The example here is Noor, who bakes from home and takes orders through Instagram. Every Monday she posts the week's menu. She wants a bold title, a gap under it, a short list with prices, one price crossed out because it's on offer, and a friendly sign-off. This is where she ends up:

```
𝐖𝐢𝐧𝐭𝐞𝐫 𝐌𝐞𝐧𝐮
⠀
✓ Cinnamon buns £̶4̶ £3.50
✓ Rye sourdough £6
⠀
→ Order by Friday, collect Saturday
uoos noʎ ǝǝs
```

Each line that looks empty holds one Braille Pattern Blank character.

## How do I make bold text in an Instagram caption?

Open the [Fancy Text Generator](/online-tool/text-tools/fancy-text-generator) and type `Winter Menu` into **Your text**. The tool lists more than 20 styles under it, and each one updates as you type: Bold, Italic, Bold italic, Sans bold, Script, Fraktur (gothic), Double-struck, Monospace, Circled, Squared, Full width (vaporwave), Small caps, Upside down and a few more. Noor clicks **Copy** next to Bold and gets `𝐖𝐢𝐧𝐭𝐞𝐫 𝐌𝐞𝐧𝐮`.

No font is involved. Each letter is replaced by a separate Unicode character, so "𝐖" is the character Mathematical Bold Capital W, and that's why the style survives pasting into an app that won't let you change fonts. The downside is that screen readers may read the letters one by one or skip them, and a phone without the right font shows boxes. Bold, italic and script are the styles supported most widely.

So Noor keeps the bold to the two-word title. The items, prices and collection day stay in plain text, where anyone can read them and Instagram search can find them.

## How do I cross out the old price?

The same page has a Strikethrough style near the bottom of the list. Noor types `£4` into the box and copies the Strikethrough line, which gives `£̶4̶`. Then she types the new price after it in plain text.

Strikethrough works differently from Bold: the letters stay the same and a combining mark (U+0336) is added after each character that isn't a space. That makes struck-out text count as longer than it looks.

## How do I add a blank line that won't disappear?

Instagram and some other apps can collapse empty lines or trim spaces at the start of a line, so a gap you typed in your notes app may be gone after you post. To keep the gap, put a character that draws nothing on that line.

On [Invisible Character](/online-tool/text-tools/invisible-character), the **Copy an invisible character** list describes Braille Pattern Blank (U+2800) as looking like a space without being trimmed, and suggests it for blank messages and bios. Noor clicks **Copy** next to it and pastes it onto its own line under the title and again above the order line.

To get several at once, use the **Blank text generator** section on the same page. Choose a **Character**, set **How many** (anything from 1 to 1,000), and the button changes to read **Copy 5 blank**, for example. The [Blank Text Generator](/online-tool/text-tools/invisible-character/blank-text-generator) page opens with Braille Pattern Blank already selected.

If one character gets stripped, try another from the list. Hangul Filler and Halfwidth Hangul Filler are the alternatives the tool suggests.

## Where do I get check marks and arrows to copy?

For the menu items, Noor opens [Check Mark Symbols](/online-tool/text-tools/special-characters/check-mark-symbols), which shows the Check marks & crosses group of [Special Characters & Symbols](/online-tool/text-tools/special-characters). Clicking a symbol copies it and also drops it into the tray at the top of the page. She clicks ✓, then switches to [Arrow Symbols](/online-tool/text-tools/special-characters/arrow-symbols) and clicks → for the order line. With both in the tray, **Copy all** puts them on the clipboard together, so she only has to paste once.

The search box under **Search symbols** takes names such as "check", "arrow" or "euro", and also code points like U+2713. Clicking a symbol shows its code point, HTML entity and CSS escape, which is useful if you later put the same menu on a website.

These marks are plain text, so they take the colour of the caption. For a colourful ✅ or a 🥐 next to the title, use the [emoji search](/emoji) instead.

## How do I write text upside down?

The sign-off is a small joke for followers who turn their phone around. In the [Upside Down Text Generator](/online-tool/text-tools/upside-down-text), Noor types `see you soon` and leaves the mode on Upside down. The output is `uoos noʎ ǝǝs`. The order of the letters is reversed and each one is swapped for a look-alike (ʎ for y, ǝ for e, n for u), so it reads correctly after a 180° turn. Letters such as o and s, which look the same either way up, are left alone.

The other two modes are Mirror, which flips each line left to right, and Upside-down letters with normal order, which gives `sǝǝ ʎon soou`. Pasting flipped text back in with Upside down selected turns it the right way up again.

Screen readers read these look-alike characters by their real names. Keep the upside-down line as an extra and put the real message ("collect Saturday") in plain words.

## Is my caption under the character limit?

Noor pastes the whole caption into the [Character Counter](/online-tool/text-tools/character-counter). It reports 110 **Characters**, 89 **Without spaces**, 18 **Words** and 7 lines. Under **Common limits**, the Instagram caption line reads 110 / 2,200. If she went past a limit, that line would turn red and say "over limit".

The counter counts Unicode code points, and that explains two of its numbers:

- The bold title counts as 11 characters, the same as plain `Winter Menu`, even though each bold letter is stored as two UTF-16 code units.
- The struck-out `£̶4̶` counts as 4, because each of the two characters carries its own combining mark.

Other apps may count these characters differently, so leave some room if you're close to a limit. Text-message limits are the usual example. A Braille Pattern Blank counts as a character too, so it shows up in **Without spaces**.

## How do I find the invisible characters again later?

Next Monday, Noor copies last week's caption to reuse it and wants to know where the hidden characters are. She pastes it into **Paste text to check** at the bottom of Invisible Character. The tool reports "Found 2 hidden characters", lists them as 2× Braille Pattern Blank U+2800, and highlights each one in the text.

The **Clean text** box under that shows the caption with them removed. That's the version to use when copying the menu into an email or a website, where blank lines work normally. The detector keeps the zero width joiners that hold emoji such as 👩‍💻 together, so cleaning doesn't break combined emoji.

## FAQ

### Is fancy text a real font?

No. Each letter is replaced by a separate Unicode character that looks styled, such as Mathematical Bold Capital A (U+1D400). That's why it pastes into apps with no font menu, and also why some devices show boxes in its place.

### Why did my invisible character disappear after posting?

Some apps strip particular blank characters. Go back to Invisible Character and try another one from the list. Hangul Filler, Braille Pattern Blank and Halfwidth Hangul Filler are the ones the tool suggests as alternatives.

### Does the Character Counter count bold letters as two characters?

No. It counts Unicode code points, so a bold letter counts as one. Strikethrough and underline styles add a combining mark to each character, so those count as two per character.

### Can screen readers read fancy or upside-down text?

Not reliably. They may read look-alike characters by their real names or skip them. Use styled text for short accents like a title and keep prices, dates and instructions in plain text.

More tools for working with text are in [Text Tools](/online-tool/text-tools).
