---
slug: block-filter-and-sort-urls-in-robots-txt
title: Block Filter and Sort URLs in robots.txt Without Losing Pages
description: Find the filter, sort and search URLs that crawlers request most in your server log, write robots.txt rules for them and test every path before you upload.
tags: [SEO, robots.txt, Online Shop, How-to]
---

To block filter and sort URLs in robots.txt, add a `Disallow` rule with a wildcard for each query parameter, such as `Disallow: /*?sort=` and `Disallow: /*&sort=`, and test the rules against real URLs from your server log before you upload the file. The testing matters because a short rule like `/*sort` also blocks any page with "sort" in its address. The steps below go from a log export to a tested file and a table you can hand to a developer. All five tools run in your browser, and the log is not uploaded.

## Which URLs are crawlers spending their requests on?

Marta runs a small outdoor shop with two categories, jackets and boots. Customers can filter by colour or size and sort by price, and every combination has its own URL. Her host gave her a month of crawler requests as a CSV file with three columns: `path`, `crawler` and `requests`. This cut-down version has 16 rows.

She drops the file on the [CSV Viewer](/online-tool/developer-tools/csv-viewer), presses **Filter by column** and types `googlebot` under the crawler heading. The line above the table now says 14 of the 16 rows match. Two clicks on the **requests** heading sort it from high to low, and these are the first five:

| path                                              | requests |
| ------------------------------------------------- | -------- |
| `/jackets?filter%5Bcolour%5D=blue&sort=price_asc` | 388      |
| `/boots?filter%5Bsize%5D=42&sort=newest`          | 295      |
| `/jackets?filter%5Bcolour%5D=blue`                | 212      |
| `/jackets?sort=price_asc`                         | 174      |
| `/boots?filter%5Bsize%5D=42%2C43`                 | 167      |

The plain `/jackets` page got 41 requests and `/boots` got 38. Googlebot made 1,634 requests in total, and most of them went to rearranged copies of those two pages. She keeps the filtered view with **Download 14 filtered rows**, which saves a new CSV in the same order.

## What do %5B and %5D mean in a URL?

They are the square brackets `[` and `]`, percent-encoded. Marta pastes the list of paths into the [URL Decoder](/online-tool/developer-tools/url-decoder), one per line, and the decoded version appears as she pastes. The first seven are:

```text
/jackets?filter[colour]=blue&sort=price_asc
/boots?filter[size]=42&sort=newest
/jackets?filter[colour]=blue
/jackets?sort=price_asc
/boots?filter[size]=42,43
/search?q=red rain jacket
/search?q=hüttenschuhe
```

The last two lines are visitors' searches on the shop's own search page. **Treat "+" as space** is ticked by default, which is why `red+rain+jacket` comes out with spaces.

Use the decoded list for reading only. Her rules have to match the encoded form that crawlers request. The decoded list is also a poor thing to paste back into a CSV, because `%2C` has become a real comma and would split that cell in two.

## Which parameters create the extra pages?

For a long URL, the [URL Parser & Query String Builder](/online-tool/developer-tools/url-parser) lists each parameter on its own row. It needs a complete address, so Marta puts the domain in front:

```text
https://shop.example.com/jackets?filter%5Bcolour%5D=blue&sort=price_asc
```

The parser shows two parameters, `filter[colour]` with the value `blue` and `sort` with the value `price_asc`. She can press ✕ next to one, open the **Built URL** in a new tab and see whether the page still shows different products. Without `sort`, the same blue jackets appear in another order. Without `filter[colour]`, she is back on the full jackets page.

She sorts the parameters in her log into two groups:

- Block: `filter[...]`, `sort` and the `/search` page with its `q`.
- Leave alone: `page`, because `/jackets?page=2` links to products that aren't on page one, and `utm_source`, which had only 12 requests.

## How do you write a robots.txt rule for a query parameter?

In the [Robots.txt Generator](/online-tool/developer-tools/robots-txt-generator), rules go into **Disallow (one path per line)**. `*` matches any characters, and a rule matches from the start of the path. Marta's first two attempts both went wrong, and the test box at the bottom of the page showed how.

