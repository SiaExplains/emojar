---
slug: rewrite-a-notice-in-plain-english
title: Rewrite an All-Caps Notice in Plain English and Check the Score
description: Turn a shouty, formal notice into one people read. Fix the capitals, score the text, find the long sentences, rewrite them and check the result by ear.
tags: [Writing, Plain English, Text, How-to]
---

To rewrite a notice in plain English, take it out of capitals, find the sentences that run too long, and replace the formal phrases with the words you would say out loud. Then score the old and new versions so you can see whether the rewrite worked. The example below is a water shut-off notice for a block of flats. It goes from a Flesch Reading Ease of 46.1 to 87. The same steps suit a school letter, a sign for a shop door or an email to a club. The tools run in your browser and the text is not uploaded, with one exception for read-aloud voices that is explained further down.

## What is wrong with the original notice?

Mrs Okafor manages a small block of flats. The plumber is coming, and she has typed this for the lobby door and the residents' email list:

```text
ATTENTION ALL RESIDENTS. PLEASE BE ADVISED THAT, DUE TO ESSENTIAL MAINTENANCE WORKS BEING UNDERTAKEN ON THE BUILDING'S WATER SUPPLY INFRASTRUCTURE, THE WATER SUPPLY TO ALL APARTMENTS WILL BE TEMPORARILY INTERRUPTED ON TUESDAY 12 JANUARY BETWEEN THE HOURS OF 9 AM AND 1 PM. RESIDENTS ARE KINDLY REQUESTED TO ENSURE THAT ALL TAPS REMAIN CLOSED FOR THE DURATION OF THE INTERRUPTION IN ORDER TO PREVENT FLOODING WHEN THE SUPPLY IS SUBSEQUENTLY RESTORED. WE APOLOGISE FOR ANY INCONVENIENCE THIS MAY CAUSE. MRS. OKAFOR, BUILDING MANAGER, FLAT 2.
```

Everything a resident needs is in there: the day, the hours and the instruction about taps. It is also 85 words in capitals, and the date sits in the middle of a 40-word sentence. Someone walking past the door has to stop and dig for it.

## How do you get the text out of capitals?

There are two tools for this, and they suit different jobs. The [lowercase converter](/online-tool/text-tools/lowercase-converter) changes every letter as you type or paste, so the notice comes out starting "attention all residents. please be advised". It suits a single line with no sentences in it, such as an email address someone typed with Caps Lock on. For a paragraph you would have to put every sentence capital back by hand.

The [text case converter](/online-tool/text-tools/text-case-converter) does that part for you. Paste the notice into **Your text** and, under **Convert to**, click **Sentence case**. The tool opens on Title Case, so the result looks wrong until you click. Sentence case lowercases everything, then capitalises the first letter of the text and the first letter after each full stop, question mark or exclamation mark.

It works from punctuation only and does not know which words are names. In the result, "tuesday 12 january" and "flat 2" are lowercase and need fixing by hand. "Mrs. Okafor" survives by luck, because both words happen to follow a full stop and a space. Read the output once for days, months, names and places before you copy it.

## How hard is the notice to read?

Paste the sentence-case version into the [readability score checker](/online-tool/text-tools/readability-score) with **Language of the text** set to English. It reports:

- Flesch Reading Ease: 46.1, labelled "Difficult · College"
- Average grade level: 12.1
- 85 words in 6 sentences, 14.2 words per sentence
- 18 complex words (three or more syllables), a 21 % share

Under the scores, **Longest sentences — simplify these first** lists two: the 40-word sentence that starts "Please be advised" and the 28-word one about taps. The tool only lists sentences of 20 words or more, so these two are the whole problem.

You get the same numbers if you paste the capitals version. The formulas count words, sentences, syllables and letters, and none of those change with case. A score will not warn you that a notice is shouting.

## Which sentences should you split first?

An average of 14.2 words per sentence sounds fine, but three short sentences are pulling it down. Open the [sentence length checker](/online-tool/text-tools/sentence-length-checker), paste the notice, and change **Flag sentences longer than** from 25 to 20 words. It shows:

- Sentences: 5
- Average length: 17.0 words
- Median length: 8 words
- Over 20 words: 2 (40%)

A median of 8 next to an average of 17 means most of the sentences are short and a couple are very long. The distribution row confirms it: three sentences in the 1–10 band, none in 11–20, one in 21–30 and one in 31+. In the highlighted text the 28-word sentence is amber and the 40-word one is red, because red marks anything over one and a half times your limit, here 30 words. **↓ Next** and **↑ Previous** jump between them.

The count is 5 here and 6 in the readability checker because the two tools split sentences differently. The sentence length checker skips common abbreviations, so "MRS." does not end a sentence. The readability checker treats that full stop as a break, which is why its average is lower.

## What does the plain English version look like?

Take the two flagged sentences apart. Each one holds two or three facts, so give each fact a sentence of its own. Swap the formal phrases at the same time: "please be advised that" can go entirely, "temporarily interrupted" becomes "no water", "for the duration of the interruption" becomes "during that time", and "subsequently restored" becomes "comes back". Mrs Okafor also adds one practical tip.

```text
We need to repair the building's water pipes. There will be no water in any flat on Tuesday 12 January from 9 am to 1 pm.

Please keep your taps closed during that time. An open tap can flood your flat when the water comes back.

Fill a kettle and a few bottles the night before. Sorry for the trouble.

Mrs Okafor, building manager, Flat 2
```

Back in the readability checker, this version scores a Flesch Reading Ease of 87, labelled "Easy · 6th grade", with an average grade level of 4.5. It has 66 words, 19 fewer than the original, and 3 complex words where there were 18. The longest-sentences list is gone, since nothing reaches 20 words. The sentence length checker, still set to 20, shows a green "✓ No sentence is longer than 20 words." The longest one is the 18-word sentence with the date and times, which is the sentence people most need.

For a last count, the [sentence counter](/online-tool/text-tools/sentence-counter) shows 7 sentences, 4 paragraphs and 9.4 words per sentence. Its **More details** box gives a speaking time of 26 sec, handy if the notice will also be read out at a residents' meeting.

## How do you check it before it goes on the door?

A score measures sentence length and word length. It cannot tell whether the notice makes sense, so listen to it. Paste the text into [text to speech](/online-tool/text-tools/text-to-speech), choose a **Voice** and press **▶ Play**. If you lose the thread while listening, a reader will lose it too. Lower **Speed** if the voice rushes the date.

Voices come from your browser and operating system, and the ones marked "online" send the text to the browser vendor's speech service. A water notice is hardly secret, but for a letter with names and addresses in it, pick an on-device voice.

## FAQ

### What is a good readability score for a public notice?

The readability score checker labels a Flesch Reading Ease of 60 to 70 as "Plain English", and its own note says most web content aims for 60 or more. A notice for everyone in a building can go higher. The rewrite in this post scores 87.

### Do capital letters change the readability score?

No. The formulas use counts of words, sentences, syllables and letters, so the all-caps notice and its sentence-case version both score 46.1. Fix the capitals for the reader's sake anyway.

### Why do two tools count a different number of sentences?

They use different rules. The sentence length checker skips common abbreviations such as "Mrs." and "e.g.", while the readability checker and the sentence counter can treat that full stop as the end of a sentence. Use one tool for before and after so the numbers compare.

### Can I score a notice written in another language?

The readability score checker has German, Spanish and French options that use formulas made for those languages. The English formulas are only meaningful for English text.

Counters, case converters and other cleanup tools are in [Text Tools](/online-tool/text-tools).
