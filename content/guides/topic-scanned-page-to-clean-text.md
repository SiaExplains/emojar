---
slug: turn-a-scanned-page-into-clean-text
title: 'Turn a Scanned Page Into Clean Text: OCR, Line Breaks, Typos'
description: Photograph a printed page, read it with OCR, join the broken lines, catch doubled words like "the the" and find the sentences that are too long to read.
tags: [Text, OCR, Writing, How-to]
---

To turn a printed page into text you can paste and edit, photograph or scan it, read it with [Image to Text (OCR)](/online-tool/image-tools/image-to-text), join the lines with [Remove Line Breaks](/online-tool/text-tools/remove-line-breaks), and then check the result with the [Duplicate Word Finder](/online-tool/text-tools/duplicate-word-finder) and the [Sentence Length Checker](/online-tool/text-tools/sentence-length-checker). If the page is already a PDF, start with [PDF to Text](/online-tool/pdf-tools/pdf-to-text) instead of the photo. All five tools run in your browser. The OCR engine downloads once, and your photo or PDF is never uploaded.

The example: a volunteer at a village history society wants to use two paragraphs from an old parish booklet about the local mill in the society's newsletter. The booklet only exists on paper, and nobody wants to retype it.

## How do you get text off a printed page?

Take a photo of the page in good light, holding the phone straight above it, or scan it. Crop it down to the paragraphs you need before you start, because a tighter picture gives the OCR less to get confused by. The tool's own notes say sharp, well-lit, straight text at 300 DPI or higher reads best.

Open [Image to Text (OCR)](/online-tool/image-tools/image-to-text) and choose the image. It accepts JPG, PNG, WebP and BMP, and you can also paste a screenshot with Ctrl/⌘ + V. Set **Text language** to English and click **Extract text**. The first run takes a little longer because it downloads the open-source Tesseract engine and the English language model, about 5 to 15 MB, from a public CDN. After that the text appears under **Extracted text** with an **Average confidence** percentage, and you can copy it or download it as a .txt file.

For the mill booklet, the output looked like this:

```text
The mill on Brook Lane was built in 1784 and ground
corn for the village until the
the flood of 1947, when the water rose so fast that
the miller, Thomas Hale, had to carry the account
books up to the loft. Repairs were esti-
mated at £400.

After the war the building stood empty for many
years, and by 1962 the roof had fallen in, the wheel
had been sold for scrap, and the parish council was
being asked by residents whether the site could be
cleared and used as a car park for visitors to the
church and the new village hall. The council said no.
```

The words are right. The layout isn't. Every printed line ends in a hard line break. "Estimated" is split across two lines with a hyphen. And "the the" sits across a line break, which is exactly where a doubled word is hardest to see.

Tesseract is built for printed text. Neat block capitals are about as far as it goes with handwriting, so a handwritten note in the margin won't come through.

## What if the page is a PDF rather than a photo?

Open the file in [PDF to Text](/online-tool/pdf-tools/pdf-to-text). It reads the PDF's text layer straight away. If some pages are scans with no text layer, pick the language and press the OCR button that appears below the file. It reads up to 60 pages per run, and pages read that way are marked "(OCR)" in the output. Either way you get text with a break at the end of every line, like the example above, and the next steps work the same.

## How do you join the broken lines back into paragraphs?

Paste the OCR output into [Remove Line Breaks](/online-tool/text-tools/remove-line-breaks). Leave **Line breaks** on **Remove, keep paragraphs**, and keep both **Collapse repeated spaces** and **Join words hyphenated across lines** ticked. Those are the defaults, and the result updates as you type.

With "keep paragraphs", a blank line counts as the end of a paragraph. The lines inside each paragraph are joined with a space, and the gap between paragraphs stays. The mill text comes out as two clean paragraphs, and "esti-" + "mated" becomes "estimated", because the next line starts with a lowercase letter.

The hyphen rule has two edge cases. When the next line starts with a capital or a digit, as in "Jean-" + "Luc", the hyphen is kept and you get "Jean-Luc". A real compound that happened to break at its own hyphen, such as "well-" + "known", turns into "wellknown". Give the joined text a quick read for those.

The other two modes, **Replace all with a space** and **Remove all (no space)**, flatten everything into one block. Use those for a single-line form field.

## How do you find doubled words like "the the"?

Paste the joined text into the [Duplicate Word Finder](/online-tool/text-tools/duplicate-word-finder). Repeats are highlighted straight away, and a note above the text counts them. For the mill text it reports one repeated word, "the", in "until the the flood".

You could have run this step before joining the lines. The finder flags a word repeated with only spaces or a line break between, and capitalisation doesn't matter, so "The the" counts too. Words split by punctuation, like "Well, well", and numbers are left alone. By default it also skips doubles that are often correct in English, such as "had had" and "that that". Tick **Also flag doubles that are often correct** if you want to see those as well.

Use **Previous** and **Next** to jump between repeats on a longer page. Here there's only one, so press **Remove all repeats**, then **Copy fixed text**.

## How do you spot sentences that are too long?

If you're quoting the booklet word for word, leave them alone. If you're retelling the story in your own newsletter, the [Sentence Length Checker](/online-tool/text-tools/sentence-length-checker) shows where to split.

Paste the fixed text and leave **Flag sentences longer than** at 25 words. For the mill paragraphs it finds:

| Stat | Value |
| --- | --- |
| Sentences | 4 |
| Average length | 26.5 words |
| Median length | 23 words |
| Over 25 words | 2 (50%) |

The two long ones are the opening sentence at 41 words and the second paragraph's first sentence at 56 words. Both are marked red, because red means over 1.5 times the limit (38 words here) and amber means over the limit but under that. The two short sentences, "Repairs were estimated at £400." and "The council said no.", pull the median down to 23 even though the average is above 25.

Split the long ones where the ideas change:

```text
The mill on Brook Lane was built in 1784 and ground corn for the village until the flood of 1947. The water rose so fast that the miller, Thomas Hale, had to carry the account books up to the loft. Repairs were estimated at £400.

After the war the building stood empty for many years. By 1962 the roof had fallen in and the wheel had been sold for scrap. Residents asked the parish council whether the site could become a car park for visitors to the church and the new village hall. The council said no.
```

Run it through again and you get 7 sentences, an average of 13.9 words, a median of 15 and none over 25. The longest is now the car park sentence at 23 words. The checker finds sentence ends using full stops, question marks, exclamation marks and blank lines, and skips abbreviations like "Dr." and decimals like "3.5", so treat the numbers as a guide.

## FAQ

### Can the OCR read handwriting?

Only neat block capitals. Tesseract is designed for printed text, so cursive handwriting is usually not recognised.

### Which languages does Image to Text support?

English, German, French, Spanish, Italian, Portuguese, Dutch, Turkish, Persian, Arabic, Russian, Chinese (simplified), Japanese and Hindi. Each language model downloads the first time you pick it.

### Why did Remove Line Breaks join two paragraphs together?

It only keeps a paragraph break where there's a blank line. If the OCR output has no empty line between two paragraphs, add one by hand before you paste, or the two get joined into one.

### Is a confidence score of 90% good enough to skip proofreading?

No. The average confidence is a rough measure across the whole page, and a single misread number or name can still slip through. Read anything you'll publish against the original page.

More text clean-up tools are in [Text Tools](/online-tool/text-tools), and the OCR tool sits with the other image tools in [Image Tools](/online-tool/image-tools).
