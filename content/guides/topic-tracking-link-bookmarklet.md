---
slug: make-a-bookmarklet-to-remove-utm-tracking
title: Make a Bookmarklet That Strips Tracking Tags From Links
description: Write a small bookmarklet that removes utm_, gclid and fbclid tags from the page you're on. Test the regex, minify the code and encode it for a bookmark.
tags: [Developer Tools, JavaScript, Privacy, How-to]
---

A bookmarklet is a bookmark whose address is JavaScript instead of a web page. To make one that cleans tracking tags off links, first try the cleanup by hand in the [URL Parser & Query String Builder](/online-tool/developer-tools/url-parser) so you know what the result should be. Then check the pattern that picks out the tracking keys in the [Regex Tester](/online-tool/developer-tools/regex-tester), shrink the finished script with the [JavaScript Minifier](/online-tool/developer-tools/javascript-minifier), and percent-encode it with the [URL Encoder](/online-tool/developer-tools/url-encoder). Put `javascript:` in front and paste the whole line into a new bookmark. All four tools run in your browser, so the links and the code you paste stay on your computer.

The example is a link someone sends you to a pair of boots in an online shop:

```text
https://shop.example.com/boots?colour=brown&utm_source=newsletter&utm_medium=email&utm_campaign=winter&fbclid=IwAR123
```

Only `colour=brown` matters to the page. The other four parameters tell the shop's analytics which newsletter and which campaign the click came from. You want a button in your bookmarks bar that turns this into a short link you can pass on.

## What should the cleaned link look like?

Paste the link into the URL Parser. The table at the top splits it into its parts: protocol `https:`, host name `shop.example.com`, port `443 (default)`, path `/boots` and the query string. Below that, the heading reads "Query parameters (5)", with one row per parameter.

Because some keys start with `utm_` or are called `fbclid`, the tool shows a button labelled **Remove tracking (utm_, gclid, fbclid)**. Click it and only `colour` is left. The **Built URL** box now shows:

```text
https://shop.example.com/boots?colour=brown
```

That's the result the bookmarklet should produce. If you remove every parameter with the ✕ buttons, the question mark goes too and you get plain `https://shop.example.com/boots`. The bookmarklet below behaves the same way, because it uses the same `URL` and `URLSearchParams` objects your browser provides.

## How do you test the pattern that finds tracking keys?

The script has to decide, key by key, what to drop. A regular expression does that in one line:

```text
^(utm_\w+|gclid|fbclid)$
```

To test it, open the Regex Tester and type the pattern into the **Regular expression** field without the slashes. Turn on the `g` (global), `i` (ignore case) and `m` (multiline) flags. With `m` on, `^` and `$` match at the start and end of each line, so you can test a whole list at once. In **Test string**, put one key per line:

```text
q
utm_source
utm_medium
gclid
fbclid
ref
utm_campaign
```

Five lines light up. The match table lists `utm_source` at index 2 to 12, `utm_medium` at 13 to 23, `gclid` at 24 to 29, `fbclid` at 30 to 36 and `utm_campaign` at 41 to 53, each with its value in group 1. `q` and `ref` stay unmatched, which is what you want, since the page might need them.

The pattern breakdown explains each piece in plain English: the anchors, the capturing group, the alternation between the three options, and `\w+` as a greedy quantifier on word characters. To see the effect as a replacement, type `[removed]` into **Replace with (optional)**. The preview prints `q`, five lines of `[removed]` and `ref`.

Keep the anchors: without `^` and `$`, a key like `my_utm_source_note` would match too. Matching runs in a background worker with a 1.5-second limit, so a pattern that backtracks badly is stopped and doesn't freeze the page.

## What does the bookmarklet code look like?

Here is the readable version:

```js
// Show the current page's link without tracking tags
(function () {
  var url = new URL(location.href);
  var keys = Array.from(url.searchParams.keys());
  keys.forEach(function (key) {
    if (/^(utm_\w+|gclid|fbclid)$/i.test(key)) {
      url.searchParams.delete(key);
    }
  });
  prompt('Clean link (press Ctrl+C or Cmd+C to copy):', url.href);
})();
```

