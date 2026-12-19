---
slug: make-iron-on-t-shirt-transfers
title: 'Iron-On T-Shirt Transfers: Mirror, Size and Print a Logo'
description: Turn a scanned logo into an iron-on T-shirt transfer. Pick shirt sizes, remove the paper background, mirror the image and print it at the right width.
tags: [Images, Printing, Crafts, How-to]
---

To make an iron-on transfer for a light T-shirt, remove the background from your design, flip it horizontally so it reads backwards, put it on an A4 or Letter page and print it on transfer paper at the width you measured on the shirt. The iron turns the sheet face down, so a mirrored print comes out the right way round on the fabric. It's easy to forget the mirror step, or to let the printer choose the size.

The six Emojar tools used here are free and run in your browser. The image tools don't upload your files.

Amara runs a choir of 14 and wants matching white T-shirts for a concert. The logo is a dark blue drawing with the choir's name under it, scanned from paper as `choir-logo.jpg`, 2000 × 1600 pixels.

## Which shirt sizes should you order?

Ask everyone for a chest or bust measurement in centimetres, because an "M" varies between brands. Open the [Clothing Size Converter](/online-tool/unit-converters/clothing-size-converter), choose **Women’s dresses & tops** or **Men’s suits & jackets**, and type the number into the measurement box. The unit can be cm or in.

Three answers from Amara's list:

| Chart | Measurement | Closest size |
| --- | --- | --- |
| Women’s dresses & tops | Bust 90 cm | M (chart value 92 cm) |
| Men’s suits & jackets | Chest 99 cm | M (chart value 102 cm) |
| Men’s suits & jackets | Chest 104 cm | L (chart value 107 cm) |

The tool picks the smallest size that covers the measurement, with 1% of slack. It has no separate T-shirt chart, so use the letter as a first guess and compare it with the shirt supplier's own size table before you pay.

## How big should the design be on the shirt?

Lay a sheet of paper on the smallest shirt in the order to get a feel for the size. The [Measurement Reference](/online-tool/reference-tools/measurement-reference) lists the paper sizes you're likely to have nearby. Under **📄 Paper sizes**, A5 is 14.8 × 21 cm, which is an A4 sheet folded in half. Turned sideways on the chest of the small shirt, A5 looks about right to Amara, so she settles on a print 20 cm wide.

The same page gives A4 as 21 × 29.7 cm and Letter as 21.6 × 27.9 cm. A 20 cm design fits on either one, with room to trim around it.

To get the height, open the [Aspect Ratio Calculator](/online-tool/calculators/aspect-ratio-calculator). Enter 2000 as **Width** and 1600 as **Height**, then 20 as **New width (optional)**. The ratio is 5:4 and the line **Height for 20 wide** says 16. The fields are labelled px, but the maths is the same in centimetres, so the print will be 20 × 16 cm.

The scan has enough pixels for that size. 20 cm is 7.87 inches, and 2000 pixels ÷ 7.87 is about 254 pixels per inch, which is fine for a shirt. A 600-pixel logo from a website would have about 76 pixels per inch at that width, and its edges would look rough.

## How do you get rid of the paper background?

Scanned paper is rarely pure white. A faint cream or grey tint gets printed along with the logo, and you end up with a visible rectangle on the shirt.

Open the [Background Remover](/online-tool/image-tools/image-background-remover) and choose the scan. It averages the colours along the image border to guess the background and shows the result on a checkerboard, where the checks mean transparent. If the guess is off, click a patch of bare paper in the preview.

Then adjust the settings under the preview:

- **Tolerance** starts at 12%. Raise it if specks of paper stay behind, and lower it if thin pen lines begin to disappear.
- **Edge softness** starts at 4% and fades the pixels right at the border of the drawing.
- **Remove** starts on **Connected background only**, which leaves the paper inside closed letters such as O and A. Amara switches to **All matching pixels** so those holes clear as well.

Click **Create transparent PNG** and download `choir-logo-no-bg.png`. The tool is made for plain backgrounds, so it won't cut a singer out of a concert photo. Images above 16 megapixels have to be resized first.

## How do you mirror the image for the transfer?

Add the PNG to the [Image Flipper](/online-tool/image-tools/image-flipper). **Flip horizontal (mirror)** is already ticked, and the preview shows the choir's name reading backwards. Leave **Flip vertical** alone and click **Flip 1 image**. The result is saved as `choir-logo-no-bg-flipped.png`, still 2000 × 1600 pixels and still transparent.

Read the instructions in your transfer paper before this step. Paper for light fabrics is normally ironed face down and needs a mirrored print. Many papers for dark fabrics go on face up, with the design the normal way round. For those, skip the flipper.

## How do you print it at the right size?

If you print the PNG directly, the print dialog may scale it to fill the page. Put it on a page of known size first and you can calculate the width.

In the [Image Converter](/online-tool/image-tools/image-converter), add the flipped PNG and set **Convert to** to **PDF — one page per image**. A **Page size** menu appears with **Same as image**, **A4** and **US Letter**. Pick the paper you have and click **Convert 1 file to PDF**.

On A4 and Letter, the converter turns the page sideways for a wide image, leaves a margin of 24 points (about 8.5 mm) and shrinks a large image to fit inside it. Amara's logo lands on the A4 page at 24.1 × 19.3 cm. She wants 20 cm, and 20 ÷ 24.1 is 0.83, so she prints the PDF with a custom scale of 83%.

Scales for a 2000 × 1600 pixel logo:

| Print width | Height | Scale on A4 | Scale on Letter |
| --- | --- | --- | --- |
| 20 cm | 16 cm | 83% | 80% |
| 16 cm | 12.8 cm | 66% | 64% |
| 10 cm | 8 cm | 41% | 40% |

The 16 cm row suits a child's shirt and the 10 cm row a small badge on one side of the chest. If your logo has a different shape, open the PDF, see how wide the image is on the page, and divide the width you want by that.

Print once on ordinary paper, with "fit to page" switched off in the print dialog, and measure the result with a ruler. Cut it out and hold it against the shirt. If it looks right, load the transfer paper so the ink goes on the coated side.

## What should you check before ironing?

Hold the printed transfer up to a mirror. If the choir's name reads correctly in the mirror, it will read correctly on the shirt. Trim close to the drawing, since the clear film around it can show on the fabric. Then follow the heat and time on the paper's packet, and try one shirt before doing the other 13.

## FAQ

### Do you have to mirror an image for iron-on transfer paper?

For most light-fabric papers, yes, because the sheet is ironed on face down. Many dark-fabric papers are applied face up and need no mirroring. The packet will say which kind you have.

### What resolution does a T-shirt transfer need?

Aim for 200 to 300 pixels per inch at the printed size. For a print 20 cm wide, that's about 1,575 to 2,362 pixels across. Enlarging a small image adds pixels but no real detail.

### Why is there a faint box around my printed design?

The background wasn't fully white, so the printer put down a light tint. Remove it with the Background Remover, and raise the tolerance a little if a trace remains.

### Can I put white parts of a logo on a dark shirt?

Ordinary home printers don't print white ink, so white areas show whatever is underneath. On a dark shirt you need transfer paper with a white base, sold for dark fabrics, and you should keep any white areas inside the design when you remove the background.

You'll find the other picture tools under [Image Tools](/online-tool/image-tools), and more size charts under [Unit Converters](/online-tool/unit-converters) and [Reference Tools](/online-tool/reference-tools).
