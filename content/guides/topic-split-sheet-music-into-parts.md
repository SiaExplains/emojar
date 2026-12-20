---
slug: split-sheet-music-pdf-into-parts
title: Split a Scanned Sheet Music PDF Into Parts for Each Player
description: Turn one messy scan of ensemble parts into a clean PDF for each player. Fix sideways pages, swap pages in the wrong order, split by part and lay out repeats.
tags: [PDF, Music, Scanning, How-to]
---

To split a scanned sheet music PDF into parts, turn the sideways pages upright, put the pages in order, and then cut the file with one page range per instrument, such as `2-4; 5-7; 8-10`. You get a separate PDF for each player from a single scan. Do the splitting last, so you only fix the file once and the page numbers you type are the final ones.

Lena runs an amateur wind quintet. She has the paper parts for a piece she's allowed to copy for her group, and she fed the whole pile through an office scanner. The result is `quintet-scan.pdf`, 16 A4 pages with a few problems:

| Scan page | What's on it | Problem |
| --- | --- | --- |
| 1 | Cover | |
| 2-4 | Flute | |
| 5-7 | Oboe | Page 6 is upside down |
| 8 | Blank back of a sheet | Not needed |
| 9-11 | Clarinet | Pages 10 and 11 are swapped |
| 12-13 | Horn | Both lie on their side |
| 14-16 | Bassoon | Page 14 is slightly crooked |

All the tools below run in your browser, and your files aren't uploaded.

## How do you turn sideways and upside-down pages?

Open [Rotate PDF](/online-tool/pdf-tools/rotate-pdf) and choose the scan. The horn pages lean to the left, with the top of the music at the left edge, so they need a quarter turn to the right. Type `12-13` into **Pages to rotate**, leave **Rotation** on **90° clockwise** and click **Rotate pages**. The result is `quintet-scan-rotated.pdf`, with the note "2 pages rotated".

Each run applies one angle, so the upside-down oboe page needs a second one. Click **Choose another PDF**, load the file you just downloaded, type `6` and pick **180°**. If you load the original scan here by mistake, the horn pages will be sideways again.

Rotating a PDF page only changes its orientation setting, so thin stems and ledger lines look the same as they did in the scan.

## How do you fix pages that were scanned in the wrong order?

Load the second file into [Reorder PDF Pages](/online-tool/pdf-tools/reorder-pdf-pages). It shows a thumbnail of each page (up to the first 200), with a caption such as "10. page 10": the position first, then the page number in the file you loaded.

Two clicks fix Lena's scan. The **→** under page 10 moves it one place later, so it trades places with page 11. The **✕** under page 8 takes out the blank. If you remove the wrong page, **Reset** brings back every page in the original order, and you start the moves again.

Thumbnails are small, so check any page you're unsure about in your normal PDF viewer before you move it. Printed page numbers and bar numbers at the start of a line will tell you which page comes first.

Click **Save new order**. The note says "15 pages". Lena renames the download to `quintet-fixed.pdf`, because after three steps the name has become long.

## How do you split the PDF into one file per instrument?

Removing the blank page moved everything after it up by one. The final page numbers are:

| Part | Pages in the fixed file |
| --- | --- |
| Flute | 2-4 |
| Oboe | 5-7 |
| Clarinet | 8-10 |
| Horn | 11-12 |
| Bassoon | 13-15 |

In [Split PDF](/online-tool/pdf-tools/split-pdf), load `quintet-fixed.pdf` and change **Split** from **Every N pages** to **By custom ranges**. In the box labelled **Ranges (separate files with ;)**, type:

```text
2-4; 5-7; 8-10; 11-12; 13-15
```

The semicolon starts a new file. A comma would add pages to the same file, which helps when one player needs pages from two places, as in `2-4, 13`. The cover isn't in any range, so it's left out.

Click **Split PDF** and five files appear, from `quintet-fixed-pages-2-4.pdf` to `quintet-fixed-pages-13-15.pdf`. **🗜️ Download ZIP** saves them together. Rename each one after its instrument before you send it, since "pages-8-10" won't mean much to the clarinettist.

**Every N pages** only works if every part has the same length. Here the horn part has two pages and the others have three, so it would cut in the wrong places.

## How do you lay out a part with a repeat back to page 1?

The oboe part ends with a "da capo", which sends the player from the bottom of page 3 back to the top of page 1. On a tablet that means swiping back twice in the middle of the piece.

[Extract PDF Pages](/online-tool/pdf-tools/extract-pdf-pages) can put a second copy of page 1 at the end. Load the three-page oboe file, replace the text in **Pages to keep** with `1-3, 1` and click **Extract pages**. The new PDF has four pages, in the order 1, 2, 3, 1, and the player only ever swipes forward.

The same box can make a file for the first rehearsal. With `quintet-fixed.pdf` loaded, `2, 5, 8, 11, 13` gives a five-page PDF with the first page of every part.

## How do you send one page as a picture?

The bassoonist wants page 1 of their part as an image for a practice app. Open [PDF to PNG](/online-tool/pdf-tools/pdf-to-png), load the bassoon PDF, type `1` in **Pages** and choose a **Resolution**. For an A4 page the sizes are:

| Resolution | Image size |
| --- | --- |
| 72 DPI | 595 × 841 px |
| 96 DPI | 793 × 1122 px |
| 150 DPI (recommended) | 1240 × 1753 px |
| 300 DPI (print) | 2480 × 3507 px |

150 DPI is enough for reading on a phone or tablet. Lena picks 300 DPI because she wants to straighten this page, and turning an image by a small angle softens it a little. A higher setting can't add detail that the scanner didn't catch.

After **Convert to PNG**, she adds the image to the [Image Rotator](/online-tool/image-tools/image-rotator). The staves climb about 2° from left to right, so she types `2` as the **Custom angle**. Positive numbers turn the page clockwise, and the preview shows the result. **Rotate 1 image** makes a PNG of 2601 × 3591 px. The canvas grows so that no corner is cut off, and the new corners are transparent.

Rotate PDF works in quarter turns and can't straighten a 2° tilt. If a whole part is crooked, scanning it again is quicker.

## What should you check before you send the parts?

Open all five files and count the pages: 3, 3, 3, 2 and 3 for Lena's quintet. Then read the bar numbers across each page turn, because two swapped pages are easy to miss in a thumbnail. Keep `quintet-fixed.pdf` as well. If someone loses a part, you can extract it again with the same range.

## FAQ

### Can I split a PDF into parts with different numbers of pages?

Yes. Choose **By custom ranges** in Split PDF and separate the files with semicolons, for example `1-3; 4-5; 6-9`. Each range becomes its own PDF and can be any length.

### Does rotating or splitting make the sheet music blurry?

No. Both tools keep the page content as it is, so the scan has the same quality as before. Only converting a page to an image, or turning that image by a small angle, redraws it.

### Why does the tool say my sheet music PDF is password-protected?

The PDF is encrypted, and the page tools can't open encrypted files. If you have the password and are allowed to change the file, remove the password first with [Unlock PDF](/online-tool/pdf-tools/unlock-pdf).

### Can I use one page twice in the same PDF?

Yes, in Extract PDF Pages. Type the page number again where you want the copy, as in `1-3, 1`. Split PDF and Rotate PDF ignore repeated numbers.

The rest of the page tools are in [PDF Tools](/online-tool/pdf-tools), and more ways to fix a picture are in [Image Tools](/online-tool/image-tools).