`Array.from` copies the keys first, so deleting while looping can't skip one. Then `prompt` shows the clean link already selected in a box, ready to copy. A prompt works on any page, while writing to the clipboard from a script has extra browser rules. The regex keeps only the `i` flag here: `test` checks one key at a time, so `g` and `m` aren't needed.

## How do you shrink the code for a bookmark?

Browsers strip line breaks out of addresses, so in a bookmark the `//` comment would swallow everything after it. The code needs to sit on one line, and shorter is easier to manage. Paste it into the JavaScript Minifier, leave **Shorten variable names** ticked and click **Minify JavaScript**. The minifier uses Terser and returns:

```js
!function(){var r=new URL(location.href);Array.from(r.searchParams.keys()).forEach(function(e){/^(utm_\w+|gclid|fbclid)$/i.test(e)&&r.searchParams.delete(e)}),prompt("Clean link (press Ctrl+C or Cmd+C to copy):",r.href)}();
```

The 357-character source has become 223 characters on one line. Terser dropped the comment, renamed `url` to `r` and `key` to `e`, turned the `if` into `&&`, and merged the `keys` variable into the loop. With **Shorten variable names** unticked, the output keeps `url` and `key` and comes to 237 characters. That's a reasonable choice if you want to read the bookmark later. A syntax mistake in the source shows up as an error that starts "The JavaScript could not be parsed."

## Why percent-encode the code before saving it?

A bookmark is a URL, and the code is full of characters that don't belong in one: spaces, quotes, `{`, `|` and `&&`. Browsers decode the address before running it, so encoding it first means nothing gets mangled when the bookmark is saved, synced or shared.

Paste the minified line into the URL Encoder and choose **Encode everything (encodeURIComponent)**. The output appears as you type, and the 223 characters become 289. Spaces turn into `%20`, `{` into `%7B`, `&&` into `%26%26` and the regex's `\w+` into `%5Cw%2B`. Parentheses, dots and `!` stay as they are, since encodeURIComponent leaves them alone. Type `javascript:` in front of the result. Don't encode those first 11 characters, or the browser won't recognise the address as a script.

**Keep URL structure (encodeURI)** is meant for whole web addresses. It leaves `&`, `?` and `#` untouched so a link keeps working, but in code those characters need encoding too.

## How do you add it to the browser?

Show the bookmarks bar, add a new bookmark, name it something like "Clean link" and paste the `javascript:` line into the address field. Open the boots link from earlier, click the bookmark, and the prompt shows `https://shop.example.com/boots?colour=brown`. On a page with no tracking tags, it shows the address unchanged.

To change what it removes later, edit the readable version, test the new pattern in the Regex Tester, then minify and encode again. Keep the readable copy somewhere; the minified line is hard to edit by hand.

## FAQ

### Does the bookmarklet change the page I'm on?

No. It reads the current address, builds a cleaned copy and shows it in a prompt. The page doesn't reload, and pressing Cancel closes the box without doing anything.

### Can I use encodeURI instead of encodeURIComponent?

For this script, encodeURIComponent is the safer pick because it also encodes `&`, `=`, `?` and `#`. The URL Encoder's own help says to use "keep URL structure" for a complete URL whose : / ? & characters must stay, which isn't the case for code.

### Why does the URL Parser write spaces as +?

It rebuilds the query string with form encoding, the standard browsers use for parameters, and that writes a space as `+`. In a query string, `+` and `%20` both mean a space. The bookmarklet's `URLSearchParams` does the same.

### Will the regex catch every tracking parameter?

It catches the same ones as the URL Parser's button: keys starting with `utm_`, plus `gclid` and `fbclid`. To drop more, add them to the alternation, for example `^(utm_\w+|gclid|fbclid|mc_eid)$`, and run the key list through the Regex Tester again.

More tools like these are in [Developer Tools](/online-tool/developer-tools).