Her first rule was `/*sort`. It blocked the sorted lists, and it also blocked `/guides/sort-your-kit-list`, a buying guide she wants in search results.

Her second was `/*filter[`, copied from the decoded list. It blocked nothing. The tester compares the rule with the path character by character, and the path in her log contains `%5B` where the rule has `[`.

These four rules do the job:

```text
User-agent: *
Disallow: /*filter%5B
Disallow: /*?sort=
Disallow: /*&sort=
Disallow: /search?

Sitemap: https://shop.example.com/sitemap.xml
```

`sort` needs two lines because it can be the first parameter, after `?`, or a later one, after `&`. Including the `=` keeps the guide page out of it.

## How do you test the rules before uploading the file?

Under **Test a URL against these rules**, set **Crawler (user agent)** to Googlebot and paste paths from the CSV into **Path** one at a time. The result names the rule that decided it. Marta tried all 14 paths. Six of the results:

| Path                                          | Result  | Rule                    |
| --------------------------------------------- | ------- | ----------------------- |
| `/jackets?sort=price_asc`                     | Blocked | `Disallow: /*?sort=`    |
| `/boots?filter%5Bsize%5D=42&sort=newest`      | Blocked | `Disallow: /*filter%5B` |
| `/search?q=h%C3%BCttenschuhe`                 | Blocked | `Disallow: /search?`    |
| `/jackets?page=2`                             | Allowed | no rule matches         |
| `/guides/sort-your-kit-list`                  | Allowed | no rule matches         |
| `/jackets/alpine-shell?utm_source=newsletter` | Allowed | no rule matches         |

Seven of the 14 are blocked. They account for 1,437 of the 1,634 requests, or 88%. Both category pages, the product page and the guide stay open.

If your existing file has a separate `User-agent: Googlebot` group, add the new rules there as well. Googlebot follows the group that names it and ignores the `*` group.

## Can you keep one filtered page open to crawlers?

Yes, with a line in **Allow (exceptions)**. Suppose the blue jackets page is a landing page Marta links to from her homepage. She adds:

```text
Allow: /jackets?filter%5Bcolour%5D=blue$
```

The longest matching rule wins, and this one is longer than `/*filter%5B`, so the page is allowed. The `$` marks the end of the URL. The sorted version, which continues with `&sort=price_asc`, is still blocked. With this exception the blocked total drops by 212 requests to 1,225.

## How do you hand the change to a developer?

Someone else uploads files to Marta's server, so she opens a ticket and wants to show the evidence in it. She drops the filtered CSV on the [CSV to Markdown Converter](/online-tool/developer-tools/csv-to-markdown) and types 5 in **Row limit (empty = all)**. The output is a Markdown table of the five busiest URLs, ready to paste into a GitHub issue or a wiki page. The encoded paths come through unchanged.

She attaches the `robots.txt` downloaded from the generator and notes that it belongs in the root of the site, at `https://shop.example.com/robots.txt`. A month later she can ask for the same export and compare the counts.

## FAQ

### Will blocking filter URLs remove them from Google?

Not by itself. robots.txt controls crawling, and a blocked URL can still be indexed if other sites link to it. To take a page out of results, use a `noindex` meta tag and leave the page crawlable until the tag has been read.

### Does the same rule work for Bing and other crawlers?

Rules under `User-agent: *` apply to every crawler that has no group of its own in the file. Type another name, such as Bingbot, into the tester to see which group it falls into.

### Should I block URLs with utm\_ tags too?

Marta left them alone because they were 12 of 1,634 requests. If you want clean links to share, the URL parser has a **Remove tracking (utm\_, gclid, fbclid)** button that strips them from an address.

### How big a log export can I open?

The CSV Viewer and the CSV to Markdown Converter both open files up to 25 MB. The converter writes at most 5,000 rows, so filter a long export in the viewer first.

The robots.txt, URL and CSV tools are all in [Developer Tools](/online-tool/developer-tools).
