---
slug: convert-json-to-xml-and-check-the-round-trip
title: Convert JSON to XML for an XML-Only System and Check the Result
description: A partner wants XML and your shop exports JSON. Shape the JSON to match their sample, convert it, then convert it back to see which values changed.
tags: [JSON, XML, Developer, How-to]
---

To send JSON data to a system that only reads XML, first look at a sample of the XML it expects, then name your JSON keys so the converter produces the same elements and attributes. After converting, turn the XML back into JSON and compare it with what you started with. The comparison lists every value that changed on the way, and most surprises with XML come from that list: a postcode that turned into a number, a one-item list that stopped being a list, a key that was renamed. The example below is a shop order going to a warehouse. The tools run in your browser and nothing is uploaded, so customer names and addresses stay on your machine.

## What does the receiving system expect?

Ines sells ceramics online. Her shop exports each order as JSON, and her new warehouse only accepts XML. They sent a sample file on a single line. She pastes it into the [XML Formatter](/online-tool/developer-tools/xml-formatter), leaves **Mode** on Beautify (2 spaces) and presses **Format XML**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<order id="S-0001" currency="EUR">
  <placed>2026-11-30</placed>
  <customer>
    <name>Sample Customer</name>
    <postcode>00100</postcode>
  </customer>
  <line sku="SAMPLE-1">
    <qty>1</qty>
    <price>9.99</price>
  </line>
  <line sku="SAMPLE-2">
    <qty>3</qty>
    <price>4.00</price>
  </line>
</order>
```

Laid out like this, the order number and currency turn out to be attributes on `<order>`, and the SKU is an attribute on each `<line>`. Order lines are one `<line>` element repeated, with no wrapper around them. Prices have two decimals. The formatter also checks nesting: a closing tag that doesn't match, or a tag that is never closed, is reported by name. It doesn't check the file against an XSD.

## Is my JSON valid before I convert it?

Ines edited the export by hand to add a coupon field, so she checks it in the [JSON Validator](/online-tool/developer-tools/json-validator) first. It validates as she types. In Chrome the message is "Invalid JSON: Expected double-quoted property name (line 18, column 3)." Line 18 is the closing brace, and the cause is one line up: a comma after the last value, `"coupon": null,`. JSON doesn't allow trailing commas. She deletes it and the notice turns green: "✓ Valid JSON — the document is an object with 1 key(s)."

The wording of the error comes from the browser, so Firefox and Safari phrase it differently. The validator checks syntax only, which is all this step needs.

## How do I get attributes and repeated elements from JSON?

The [JSON to XML Converter](/online-tool/developer-tools/json-to-xml) follows a few fixed rules, and the JSON has to be shaped around them:

- A key that starts with `@` becomes an attribute of its parent element.
- An array becomes the same element repeated, named after the array's key.
- `null` becomes an empty element.
- If the object has a single top-level key, that key is the root element.

So Ines renames `id` to `@id`, calls the array of order lines `line` because that is the element name the warehouse uses, and wraps everything in one `order` key:

```json
{
  "order": {
    "@id": "A-1042",
    "@currency": "EUR",
    "placed": "2026-12-21",
    "gift wrap": true,
    "customer": {
      "name": "Weber & Sohn",
      "postcode": "10115",
      "note": ""
    },
    "line": [
      { "@sku": "MUG-BLUE", "qty": 2, "price": 14.5 },
      { "@sku": "BOWL-S", "qty": 1, "price": 22 }
    ],
    "tag": ["fragile"],
    "coupon": null
  }
}
```

With **Convert** on JSON → XML and **Root element** left empty, the output appears as she pastes:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<order id="A-1042" currency="EUR">
  <placed>2026-12-21</placed>
  <gift_wrap>true</gift_wrap>
  <customer>
    <name>Weber &amp; Sohn</name>
    <postcode>10115</postcode>
    <note></note>
  </customer>
  <line sku="MUG-BLUE">
    <qty>2</qty>
    <price>14.5</price>
  </line>
  <line sku="BOWL-S">
    <qty>1</qty>
    <price>22</price>
  </line>
  <tag>fragile</tag>
  <coupon/>
</order>
```

