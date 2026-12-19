---
slug: send-a-rental-application-as-one-pdf
title: Send a Rental Application as One Password-Protected PDF
description: Fill in a letting agent's PDF form, fix a typo after flattening, turn iPhone payslip photos into PDF pages, merge it all and lock it with a password.
tags: [PDF, Renting, Privacy, How-to]
---

To send a rental application as one tidy, password-protected file, fill in the agent's PDF form, convert your phone photos of payslips and ID into PDF pages, merge everything into one document and add a password as the last step. On Emojar that takes six tools: Fill PDF Form, Edit PDF, HEIC to JPG, Image Converter, Merge PDF and Protect PDF. All six work on the file inside your browser, so your payslips and passport are not uploaded anywhere.

Do the steps in this order. Merge PDF can't open an encrypted file, so the password goes on at the very end, after the form is finished and merged with everything else.

## What does the letting agent want?

Priya has found a flat and the letting agent has emailed her three things to send back by the end of the day:

- `rental-application.pdf`, a two-page form. Page 1 has fillable fields. Page 2 is a scanned "Previous addresses" table with no fields at all.
- Proof of income: her last three payslips. She has paper copies and photographed them with her iPhone, so they are `.heic` files.
- Photo ID: a picture of her passport photo page, also a `.heic`.

She also has `reference-letter.pdf` from her current landlord. The agent wants one attachment, not five, and Priya doesn't want her salary and passport number sitting unprotected in someone's inbox.

## How do you fill in a PDF form without Acrobat?

Open [Fill PDF Form](/online-tool/pdf-tools/fill-pdf-form) and choose `rental-application.pdf`. The tool reads every fillable field (text boxes, checkboxes, radio buttons and drop-down lists) and lists them next to a preview of the page. Field names come from what the form's author typed, tidied into readable labels, so a field called `applicant.first_name` shows up as "First name". Required fields have a `*` after the label.

Priya types her name, phone number, current address and monthly income, and ticks the checkbox for "No pets". At the bottom there's a checkbox labelled **Flatten the form (values become part of the page and can't be edited)**. She ticks it, because the agent shouldn't be able to change her answers, and some PDF viewers don't show form values that haven't been flattened. She clicks **Save filled PDF**. The download is called `rental-application-filled-flattened.pdf`, with the note "Flattened — fields are no longer editable".

Signature and button fields are skipped. If your form shows no fields at all, it is probably a scan or was flattened already, and the next tool is the one to use.

## How do you type on the part of a form that has no fields?

Page 2, the scanned table, has no fields, and Priya has also spotted a typo in her phone number on page 1. Now that the form is flattened she can't edit that field any more. [Edit PDF](/online-tool/pdf-tools/edit-pdf) handles both.

Choose the flattened file. The toolbar has **↖ Select**, **T Add text**, **▭ White-out**, **🖍 Highlight**, **■ Box** and **🖼 Add image**. For the phone number, she picks **▭ White-out**, drags a box over the wrong digits and then uses **T Add text** to click just inside the box and type the right number on top. When you select a text item you can set the font (Helvetica, Times or Courier), the size in points and bold, so she matches the size of the other answers.

On page 2 she uses **T Add text** again to fill in two previous addresses, one row each, and drags each item into its cell. Then **Save PDF**.

Edit PDF uses the standard PDF fonts, which cover English and other Latin-alphabet languages with accents like é and ñ, but not Cyrillic, Greek, Arabic or Asian scripts. A white-out box also only hides the old text: the wrong digits are still inside the file underneath it. For a phone number that doesn't matter. For something sensitive, the tool's own help suggests turning the pages into images with PDF to JPG and back into a PDF.

## How do you turn iPhone photos into something an agent can open?

HEIC is the iPhone's default photo format and plenty of Windows PCs can't open it. Drop the four `.heic` photos into [HEIC to JPG](/online-tool/image-tools/heic-to-jpg). Under **Convert to** leave **JPG — works everywhere** selected. The **Quality** slider runs from 50% to 100% and starts at 92%, which is plenty for text on a payslip. The button reads **Convert 4 photos**.

Converting also strips the location. The browser re-encodes the pixels, so EXIF metadata such as the GPS position where you took the photo is not copied into the JPG, and a payslip photographed at your kitchen table stops carrying your home's coordinates.

## How do you put several photos into one PDF?

Open the [Image Converter](/online-tool/image-tools/image-converter) and add the four JPGs in the order you want the pages: the passport first, then the payslips from oldest to newest. Set **Convert to** to **PDF — one page per image**. A **Page size** menu appears with **Same as image**, **A4** and **US Letter**. Priya picks **A4**, so every page prints at the same size. Each photo is scaled down to fit inside a small margin and is never enlarged.

The button reads **Convert 4 files to PDF**. Because there's more than one image, the result is a single file named `images.pdf` with the note "4 pages". JPGs are placed into the PDF as they are, without being compressed again, so the quality you chose in the previous step is what the agent sees. If you drop a PDF in here by mistake, the tool stops and tells you that PDF files can't be converted to PDF.

## How do you combine the form, payslips and reference into one file?

Open [Merge PDF](/online-tool/pdf-tools/merge-pdf) and add three files: the edited application, `images.pdf` and `reference-letter.pdf`. Use the arrow buttons next to each file to put them in that order. Until there are two files the button says **Add at least 2 PDFs**. With three it reads **Merge 3 PDFs**.

Merging copies every page into one new document and keeps text, images and page sizes, so the A4 photo pages sit next to the form without being stretched. Priya now has one 7-page PDF: two pages of form, four pages of photos and a one-page reference.

## How do you add a password before emailing it?

Open [Protect PDF](/online-tool/pdf-tools/protect-pdf) and choose the merged file. Type a **New password** and type it again in **Repeat password**. The tool refuses anything under 4 characters and its help recommends at least 12 characters or a passphrase of four or five words. Below are two checkboxes, **Allow printing** and **Allow copying text**, and both start ticked. Priya leaves printing allowed, because agents often print applications for the landlord, and unticks copying.

Click **Protect PDF** and download the encrypted file. It uses AES-256 encryption through qpdf running in the browser. The printing and copying restrictions are respected by mainstream PDF readers but aren't encryption, so only the open password truly protects the content. There's also no way to recover a forgotten password, so keep the unprotected merged file in a safe place.

Priya attaches the protected PDF to her reply and sends the password to the agent by text message, so it doesn't travel in the same email as the file.

## FAQ

### Why add the password last?

Merge PDF can't open password-protected files; an encrypted PDF has to be unlocked with its password before it can be merged. Doing the encryption last means you only type the password once, on the finished document.

### Should I flatten the form before sending it?

Flatten when you're finished and don't want the answers changed, or when the recipient's viewer doesn't show form values. Leave it unflattened if the agent has asked you to fill it in again later, since a flattened form's fields can't be edited.

### Does converting HEIC photos remove my location?

Yes. HEIC to JPG re-encodes the pixels, and EXIF metadata such as GPS location is not copied into the new JPG.

### Can the agent remove the white-out and see what was underneath?

The covered text is hidden but still in the file. If that matters, convert the pages to images with PDF to JPG and turn them back into a PDF with the Image Converter before you merge.

More tools for documents and photos are in [PDF tools](/online-tool/pdf-tools) and [image tools](/online-tool/image-tools).
