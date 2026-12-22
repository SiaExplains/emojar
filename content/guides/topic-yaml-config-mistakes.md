---
slug: find-mistakes-in-a-yaml-config-file
title: 'Find the Mistake in a YAML Config File: Tabs, Indents, Types'
description: A YAML file that won't load usually has a tab, a wrong indent or a value read as the wrong type. Convert it to JSON to see what the parser really gets.
tags: [YAML, JSON, Developer, How-to]
---

To find the mistake in a YAML config file, convert the file to JSON and read the result. YAML hides its structure in indentation, and JSON spells the same structure out with braces, brackets and quotes. A syntax error such as a tab stops the conversion and gives you a line and column. The quieter mistakes, like a key at the wrong indent or a version number read as a decimal, show up in the JSON as soon as it appears. The example below is a Docker Compose file, but the steps are the same for a CI pipeline, a Kubernetes manifest or any app config. The tools run in your browser and the file is not uploaded, which matters for a config that holds passwords.

## What does a broken YAML file look like?

Tomás runs a small blog on a home server. He edited `compose.yaml` to add a database volume and a restart rule, and now the stack won't start. This is the file. Line 10 starts with a tab, which you can't see in most editors.

```yaml
services:
  web:
    image: nginx:1.27
    ports:
      - 8080:80
    environment:
      SITE_NAME: My Blog
      APP_VERSION: 1.10
      DEBUG: no
	depends_on:
      - db
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: example
    volumes:
  restart: always
```

It has four problems, and only one of them is a syntax error.

## How do I find the line with the syntax error?

He pastes the file into [YAML to JSON](/online-tool/developer-tools/yaml-to-json). The converter is live, so there is no button to press. The **JSON output** box stays empty and a message appears: "Invalid YAML: Tabs are not allowed as indentation at line 10, column 1".

YAML indentation has to be spaces. A tab usually gets in when a line is pasted from a web page or typed in an editor that isn't set up for YAML. Two other messages come from the same kind of slip:

- "All mapping items must start at the same column" means one key sits a space to the left or right of its siblings.
- "Map keys must be unique" means the same key appears twice in one block, for example two `environment:` sections under the same service.

Each message ends with a line and column. The converter stops at the first error, so fix it and look again.

## How do I replace tabs with spaces in the whole file?

One tab is quick to fix by hand. A file pasted from somewhere else can have dozens. Tomás pastes the file into [Find and Replace](/online-tool/text-tools/find-and-replace), ticks **Regular expression**, types `\t` in **Find** and four spaces in **Replace with**. Under the **Result** box the tool reports "1 replacement made". Four spaces is right here because `depends_on` belongs at the same depth as `image` and `ports`. If your tabs stand for a different depth, replace them and then check the indent of each changed line.

Regex mode is needed because the Tab key moves to the next field instead of typing a tab into the Find box. He copies the result and pastes it back into YAML to JSON.

## What does the JSON show that the YAML hides?

This time the file converts. With **Indent** on 2 spaces, the output is:

```json
{
  "services": {
    "web": {
      "image": "nginx:1.27",
      "ports": ["8080:80"],
      "environment": {
        "SITE_NAME": "My Blog",
        "APP_VERSION": 1.1,
        "DEBUG": "no"
      },
      "depends_on": ["db"]
    },
    "db": {
      "image": "postgres:16",
      "environment": { "POSTGRES_PASSWORD": "example" },
      "volumes": null
    },
    "restart": "always"
  }
}
```

(The tool puts each array item and key on its own line. The short arrays are folded here to save space.)

The file is valid YAML now, but the JSON shows three things the parser did that Tomás didn't intend:

- `"APP_VERSION": 1.1` has no quotes, so it is a number, and the number 1.10 is 1.1. The app would report version 1.1.
- `"volumes": null` is what an empty `volumes:` line becomes. He added the key and forgot the list under it.
- `"restart": "always"` sits next to `web` and `db`, as if it were a third service. In the YAML it is indented two spaces when it needed four.