It matches the sample's shape. The `&` in the customer name was escaped to `&amp;`, which XML requires. Two things need a second look. `gift wrap` became `<gift_wrap>`, because an element name can't contain a space. And the prices read `14.5` and `22`, while the sample shows two decimals. A JSON number has no trailing zeros to keep. If the warehouse wants `22.00`, the price has to be a string in the JSON, `"price": "22.00"`, and strings are written out exactly as typed.

The **XML declaration** checkbox controls the first line. Untick it if the XML will be pasted inside a larger document.

## What changes when the XML is read back?

Ines opens the [XML to JSON Converter](/online-tool/developer-tools/json-to-xml/xml-to-json), which is the same tool with **Convert** set to XML → JSON, and pastes the XML she just made. Then she opens [JSON Diff](/online-tool/developer-tools/json-diff), puts her original JSON in **Original JSON** and the converted-back version in **Changed JSON**. The summary reads "5 differences: 1 added, 1 removed, 3 changed":

- Removed `$.order["gift wrap"]`: true
- Added `$.order.gift_wrap`: true
- Changed `$.order.customer.postcode`: "10115" → 10115
- Changed `$.order.customer.note`: "" → null
- Changed `$.order.tag`: ["fragile"] → "fragile"

The first two lines are the space in `gift wrap`. The warehouse will receive `gift_wrap`, so Ines asks which name their import expects and uses it in her JSON from now on.

The postcode changed because XML has no types. Everything between two tags is text, and whoever reads it decides what is a number. The converter treats text that looks like a number as a number, so `"10115"` came back as 10115. The sample postcode `00100` would stay text, because a number can't start with extra zeros. The XML itself is fine, since `<postcode>10115</postcode>` is the same text either way. Ines still asks the warehouse how their import reads postcodes and phone numbers.

The note changed because an empty string and `null` both end up as an empty element, `<note></note>` and `<coupon/>`. To an XML parser they are the same, so both read back as null. If "no note" and "note not asked" mean different things to you, XML won't carry that difference.

The last line is the one-item list. One `<tag>` element looks like a plain value, so it came back as a string. Two tags would have come back as an array. The order lines survived as an array only because there were two of them.

Everything else is equal: both attributes on the order, the SKUs, quantities, prices, the date and the escaped `&`. JSON Diff ignores key order and spacing, so those never show up as changes. **Copy report** puts the five lines on the clipboard, and Ines sends them to the warehouse as her list of questions.

## How do I send several orders in one file?

A day's orders usually come as a JSON array, and an array has no key to name its elements after. The other two fields cover that. Ines pastes an array of orders, types `orders` in **Root element** and `order` in **Array item name**:

```xml
<orders>
  <order id="A-1042">
    <placed>2026-12-21</placed>
  </order>
  <order id="A-1043">
    <placed>2026-12-22</placed>
  </order>
</orders>
```

That is the output for two short orders with the declaration unticked. With both fields left alone, the same input gives `<root>` and `<item>`. The item name is only used for a top-level array like this one. Arrays inside an object always take their own key as the element name.

The result can be copied or downloaded as `output.xml`. If the warehouse wants the file on a single line like their sample, the XML Formatter's Minify mode removes the line breaks and indentation.

## FAQ

### How do I make an XML attribute from JSON?

Start the key with `@`. `"@id": "A-1042"` inside the `order` object becomes `<order id="A-1042">`. This works for text, numbers and true/false values. A key with `@` whose value is an object or an array is written as a child element.

### What happens to an empty array?

It becomes one empty element, so `"discounts": []` gives `<discounts/>`. Read back, that element is null. An empty list, an empty string and null are all the same thing once they are XML.

### Why did my key name change in the XML?

XML element names can't contain spaces or most symbols and can't start with a digit. The converter replaces the characters that aren't allowed with underscores and puts an underscore in front of a leading digit, so `gift wrap` becomes `gift_wrap` and `2nd key` becomes `_2nd_key`.

### Can I convert XML that has a DOCTYPE?

A DOCTYPE with an inline DTD is rejected with the message "XML with an inline DTD is not supported." Remove the DTD block and convert the rest.

More converters, formatters and validators are in the [developer tools](/online-tool/developer-tools) collection.
