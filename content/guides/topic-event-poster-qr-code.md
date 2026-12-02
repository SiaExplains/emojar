---
slug: make-an-event-poster-with-a-trackable-qr-code
title: Make a Printed Event Poster With a Trackable QR Code
description: "Tag a sign-up link with UTM codes, turn it into a QR code that prints sharp, add a headline to a photo, check its print DPI and test a black-and-white copy."
tags: [Printing, Marketing, Images, How-to]
---

To make an event poster with a QR code you can track, tag the sign-up link with UTM parameters, turn that tagged link into a static QR code saved as SVG, and test-scan it before printing. Then check that your photo has enough pixels for the poster size and see how the page looks on a black-and-white copier. Emojar has a free tool for each step: the UTM Link Builder, the QR Code Generator, the QR Code Scanner, Add Text to Image, the DPI & Print Size Calculator and Grayscale PDF. They run in your browser, so your photo and PDF are never uploaded.

The example follows Priya, who is organising a charity 5K fun run on Saturday 13 March 2027. She wants A3 posters in the town library and in a café, each with a QR code that opens the sign-up page at example.org/fun-run. Afterwards she wants to know which poster brought in more sign-ups.

## How do I track how many people scan a poster's QR code?

A QR code only holds text, so it can't count scans by itself. What you can count is visits to the page it opens. UTM tags are how analytics tools such as Google Analytics tell those visits apart from people who typed the address or came from social media.

Priya opens the [UTM Link Builder](/online-tool/developer-tools/utm-builder) and pastes `https://example.org/fun-run` into **Website URL**. She fills in the three required fields:

- **Campaign source:** poster
- **Campaign medium:** print
- **Campaign name:** fun_run_2027

**Campaign content** is optional. It's for telling apart links in the same campaign, which fits her library-or-café question. She types `library`, and the box under **Your campaign URL** reads:

`https://example.org/fun-run?utm_source=poster&utm_medium=print&utm_campaign=fun_run_2027&utm_content=library`

She clicks **Copy URL**, keeps the link in a note, then changes **Campaign content** to `cafe` for the second poster's link. She keeps every value lowercase, because most analytics tools treat "Print" and "print" as two different mediums, and the builder warns you if a value contains capital letters or spaces. The link is put together with the browser's URL API, and the tool never visits the page.

## Which QR code settings work best for a printed poster?

In the [QR Code Generator](/online-tool/security-generators/qr-code-generator), Priya leaves **Content type** on Website / link and pastes the library URL into **URL**. If you leave out `https://`, the generator adds it for you. The code redraws as you type.

Under **Design & size** she checks three settings:

- **Error correction:** High (30%), the option labelled for logos and print. A code at this level can still be read if part of it gets scuffed or folded. The trade-off is a denser pattern.
- **Quiet zone (margin):** she keeps the default of 2 or goes higher. The blank border helps phone cameras find the code, so don't crop it off in your layout.
- **Foreground** and **Background:** she keeps the default near-black on white.

Then she clicks **⬇ SVG**. The tool's own advice for print is SVG because it's a vector format and stays sharp at any size, while PNG tops out at the 1024 px end of the **Size** slider. The link is stored in the code itself, with no redirect through someone else's server, so the code won't expire after the event. She repeats this for the café link.

## How do I check the QR code works before printing?

Open the [QR Code Scanner](/online-tool/security-generators/qr-code-scanner) and take a screenshot of the finished code (or later, of the whole poster). Drop it on **Or choose an image / screenshot with a QR code**, or click **📷 Start camera** and hold your phone up to the screen. The decoded text appears as soon as the code is found.

Priya reads the result all the way to the end and checks that it says `utm_content=library` on one file and `utm_content=cafe` on the other. If you get "No QR code was found in this image", make sure the whole code and its quiet zone are in the screenshot.

## How do I add a headline to the poster photo?

Priya has a photo from last year's run, taken on her phone at 3024 × 4032 pixels. In [Add Text to Image](/online-tool/image-tools/add-text-to-image) she uploads it and types two lines into the text box, pressing Enter between them:

```
Riverside 5K Fun Run
Sat 13 March · 9am
```

The text starts in white, bold, with an outline turned on, which keeps it readable over sky or trees. She picks Impact from the font list (the others are Sans-serif, Serif, Monospace and Handwriting) and clicks the top-middle square in the nine-position grid. **Size** is a percentage of the image width, and the default of 8% sets the font at about 242 px on a photo 3,024 px wide. If the photo fills the width of an A3 sheet, that's roughly 24 mm. She clicks **⬇ Download image**. A JPG comes back as a JPG saved at 92% quality, and a PNG would stay lossless.

## Is my photo sharp enough to print at A3?

To find out, Priya opens the [DPI & Print Size Calculator](/online-tool/image-tools/dpi-calculator) and sets **Calculate** to "DPI from pixels and print size", enters 3024 and 4032 for the image width and height, and enters 297 by 420 for the print width and height with **Unit** on Millimetres (mm), which is A3.

The result:

- **Effective resolution:** 244 DPI
- **Horizontal × vertical:** 258.6 × 243.8 DPI
- **Quality guide:** Good — fine for most prints held in the hand.

A note under the result says the image and the print have different shapes, so the photo will be cropped or have borders, and the lower value is the one that counts. Her photo is 3:4 and A3 is about 1:1.41. That's fine for her layout, since the photo sits in the top part of the sheet and the QR code and details go underneath.

To work it the other way, choose "Pixels needed for a print size". A3 at 150 DPI, the lower end of what the tool's guide calls fine for posters seen from a metre or more, needs 1,754 × 2,481 px. At 300 DPI it's 3,508 × 4,961 px, more than her phone photo has, which is fine for a poster on a wall.

## Will the poster still work on a black-and-white copier?

The library will run off extra copies on its mono copier, so Priya lays out the photo, the QR code and the details in her word processor, exports a PDF and opens it in [Grayscale PDF](/online-tool/pdf-tools/grayscale-pdf).

**Grayscale** keeps text selectable, but **Black & white** is closer to what a photocopier produces: every page becomes a pure black-and-white image. She picks Black & white, sets **Resolution** to 300 DPI (sharpest), leaves **Automatic threshold** ticked and clicks **Convert to black & white**. If the photo turns into a dark blob, untick Automatic threshold and move the **Threshold (higher = darker)** slider down.

She screenshots the converted page and runs it through the QR Code Scanner again to make sure it still decodes to the library link.

## FAQ

### Do QR codes from the Emojar generator expire?

No. They are static codes with your link stored directly in the pattern, so they keep working as long as the page they point to exists. There is no redirect service in between that could be switched off.

### Should I use different UTM tags for each poster location?

Keep source, medium and campaign the same for every poster and change only utm_content, for example library and cafe. Your analytics report then groups all posters under one campaign and still shows which location sent each visit.

### Is PNG or SVG better for a printed QR code?

SVG. It is a vector format, so it stays sharp however large you print it. The PNG download is limited to the Size slider's range of 128 to 1024 pixels.

### What DPI do I need for a poster?

The DPI calculator's guide treats 150 to 200 DPI as fine for posters seen from a metre or more and 300 DPI as sharp up close. Use "Pixels needed for a print size" to see how many pixels that means for your sheet.

For more tools, see [Image Tools](/online-tool/image-tools), [PDF Tools](/online-tool/pdf-tools) and [Security & Generators](/online-tool/security-generators).
