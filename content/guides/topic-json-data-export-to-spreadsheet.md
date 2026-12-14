---
slug: open-a-json-data-export-in-a-spreadsheet
title: Open a JSON Data Export in a Spreadsheet and Archive It Safely
description: Downloaded your data from an app as JSON? Find the list inside it, turn it into a CSV you can open in Excel, then keep a minified copy with a SHA-512 checksum.
tags: [JSON, Spreadsheets, Data, How-to]
---

When an app hands you your data as a `.json` file, you can read it in Excel or Google Sheets in three steps. Open the file in a tree view to find the list of records inside it, convert only that list to CSV, and open the CSV in your spreadsheet. If you also want to keep the original, save a minified copy and write down its SHA-512 hash, so a year from now you can check the file hasn't been damaged or swapped. Emojar has a free tool for each step: the JSON Viewer & Tree Explorer, JSON to CSV, the JSON Minifier and the SHA-512 Generator. They all run in your browser, and the file you open or paste is not uploaded, which is what you want for a personal data export.

## What does a typical app export look like?

The example follows Priya, who is leaving a book-tracking app and has asked it for her data. She gets one file, `export.json`. Cut down to three books, it looks like this:

```json
{
  "exportedAt": "2026-12-01T08:30:00Z",
  "user": "priya",
  "books": [
    { "id": 101, "title": "Dune", "author": "Frank Herbert", "finished": "2026-03-02", "rating": 5, "shelf": { "name": "Sci-fi", "position": 3 }, "tags": ["classic", "desert"] },
    { "id": 102, "title": "Piranesi", "author": "Susanna Clarke", "finished": "2026-05-19", "rating": 4, "shelf": { "name": "Fantasy", "position": 1 }, "tags": [] },
    { "id": 103, "title": "The Hobbit, or There and Back Again", "author": "J. R. R. Tolkien", "finished": null, "shelf": { "name": "Fantasy", "position": 2 }, "tags": ["reread"] }
  ]
}
```

Exports often have this shape: a wrapper object with a few details about the export, and the records you care about in an array one level down. A spreadsheet needs one row per record, and here the records sit inside `books`.

## How do I see what is inside a large JSON file?

Priya's real file has a few hundred books, which is too long to scroll through as text. She opens it with **Or open a .json file** in the [JSON Viewer & Tree Explorer](/online-tool/developer-tools/json-viewer). The tree shows the root object with 3 keys and `books` with 3 items (hundreds, in her real file). Each value is labelled string, number, boolean or null.

Opening the books one by one shows that they don't all have the same fields. Book 101 has 7 keys, but book 103 has 6, because there is no `rating` for a book she hasn't finished. Its `finished` value is labelled null. Both show up in the CSV later.

To get just the list, she clicks the `books` node and presses **Copy subtree**. That copies the array as formatted JSON, without the wrapper around it. If the file won't parse, the viewer reports the line and column of the first error. On very large exports, **Expand all** stops after the first 2,000 objects and arrays, so use Search or open branches by hand to go deeper.

## How do I convert a JSON array to CSV for Excel?

She pastes the copied array into [JSON to CSV](/online-tool/developer-tools/json-to-csv). The converter is live, so the **CSV output** box fills in as soon as the text is in, with no button to press. With **Delimiter** on Comma (,), the result is:

```csv
id,title,author,finished,rating,shelf.name,shelf.position,tags
101,Dune,Frank Herbert,2026-03-02,5,Sci-fi,3,"[""classic"",""desert""]"
102,Piranesi,Susanna Clarke,2026-05-19,4,Fantasy,1,[]
103,"The Hobbit, or There and Back Again",J. R. R. Tolkien,,,Fantasy,2,"[""reread""]"
```

Each object becomes a row and each key becomes a column. The converter does a few other things here:

- The nested `shelf` object is flattened into two columns, `shelf.name` and `shelf.position`.
- The `tags` arrays are kept as JSON text in a single cell. An empty array comes out as `[]`.
- Columns are collected from all the objects, so the missing `rating` for book 103 is an empty cell. The `null` in `finished` is also left empty.
- The Hobbit's title contains a comma, so it is wrapped in double quotes. Quotes inside a cell are doubled, which is why the tags look like `""classic""`.

She presses Download to save `output.csv` and opens it in her spreadsheet. If your copy of Excel uses semicolons as the list separator, which is common in many European locales, set **Delimiter** to Semicolon (;) before downloading. The Hobbit's title then needs no quotes, because it has no semicolon in it. Tab and Pipe (|) are the other choices.

## What happens if I convert the whole file instead of the array?

Pasting the full export gives a single row with three columns: `exportedAt`, `user` and `books`. The whole list of books ends up as one long JSON string in the `books` cell, because arrays are kept as JSON text. If you see one row where you expected hundreds, go back to the viewer and copy the array instead.

## How do I make the archived JSON file smaller?

The CSV is for reading. Priya also wants to keep the export itself, because it has fields the CSV flattens and can be imported into another app later. She pastes the whole file into the [JSON Minifier](/online-tool/developer-tools/json-minifier). It removes the spaces, tabs and line breaks between tokens and keeps every key and value as it was.

For the three-book example indented with two spaces, the file goes from 843 bytes to 515, about 39% smaller. The tool's FAQ puts the typical saving for pretty-printed JSON at 10–30%. Her example is above that because short records give the indentation a larger share of the file. The **Minified JSON** box updates as she pastes, and she downloads it as `output.json` and renames it to `books-2026-12.json`.

## How do I prove the file hasn't changed later?

A checksum is a fingerprint of the exact bytes in a file. Priya opens the [SHA-512 Generator](/online-tool/security-generators/sha512-generator), switches to the **File** tab and drops in `books-2026-12.json`. The file is read locally, and files up to 1 GB are supported. She copies the 128-character SHA-512 hash, which for the three-book example starts `faa514d5…`, and saves it in a note next to where she stores the file.

To check the archive later, she drops the file in again and pastes the saved hash into **Compare with a known hash (optional)**. A green "✓ Match — identical SHA-512 hash." means the bytes are the same. "✗ No match with any calculated hash." means something changed, even a single space.

The hash belongs to the exact file it was made from. The original pretty-printed export has a completely different SHA-512 from the minified copy, even though both contain the same data. Hash the file you keep, after you've minified it.

The Text tab gives the same result for the same content. Pasting the minified text and hashing it gives the same hash as the downloaded file, because the download contains exactly that text. The optional HMAC secret key is only used in Text mode. For a plain checksum, leave it empty.

## FAQ

### Can JSON to CSV handle objects with different keys?

Yes. All keys from all objects become columns, in the order they first appear, and any object missing a key gets an empty cell in that column.

### Why do arrays show up as text like ["classic","desert"] in my spreadsheet?

JSON to CSV flattens nested objects into columns such as `shelf.name`, but it keeps arrays as JSON text in a single cell. Split that column in your spreadsheet if you need one value per cell.

### Does minifying change my data?

No. The JSON Minifier only removes whitespace between tokens. The result parses to exactly the same keys and values. Spaces inside text values, like the one in "Frank Herbert", are kept.

### Is my export uploaded when I use these tools?

No. Opening the file in the viewer, converting it, minifying it and hashing it all happen in your browser, and nothing is sent to a server.

More data converters are in [Developer Tools](/online-tool/developer-tools), and other hash tools are in [Security & Generators](/online-tool/security-generators).