The file has a fourth weak spot. `"DEBUG": "no"` is a string here, but the tool's own FAQ warns that older YAML 1.1 parsers may read words like yes, no, on and off as booleans. Quoting the value removes the doubt.

## How do I fix the types and the indentation?

The fixes all go in the YAML file itself:

```yaml
      APP_VERSION: "1.10"
      DEBUG: "no"
```

```yaml
    volumes:
      - db_data:/var/lib/postgresql/data
    restart: always
```

Quotes turn the version and the flag into strings. The volume gets its list item, and `restart` moves in two spaces so it belongs to `db`. The tab on line 10 is already four spaces.

## How do I check that I changed only what I meant to?

He converts the fixed file to JSON as well, then opens [JSON Diff](/online-tool/developer-tools/json-diff). The JSON from before the fixes goes into **Original JSON** and the new one into **Changed JSON**. The summary reads "4 differences: 1 added, 1 removed, 2 changed", and the list gives a path for each:

- Removed `$.services.restart`: "always"
- Changed `$.services.web.environment.APP_VERSION`: 1.1 → "1.10"
- Changed `$.services.db.volumes`: null → ["db_data:/var/lib/postgresql/data"]
- Added `$.services.db.restart`: "always"

The restart rule left the wrong place and arrived in the right one, and the two values changed type. `DEBUG` is not in the list, because it was the string "no" before and after. The quotes are there for the older parsers mentioned above. JSON Diff compares values, so key order and spacing never count as changes. **Copy report** puts the same four lines on the clipboard, which is handy for a commit message.

For a line-by-line view of the file itself, [Text Diff](/online-tool/text-tools/text-diff) takes the first YAML in **Original text** and the fixed YAML in **Changed text**. With **Compare by** on Lines it shows "+5 added · −4 removed", removals in red and additions in green. That count is higher than four because a changed line counts once as removed and once as added.

## Can I read a long config more easily as sorted JSON?

A real Compose file can have ten services, each with its keys in a different order. Paste the JSON into the [JSON Formatter](/online-tool/developer-tools/json-formatter), tick **Sort keys A–Z** and press **Format JSON**. Every service then lists its keys alphabetically. In the example, `db` comes before `web`, and `db` reads environment, image, restart, volumes. A service that is missing a key the others have is easier to spot that way. Sorting changes only the display. Array order, such as the order of ports, is never touched.

## Should I convert the JSON back to YAML?

[JSON to YAML](/online-tool/developer-tools/json-to-yaml) turns the fixed JSON back into clean YAML with two-space indents, and you can download it as `output.yaml`. For this job Tomás keeps editing his original file, for two reasons. Comments don't survive the trip, because JSON has no way to hold them. Quoting can also change: the converter keeps the quotes on `"1.10"`, since it looks like a number, but writes `DEBUG: no` bare again. JSON to YAML is the better choice when a tool hands you JSON and you need a YAML config to start from.

## FAQ

### Why does YAML reject tabs?

YAML uses indentation to show which keys belong together, and it only accepts spaces for that. YAML to JSON reports "Tabs are not allowed as indentation" with the line and column of the first tab it finds.

### Why did my version number lose its trailing zero?

An unquoted `1.10` is read as a number, and as a number it equals 1.1. Put it in quotes, `"1.10"`, and it stays a string with the zero in place.

### Can YAML to JSON convert a file with several documents?

No. Input with several documents separated by `---` is rejected. Convert one document at a time.

### Are anchors and merge keys supported?

Aliases such as `*name` are resolved into plain JSON values. Merge keys (`<<:`) are not expanded and appear as a literal "<<" key in the output, so check those sections by hand.

More converters and formatters are in [Developer Tools](/online-tool/developer-tools), and the comparison and cleanup tools are in [Text Tools](/online-tool/text-tools).
