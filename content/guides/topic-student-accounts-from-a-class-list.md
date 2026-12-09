---
slug: create-student-accounts-from-a-class-list
title: 'Create Student Accounts From a Class List: Usernames, Passwords'
description: Turn a pasted class list into usernames, school email addresses and temporary passwords, then check the import CSV for duplicate logins before you upload it.
tags: [Text, Teachers, Passwords, How-to]
---

To set up logins for a whole class, clean the pasted names with [Remove Empty Lines](/online-tool/text-tools/remove-empty-lines), turn each name into a username with the [Slug Generator](/online-tool/text-tools/slug-generator), add the email domain with [Add Prefix / Suffix to Lines](/online-tool/text-tools/add-prefix-suffix-to-lines), make one temporary password per student with the [Random String Generator](/online-tool/security-generators/random-string-generator), and check the finished file in the [CSV Viewer](/online-tool/developer-tools/csv-viewer) before you import it. All five run in your browser, and the class list never leaves your computer.

The example: a teacher is moving class 7B, 24 students, onto a new learning platform at the start of term. The platform imports a CSV with a name, a username, an email address and a first password for each student. The school office sent the class list as text in an email, so the teacher starts from pasted text.

## Why clean the pasted class list first?

Lists copied out of an email or a document rarely arrive tidy. The 7B list had a blank line between the two halves of the register and a line that held nothing but a few spaces. Here are six of the 24 names:

```text
Jörg Weiß

Zoë O'Brien
Ana-Lucía García
   
Léna Fischer
Tom Baker
Lena Fischer
```

Blank lines matter more here than they would in an ordinary list. Later on you'll paste several columns side by side into a spreadsheet, and each one has to have exactly one line per student. A single extra empty line shifts every name below it onto someone else's password.

Paste the list into [Remove Empty Lines](/online-tool/text-tools/remove-empty-lines). Keep **Also remove lines with only spaces** ticked, which is the default, or the line of spaces survives. The result updates as you type. Copy it and keep it as your name column.

## How do you turn names into usernames?

Most school platforms want usernames without spaces, capitals or accents. The [Slug Generator](/online-tool/text-tools/slug-generator) was built for URL slugs, but it does exactly that to every line you paste. Set **Separator** to **Underscore (_)** and leave **Lowercase** ticked. Leave **Remove stop words** unticked so nobody loses part of their name.

The six names come out as:

```text
jorg_weiss
zoe_obrien
ana_lucia_garcia
lena_fischer
tom_baker
lena_fischer
```

The tool spells "ß" as "ss", strips accents like "ö", "ë" and "í", drops the apostrophe in "O'Brien" without leaving a gap, and turns the hyphen in "Ana-Lucía" into the same underscore as the space.

The last line is a problem. Léna Fischer and Lena Fischer are two different students, and once the accent is gone they share one username. You can leave it for now, because the CSV check at the end finds clashes like this across all 24 rows.

## How do you add the school email domain to every line?

Paste the usernames into [Add Prefix / Suffix to Lines](/online-tool/text-tools/add-prefix-suffix-to-lines). The **Prefix (before each line)** box starts out filled with `{n}. `, the line-number pattern, so clear it first. Then type the domain into **Suffix (after each line)**. For this example that's `@students.example.org`:

```text
jorg_weiss@students.example.org
zoe_obrien@students.example.org
ana_lucia_garcia@students.example.org
lena_fischer@students.example.org
tom_baker@students.example.org
lena_fischer@students.example.org
```

**Skip empty lines** is on by default. It leaves blank lines without a suffix, but it doesn't delete them, so the earlier clean-up step is still what keeps your columns aligned.

## How do you make a temporary password for each student?

Open the [Random String Generator](/online-tool/security-generators/random-string-generator). Set **Length** to 8 and **How many** to 24, one per student. Then paste this into **Custom characters (overrides the options above)**:

```text
ABCDEFGHJKLMNPQRSTUVWXYZ23456789
```

That set leaves out I, O, 0 and 1, which are easy to misread when a 12-year-old copies a password off a printed slip. The tool shows "32 possible characters · ~40 bits of entropy each" under the output: 8 characters × 5 bits, because 32 is 2 to the power of 5. Each character is picked with your browser's secure random generator.

The strings change whenever you change a setting, so copy or download them (they save as `random-strings.txt`) only once the settings are final. Treat these as first-login passwords. If the platform can force a password change on first sign-in, turn that on.

## How do you check the import file before uploading it?

Paste the four columns into a spreadsheet next to each other: name, username, email and password, with a header row. Save it as "CSV (UTF-8)" and open the file in the [CSV Viewer](/online-tool/developer-tools/csv-viewer). The line above the table should read "24 rows × 4 columns". If it shows fewer rows, a name went missing somewhere along the way.

Now click the **username** heading to sort by it. Identical values end up next to each other, and the two `lena_fischer` rows sit one above the other. Go back to the spreadsheet, change one of them to `lena_fischer2`, update her email address to match, and save the CSV again.

A few other things to check while the file is open:

- Type a surname into **Search all columns** to confirm that one student's row has all four values.
- If an amber notice says some rows "have a different number of cells than the header", the delimiter is probably wrong. Spreadsheets set to some European locales save with semicolons. The viewer detects comma, semicolon, tab and pipe automatically, and the **Delimiter** menu lets you set it by hand.
- Use **Filter by column** and type into the password column's "contains…" box to look for a stray space or an empty cell.

When the table looks right, **⬇ Download CSV** saves exactly what you see, in the current sort order, with a UTF-8 byte-order mark so Excel keeps the accents in names like "Zoë". That's the file to upload to the platform.

## FAQ

### Can the Slug Generator keep capital letters in usernames?

Yes. Untick **Lowercase** and the capitals stay where they were. Accents are still removed, and spaces and hyphens still become the separator you chose.

### Why not just use the Password Generator?

You can, but the Random String Generator makes up to 1,000 strings in one go from a character set you type yourself, which suits a whole class of short, easy-to-read passwords.

### What if two students end up with the same username?

Sort the username column in the CSV Viewer. Duplicates appear on adjacent rows. Add a number or a middle initial to one of them in your spreadsheet, and change the matching email address too.

### Is it safe to open a file of student names and passwords in the CSV Viewer?

The file is read with your browser's File API and parsed in the tab, and nothing is sent to a server. The viewer handles files up to 25 MB.

The list tools are collected in [Text Tools](/online-tool/text-tools), the password and code generators in [Security Generators](/online-tool/security-generators), and the CSV Viewer in [Developer Tools](/online-tool/developer-tools).
