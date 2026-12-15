---
slug: make-favicon-and-share-image-for-new-website
title: Make a Favicon, Logo PNG and Link Preview Image for a New Website
description: Export an SVG logo as PNG, pick its exact colour, build a favicon package and a 1200 × 630 share image, then write the meta tags in your browser.
tags: [Web design, SEO, Images, How-to]
---

To give a new website its icon and link preview, start from the SVG logo. Export it as a PNG with [SVG to PNG](/online-tool/image-tools/svg-to-png), read the exact brand colour off that PNG with the [Color Picker](/online-tool/color-tools/color-picker), and drop the square logo mark into the [Favicon Generator](/online-tool/image-tools/favicon-generator) for favicon.ico, the Apple and Android icons and a web app manifest. Crop a photo to 1200 × 630 in the [Social Media Image Resizer](/online-tool/image-tools/social-media-image-resizer), then write the tags Google, Facebook, LinkedIn and X read with the [Meta Tag & Open Graph Generator](/online-tool/developer-tools/meta-tag-generator). The image tools work in your browser, so the logo and photos are not uploaded anywhere.

The example is Crumb & Co, a small sourdough bakery in Leeds launching its first website. Its designer sent `wordmark.svg`, the name set in a wide 600 × 200 box, and `mark.svg`, a round bun symbol on its own. There's also a 4032 × 3024 JPG of the counter, taken on a phone.

## How do you get a PNG of an SVG logo?

Email signatures, ordering platforms and the printer making the menu boards often won't take an SVG. Add `wordmark.svg` to SVG to PNG and set **SVG output width**. It starts at 1024 px and goes from 16 to 8192. The height follows the SVG's proportions, so the 600 × 200 wordmark comes out at 1024 px wide and about 341 px tall. Transparent areas stay transparent.

Pick a width two or three times the size the logo will be shown at so it stays crisp on high-density screens: a wordmark shown 300 px wide in an email header needs a 900 px export. You can add several SVGs at once, and the button then reads **Convert 2 files to PNG**.

Browsers don't load external fonts or images that an SVG points to when they turn it into pixels, so a wordmark that references a web font may come out in a fallback typeface. If that happens, ask the designer for a version with the text converted to outlines.

## How do you find the exact brand colour?

The designer only said "bottle green". Open the Color Picker, go to **Pick a color from an image**, upload the wordmark PNG you just made and click on a letter. The tool reads that pixel and lists it as HEX, RGB, HSL, HSV and CMYK. For Crumb & Co the letters come out as `#2f6b4f`, which is `rgb(47, 107, 79)`.

Click well inside a letter, because edge pixels are blended with the background and give a lighter green. In Chrome and Edge there is also a **💧 Pick from screen** button that samples anything on your screen, the designer's PDF included. Firefox and Safari don't support the EyeDropper API it relies on, so the button is missing there, while picking from an uploaded image works in every browser. Keep `#2f6b4f` handy for the favicon settings.

## How do you make a complete favicon set?

Drop `mark.svg` into the Favicon Generator. It accepts SVG directly and renders it at 1024 px before scaling down. Use the mark rather than the wordmark, since lettering turns into a smudge at 16 × 16 pixels and a simple symbol or single letter holds up far better.

Previews appear at 16, 32 and 48 px, plus the 180 px Apple icon and a mock browser tab. The options on the right:

- **Fit**: **Show the whole image** keeps the round bun uncropped. **Crop to fill the square** suits photos.
- **Padding**: 0 to 25%. About 10% keeps the bun off the edges.
- **Transparent background**: leave it on for tabs in light and dark themes.
- **Background**: set it to `#2f6b4f`. While transparency is on, this colour is used only for the Apple icon, because iOS fills transparent parts of touch icons with black.
- **Rounded corners**: 0 to 50%, where 50% makes a circle. It doesn't affect the Apple icon, since iOS rounds those corners itself.

Type `Crumb & Co` as the **Site name (for the web app manifest)** and `#2f6b4f` as the **Theme colour**. Click **⬇ Download favicon package (ZIP)**. Inside `favicon-package.zip` you get `favicon.ico` with 16, 32 and 48 px images in one file, `favicon-16x16.png`, `favicon-32x32.png`, the 180 px `apple-touch-icon.png`, `android-chrome-192x192.png` and `android-chrome-512x512.png`, `site.webmanifest`, and `favicon-html.txt`. Copy the files to the site's root folder and paste the HTML from that text file (it's also shown under the buttons) into the page's `<head>`. **⬇ favicon.ico only** downloads just the ICO.

## What size should the link preview image be?

Paste the bakery's address into WhatsApp, Slack or LinkedIn and the app shows a card with a picture. The Meta Tag & Open Graph Generator recommends 1200 × 630 pixels, a 1.91:1 shape, kept under about 5 MB.

The 4:3 counter photo needs cropping. In the Social Media Image Resizer choose **Facebook** as the platform and **Feed post / link image — 1200 × 630** as the size. Keep **How to fit** on **Crop to fill (drag to position)**, upload the photo and drag the loaves and sign into frame. **Zoom** goes from 100% to 500%. The photo is far bigger than 1200 × 630, so you won't see the warning about enlarged, soft images. Click **⬇ Download 1200 × 630**; a JPG comes back as a JPG and a PNG as a PNG.

LinkedIn has its own **Post / link image** preset at 1200 × 627, though one 1200 × 630 file serves every network the share tags cover. To put the logo on a plain colour instead, use **Fit whole image, solid background**. It scales the image until it touches the nearest edges, so leave empty space around the logo first. Upload the result to the site, for example as `/images/share.jpg`.

## Which meta tags do you need?

In the Meta Tag & Open Graph Generator, Crumb & Co fills in:

- **Page title**: `Crumb & Co – Sourdough and Pastries in Leeds`, 44 characters. The counter turns amber past 60 and says "will be cut off" past 70.
- **Description**: 155 characters, exactly the target, about ordering a loaf by 8pm and collecting it the next morning. Past 170 it will be cut off.
- **Page URL**: the full home page address. Leave **Add a canonical link for the page URL** ticked.
- **Image URL (1200 × 630 recommended)**: the full `https://` address of `share.jpg`, since the previews only show http or https links.
- **X / Twitter card**: **Large image**, so the photo spans the card.

The previews show a Google result and Facebook and X link cards. The `&` in the name becomes `&amp;` in the output, so it can't break the markup.

The favicon HTML already contains a `theme-color` meta tag, and the generator adds a second one if its **Theme colour (mobile browser bar)** field has a value. That field opens with `#4f46e5` filled in, so empty it or delete one of the two tags after pasting the HTML into the `<head>` next to the favicon lines.

## FAQ

### Can I use one image for Facebook, LinkedIn, WhatsApp and X?

Yes. The generator puts the same image in the Open Graph tags, which Facebook, LinkedIn, WhatsApp, Slack and Discord read, and in the X tags.

### Why does my favicon still show the old icon?

Browsers cache favicons. Check that `favicon.ico` is in the root folder and the `<head>` lines point to it, then try a private window. Platforms cache link previews too, so after changing the tags use their sharing debuggers to refresh them.

### Do I need the meta keywords tag?

No. Google has ignored it for years, so the generator leaves it out.

### Can I start the favicon from a PNG or JPG instead of an SVG?

Yes. Any image works, and a square of 512 × 512 px or larger gives the sharpest result.

More image tools are in [Image Tools](/online-tool/image-tools), colour helpers in [Color Tools](/online-tool/color-tools), and SEO generators in [Developer Tools](/online-tool/developer-tools).
