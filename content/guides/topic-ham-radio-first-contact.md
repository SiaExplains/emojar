---
slug: ham-radio-first-morse-contact-utc-log-dipole
title: 'Ham Radio Basics: Practise Morse, Log in UTC, Size a Dipole'
description: Get ready for a first Morse code contact on ham radio. Practise a CQ call by ear, read band plans in kHz, size a 40 m dipole and log times in UTC.
tags: [Ham Radio, Morse Code, Time Zones, How-to]
---

Before your first Morse code (CW) contact, learn your CQ call by ear, convert the band plan into the units your radio shows, cut an antenna for the band and set a clock to UTC for the log. The [Morse Code Converter](/online-tool/text-tools/morse-code-converter) turns your call into dots and dashes and plays it at a speed you choose. The [Frequency Converter](/online-tool/unit-converters/frequency-converter) moves band-plan numbers from MHz to kHz, and the [Length Converter](/online-tool/unit-converters/length-converter) turns a dipole length in feet into metres. The [World Time Zone Map](/online-tool/date-time-tools/world-time-zone-map) puts UTC next to your own time on a day-and-night map, and the [Country Explorer](/online-tool/reference-tools/country-explorer) fills in a station's details once you know its country. All five run in your browser, and nothing you type is sent anywhere.

Jo has just passed a beginner licence exam and wants a first slow CW contact on the 40 metre band. Jo's call sign here is N0CALL, the stand-in radio amateurs use in examples, so swap in your own.

## How do you turn a CQ call into Morse code?

A basic call is "CQ" twice, "DE" (from), your call sign and "K" (over). Type `CQ CQ DE N0CALL K` into the converter. It detects the direction itself, so text goes to Morse with no setting to change:

```text
-.-. --.- / -.-. --.- / -.. . / -. ----- -.-. .- .-.. .-.. / -.-
```

Spaces separate letters and a slash separates words. Lower case is fine, since the converter works in capitals. The zero in N0CALL is five dashes (`-----`) and the letter O is three (`---`), an easy pair to mix up when you read a call sign off paper.

A character with no Morse code, such as `#`, is dropped, and a line under the buttons says "Skipped (no Morse code): #". The punctuation you'd use on air is covered, including `/`, `?`, `=` and `.`, so a portable call like N0CALL/P works.

## How fast should you practise?

The **Listen and see** panel draws the call as dots and dashes and plays it as a tone. **Speed** runs from 5 to 40 WPM and starts at 18. **Tone** runs from 300 to 1000 Hz and starts at 600 Hz. Timing follows the PARIS standard: a dot lasts 1.2 ÷ WPM seconds, a dash three dots, the gap between letters three dots and the gap between words seven.

Jo's call comes to 175 dot units. At the default 18 WPM a dot lasts about 0.067 seconds, so the whole call takes about 11.7 seconds. At 5 WPM a dot lasts 0.24 seconds and the call takes 42 seconds. Jo starts slow, plays it a few times with **▶ Play**, holds on a letter with **❚❚ Pause**, and raises the speed a few WPM at a time until the call sounds like one rhythm.

Click a character in the Morse alphabet under the panel and it's added to your text, which makes it easy to build a drill from only the letters in your call sign.

## Can it decode Morse you copied by hand?

Yes. Paste dots and dashes and the converter sees that it's Morse and decodes it, with **Direction** left on **Detect automatically**. It accepts `•` and `·` as dots and `−`, `–`, `—` and `_` as dashes, handy for practice sheets copied from a PDF or a forum. Words can be split by `/`, `|` or three or more spaces, so `-.-. --.-   -.. .` (three spaces in the middle) decodes to `CQ DE`.

**⇄ Swap** flips between your text and its Morse. Encode a reply you plan to send, swap it, and check it reads back the way you meant.

## How do you read a band plan in kHz?

Band plans usually give frequencies in MHz, and many radios show kHz. The Frequency Converter opens on MHz to kHz. Type `7.030` and it shows `7,030` kHz, a spot in the CW part of 40 metres. Type `14.060` for 20 metres and you get `14,060`. The table under the result lists hertz, kilohertz, megahertz, gigahertz and rpm at once. Check your own country's band plan for the exact limits.

## How long should a 40 m dipole be?

A common starting point for a half-wave dipole is 468 divided by the frequency in MHz, which gives the total length in feet. For 7.030 MHz that's 468 ÷ 7.03 = 66.57 feet, or 33.29 feet for each of the two legs.

Jo's tape measure is metric. In the Length Converter, set the units to Foot and Meter (the ⇄ button swaps them) and type `66.57`: the total is about 20.29 m. Type `33.29` and each leg is about 10.15 m. The converter uses the exact definition, 1 foot = 0.3048 m, and its table also lists centimetres and inches for trimming.

Cut the wire a little long. Height, nearby objects and the wire itself all shift the resonant point, so most people trim the ends a bit at a time while watching an SWR meter.

## Why log contacts in UTC, and how do you see it?

Amateur radio logs use UTC so both stations write down the same time. The World Time Zone Map lists your own time zone first. Search for Reykjavik and add it: Iceland stays at UTC+0 all year, so that row works as a UTC clock that doesn't move when your clocks change for summer.

The table shows each place's local time, date, UTC offset, whether **Daylight saving** is active and the difference from you. Jo is in Berlin in December, so the Reykjavik row shows −1 h. A contact at 21:15 Berlin time goes in the log as 20:15 UTC. Near midnight, watch the **Date** column too: a contact at 00:30 Berlin time on 14 December is still 13 December in UTC. **Copy comparison** puts the table on your clipboard as plain text.

The map's night shading is worked out from the sun's position for the current minute. Many operators find lower bands like 40 metres reach further after dark, so Jo uses it to see which parts of the world are in darkness right now.

## How do you look up the country of a station you heard?

A call sign's prefix identifies the country. The Country Explorer doesn't decode prefixes, so use a prefix list for that step, then let it fill in the rest of the log line. Say Jo hears a station in Brazil. Search `Brazil` and click its card: ISO alpha-2 `BR`, capital Brasilia, continent South America and a time zone line that names six zones, starting with America/Noronha, "and 10 more". With 16 zones, "local time in Brazil" depends on where the other operator is, which is one more reason to log in UTC. The copy buttons next to each code put it on your clipboard for a spreadsheet log.

## FAQ

### What speed should a beginner use to practise Morse code?

Start at the converter's lowest speed, 5 WPM, until you know every letter in your call sign by sound, then raise it a few WPM at a time. At 5 WPM a dot lasts 0.24 seconds. The default is 18 WPM.

### Does the Morse Code Converter handle call signs with numbers and a slash?

Yes. Digits 0 to 9 and the slash all have Morse codes, so N0CALL/P converts fully, with the slash sent as `-..-.`. In the Morse output, a slash on its own between spaces marks a gap between words.

### Why should I use UTC in my radio log?

Both stations then record the same time for a contact, whatever their local time zones and daylight saving rules. Add Reykjavik to the World Time Zone Map for a UTC+0 row that stays put all year.

### How do I convert a dipole length from feet to metres?

Open the Length Converter, choose Foot to Meter and type the length. A 40 m dipole of 66.57 feet comes out at about 20.29 metres, or about 10.15 metres per leg.

More tools for this are in [Text Tools](/online-tool/text-tools), [Unit Converters](/online-tool/unit-converters) and [Date & Time Tools](/online-tool/date-time-tools).
