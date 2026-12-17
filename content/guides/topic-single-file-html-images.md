---
slug: embed-images-in-a-single-html-file
title: Embed Images in a Single HTML File With Base64 Data URIs
description: Make one HTML file that shows its logo, photo and icons offline. Shrink the images, turn them into Base64 data URIs, tidy the markup and check each one.
tags: [HTML, Images, Base64, How-to]
---

To make an HTML file that shows its images with no internet and no folder of extra files, put each image inside the HTML as a Base64 data URI. You convert the image file to text that starts with `data:image/png;base64,` and paste that text where the file path would go, in an `<img src="…">` or a CSS `url(…)`. Keep the images small first, because Base64 makes them about 33% larger. On Emojar that takes four tools, plus a fifth to check the result. The image tools read your files in the browser without uploading them.

The steps below follow one file from start to finish.

## What are we building?

Lena runs a hiking club. She has written `spring-walks.html`, a one-page programme with the dates, meeting points and kit list. She wants to email it as an attachment and copy it onto the old laptop in the trailhead hut, where there's no signal. The page uses three images:

- `logo.png`, the club logo, 6,000 bytes
- `hut.jpg`, a header photo of the hut, already cut down to 1200 pixels wide
- a small mountain icon that she copied as SVG code from her design file

If the page links them the normal way, with `src="logo.png"`, the images go missing as soon as the HTML file is sent on without its folder. As data URIs they are part of the file.

## How do you make a photo small enough to embed?

Start with the photo, since it's the heaviest of the three. Open the [Image Converter](/online-tool/image-tools/image-converter) and drop `hut.jpg` into the box. Under **Convert to**, pick **WebP — smallest, modern**. A **Quality** slider appears for JPG and WebP output. It starts at 90% and goes from 10% to 100%. Lena moves it down to 70% and clicks **Convert 1 file to WebP**.

The result line shows the new size next to the old one, in the form "(was …, −…%)", so you can see how much you saved. If the photo is still large, lower the quality and convert again. The converter re-encodes the image and leaves its width and height alone, so a photo that is too wide needs resizing before this step.

The size matters because the next tool shows an amber warning for any image over 100 KB: "This image is over 100 KB. Inlining it as Base64 will make your HTML or CSS noticeably heavier." A header photo over that limit still works, though every kilobyte left in it adds about a third more to the HTML file.

## How do you turn an image into a data URI?

Open [Image to Base64](/online-tool/image-tools/image-to-base64) and choose the logo. It takes images up to 20 MB, and the box lists PNG, JPG, GIF, WebP, SVG and ICO. Once the file is read, a line under the thumbnail gives the before and after sizes. For Lena's logo it reads:

`logo.png · 5.9 KB → 7.8 KB as Base64`

Base64 turns every 3 bytes into 4 characters, so 6,000 bytes become 8,000 characters. The tool counts in units of 1,024, which gives 5.9 KB and 7.8 KB.

Below that are four boxes, each with its own **Copy** button:

- **Data URI**: the full `data:image/png;base64,…` string
- **Base64 only**: the same text without the `data:` prefix
- **HTML <img>**: a ready-made `<img src="data:…" alt="" />` tag
- **CSS background**: a `background-image: url("data:…");` line

Lena copies the **HTML <img>** snippet into the page header and fills in the empty `alt` with "Peak Walkers logo". Then she clicks **Choose another**, picks `hut.webp`, and copies the **CSS background** line into the `header` rule of her stylesheet, so the photo sits behind the title.

## What about an SVG icon you only have as code?

Lena has the icon only as 116 characters of markup:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3 20l6-10 4 6 2-3 6 7z" fill="#2f6b3a"/></svg>
```

Paste it into the [Base64 Encoder](/online-tool/developer-tools/base64-encoder). It encodes as you type, with no button to press, and handles UTF-8, so accented letters inside a `<title>` won't break. The output is 156 characters long and starts with `PHN2ZyB4bWxucz0i`. Leave **URL-safe (Base64URL)** unticked. That option swaps `+` and `/` for `-` and `_` and drops the `=` padding, which suits URLs and JWTs, while a data URI expects plain Base64.

The encoder gives you only the Base64 part, so type the prefix yourself:

```css
li::before {
  content: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0i…");
}
```

If you do have the icon saved as an `.svg` file, Image to Base64 accepts it too and writes the prefix for you.

## How do you keep the HTML readable afterwards?

After three pastes, Lena's file has lines thousands of characters long, and the structure is hard to follow. Paste the whole page into the [HTML Formatter](/online-tool/developer-tools/html-formatter), pick an **Indent** of 2 spaces, 4 spaces or Tab, and click **Format HTML** (or press Ctrl/⌘ + Enter). It runs Prettier in the browser, and it formats the CSS inside the `<style>` tag as well.

Prettier leaves each data string whole, so every image still sits on one long line. The `<img>` tag gets one attribute per line, so `alt="Peak Walkers logo"` sits on its own line under the long `src`, and the CSS rules are indented properly. You can copy the result or download it as `output.html`, then rename it back to `spring-walks.html`.

## How can you check that an embedded image is intact?

A data URI that lost a few characters while being copied usually shows up as a broken image icon, and in a long line that's hard to spot by eye. To test one, copy everything between the quotes and paste it into [Base64 to Image](/online-tool/image-tools/base64-to-image). The **Base64 string or data URI** box accepts the string with or without the `data:` prefix and ignores line breaks.

The tool decodes the text and reads the first bytes to identify PNG, JPG, GIF, WebP, BMP, ICO or SVG. For the logo it shows the picture on a checkerboard, which makes transparent areas visible, and the line **Detected: PNG · 5.9 KB**, the same size the logo had before encoding. Characters that aren't Base64 give an "Invalid Base64" error. If the decoded bytes don't look like any image, the message says so and asks you to check that the text is complete.

The same tool works in reverse when you need the files back. Lena can paste any of the strings later and click **Download .png** (or .webp, .svg and so on) to get a normal image file, saved as `image.png`.

Before copying the file to the USB stick, she opens `spring-walks.html` with the Wi-Fi switched off and checks that the logo, the hut and the mountain bullets all show.

## FAQ

### Do Base64 images work when the HTML file is opened offline?

Yes. The image data is part of the HTML file itself, so the browser has nothing to fetch, which is what you want for a page on a USB stick or in an email attachment.

### How much bigger does an image get as Base64?

About 33% bigger. Every 3 bytes become 4 characters, so a 6,000-byte logo turns into 8,000 characters of text.

### Should I embed every image on a website this way?

Usually not. Embedded images make the HTML or CSS larger, and the browser can't cache them separately. They suit small icons and pages that must work as a single file.

### Is Base64 a way to hide or protect an image?

No. It's an encoding, not encryption, and anyone can decode it, for example with Base64 to Image.

More converters are in [Image Tools](/online-tool/image-tools), and the encoders and formatters are in [Developer Tools](/online-tool/developer-tools).
