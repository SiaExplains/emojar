---
slug: remove-private-details-from-photos-before-selling-online
title: Remove Private Details From Photos Before You Sell Online
description: Selling something second-hand? Check the ad photos for GPS data, cover house and serial numbers, black out the receipt and shrink the files before you post.
tags: [Privacy, Images, Selling Online, How-to]
---

Before you post a second-hand ad, check each photo for two things: a GPS location stored in the file, and details in the picture such as a house number, a serial number or a name on a receipt. Saving a new copy without metadata removes the first. A solid box over the detail removes the second. Then shrink the photos so they upload quickly. The tools for this run in your browser, and your files are not uploaded.

The example is Mara, who is selling an e-bike. She has four phone photos of 4032 × 3024 pixels, the shop receipt as a PDF and a short video of the motor running. The bike stood in front of her house when she took the pictures.

## Can a buyer see where a photo was taken?

Yes, if you send the original file and the camera app had access to your location. Many large platforms remove this data on upload, but a buyer who writes "can you email me the originals?" gets everything that is in the file.

Open a photo in the [EXIF Viewer](/online-tool/image-tools/image-exif-viewer). If it holds a location, a yellow box starts with "This photo contains GPS coordinates", followed by the latitude and longitude. **View on map** opens that spot on OpenStreetMap. The link passes the coordinates to that site, though not the photo, so skip it if the numbers alone tell you enough.

Look at the **Date** group too, because four ad photos taken on a weekday at 11:00 suggest that somebody is at home then. Under **Camera** you'll find the phone model.

For a photo with nothing to cover, click **Download without metadata** and save the new copy. A JPG is saved again at 95% quality, with `-no-metadata` added to its name. Mara's side view of the bike against a plain hedge needs nothing else.

## What should you cover in the picture itself?

Go through each photo at full size and check the background as well. Mara finds three problems in her four pictures:

- The house number is visible next to the front door.
- The close-up of the frame shows the full serial number.
- A neighbour's car is parked behind the bike with its number plate in view.

A serial number is worth hiding because somebody could copy it and claim that the bike is theirs. Offer to show it when the buyer comes to look at the bike.

In [Blur & Pixelate Image](/online-tool/image-tools/blur-image), drag a box over each detail. The effect you choose applies to every box in the photo, so pick the one that suits the most sensitive detail. For Mara's numbers that is **Solid box**, which keeps nothing of what was underneath. Draw it wider than the text, so that its size doesn't give away how many characters there are.

**Pixelate** looks less severe and works well for the car. The size of the blocks depends on the photo. At the default **Strength** of 5, a photo 4032 pixels wide gets blocks of 81 pixels, and at 8 they are 129 pixels. If you can still guess a character in the preview, raise the strength or change to a solid box.

Click **Download image**. The new file doesn't contain the original camera and GPS data, so these photos don't need a second trip through the EXIF Viewer.

## How do you show a receipt without your address on it?

A receipt helps to show that the bike is Mara's to sell, but it has her name, address, email and the last digits of her card on it. Don't draw black rectangles over them in a PDF editor. In many editors the text is still there under the rectangle, and anyone can select and copy it.

Turn the page into a picture first. Open the file in [PDF to JPG](/online-tool/pdf-tools/pdf-to-jpg), type `1` in **Pages** if the rest is only terms and conditions, and leave **Resolution** at 150 DPI (recommended). An A4 page comes out at about 1240 × 1754 pixels, which is enough to read on a screen. The JPG has no text layer, only pixels.

Then open `receipt-page-1.jpg` in the blur tool, choose **Solid box** and cover the private lines. Leave the shop name, date, model and price visible, because the buyer wants to see those. The download is called `receipt-page-1-redacted.jpg`. The **Areas** list lets you remove a box you put in the wrong place before you save.

## How small should the photos be?

A width of 1600 pixels is plenty for an ad. Put all the finished photos into the [Image Compressor](/online-tool/image-tools/image-compressor) together, leave **Quality** at 75% and type 1600 in **Max width (optional)**. A 4032 × 3024 photo becomes 1600 × 1200, which is about 16% of the original pixels. The limit applies to the width only, so a portrait photo of 3024 × 4032 becomes 1600 × 2133.

The compressor normally drops the metadata as well, with one exception. If you leave the width empty and the new file would be no smaller than the old one, the tool gives you back the original and labels it "already optimised — original kept". That original still has its GPS data. With a maximum width filled in, every photo is saved again.

If your marketplace asks for a certain size, follow its rules instead of the 1600.

## What about a video of the item?

Mara's clip shows the motor starting and the display lighting up. The [Video Compressor](/online-tool/audio-video-tools/video-compressor) starts with **Quality** on Balanced, **Max resolution** on 720p and **Format** on MP4, and those settings suit an ad. The limit counts the shorter side, so a 4K clip filmed upright, 2160 × 3840, becomes 720 × 1280. Tick **Remove audio** if people are talking in the background, unless the buyer needs to hear the motor.

Videos can carry a location too, and it is harder to get rid of. The EXIF Viewer is made for photos, and the compressor doesn't promise to remove metadata. An MP4 that is saved as MP4 can keep its location tag. The safest way is to turn off location for the camera app and then film the clip. If you can't film it again, set **Format** to WebM (VP9 + Opus), which leaves the location tag out. Check that your marketplace accepts WebM files first.

The compressor can't blur anything either, so film against a wall or a hedge, away from doors and parked cars.

## What should you check before you post?

1. Open one of the finished photos in the EXIF Viewer. For a clean JPG it says "No EXIF metadata found — this image is already clean."
2. Look at the file names. The tools keep the original name and add to it, so `IMG_20261205_110214-redacted-compressed.jpg` still shows the date and time. Rename the files to something like `e-bike-1.jpg`.
3. Look for reflections in windows, mirrors and shiny paint.
4. Read the ad text once more for your street or the hours when you are out.

Keep the originals in a separate folder, so that you don't attach the wrong version when a buyer asks for more pictures.

## FAQ

### Is a screenshot of the photo enough to remove the location?

Usually, because a screenshot is a new picture without the camera's GPS data. You lose resolution, though, and anything visible in the photo is still there.

### Can someone undo the pixelation?

They can't get the original pixels back from the file you share. Short text under small blocks can sometimes be guessed, so use a solid box for serial numbers, card digits and addresses.

### Does the blur tool find faces and number plates by itself?

No. You drag a box over each area yourself. Check the background of every photo, since nothing will warn you about a plate you missed.

### Do I need this if the marketplace removes metadata anyway?

You still need to cover what is visible in the picture. Cleaning the file as well protects you when you send the same photo by email or as a file in a chat.

You can find more tools for this in [image tools](/online-tool/image-tools), [PDF tools](/online-tool/pdf-tools) and [audio and video tools](/online-tool/audio-video-tools).
