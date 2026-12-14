---
slug: add-faq-section-and-schema-to-react-page
title: Add an FAQ Section and FAQPage Schema to a React Page
description: Write the questions in Markdown, turn them into a JSX component, build matching FAQPage JSON-LD and check it, all with free tools that run in your browser.
tags: [React, SEO, Structured data, How-to]
---

To add an FAQ to a React page, write the questions and answers in Markdown first and convert them with [Markdown to HTML](/online-tool/developer-tools/markdown-to-html). Paste that HTML into the [HTML to JSX Converter](/online-tool/developer-tools/html-to-jsx) to get a component you can drop into the page. Then type the same questions into the [FAQ Schema Generator](/online-tool/developer-tools/faq-schema-generator) for the FAQPage JSON-LD, and paste the result into the [JSON-LD Validator & Viewer](/online-tool/developer-tools/json-ld-validator) before you ship. The [HTML Entity Encoder / Decoder](/online-tool/developer-tools/html-entity-encoder) cleans up answers copied out of HTML, which still carry `&amp;` and `&quot;`. All five tools work in your browser, and nothing you paste is uploaded.

The example is a small pottery studio whose booking site is built in React. People keep emailing the same three questions about the beginners' taster class, so the studio wants them answered on the class page, with structured data that says the same thing.

## Why write the FAQ in Markdown first?

Markdown is quick to write, and anyone at the studio can edit it without touching code. The draft looks like this:

```markdown
## Questions about the taster class

### Do I need any experience?

No. The Tuesday class is for complete beginners & covers centring, opening and trimming.

### What should I wear?

Old clothes and short nails. Aprons are on the hooks by the door, marked "Studio".

### When can I collect my pots?

About 3 weeks later. Pots dry first, then go through a bisque firing and a glaze firing.
```

Paste it into Markdown to HTML. The output updates as you type, and **GitHub Flavored Markdown** is ticked by default, which adds tables, task lists and strikethrough if you need them later. Conversion uses the marked library. This draft comes out as one `<h2>`, three `<h3>` headings and three paragraphs. Two characters change along the way: the `&` becomes `&amp;` and the quotes around Studio become `&quot;`. That's correct HTML, but you'll need to undo it before writing the schema.

If you'd rather use `<details>` and `<summary>` for a collapsible list, you can type them straight into the Markdown. Inline HTML is passed through to the output.

## How do you turn the HTML into a React component?

Copy the HTML and paste it into the HTML to JSX Converter. The output has seven top-level elements, and JSX needs a single parent. **Wrap several top-level elements in a fragment** is ticked when the tool opens, so you get `<>…</>` around them. If you untick it, a note under the output tells you to turn it back on.

Tick **Wrap in a component** too, and type `StudioFaq` in the **Component name** field. The output becomes:

```jsx
export default function StudioFaq() {
  return (
    <>
    <h2>Questions about the taster class</h2>
    <h3>Do I need any experience?</h3>
    <p>No. The Tuesday class is for complete beginners &amp; covers centring, opening and trimming.</p>
    ...
    </>
  );
}
```

When there are several top-level elements, a component always gets the fragment, because it has to return one element. The download is named `StudioFaq.jsx`. The name has to start with a capital letter and contain only letters and digits; otherwise the function is named `Component`.

The `&amp;` and `&quot;` can stay as they are. JSX reads HTML entities in text, so the page still shows "&" and the quotes. What the converter does escape is a literal `{` or `}` in your text, because braces start a JavaScript expression in JSX. In an answer like "Use the {studio} code", each brace would come out wrapped as `{'{'}`.

## Why decode the answers before making the schema?

The JSON-LD has to repeat the answer text, and it should match what visitors read. If you copy an answer out of the HTML or the JSX, you get `complete beginners &amp; covers` and `marked &quot;Studio&quot;`. Inside JSON-LD those entities aren't decoded, so the structured data would literally say `&amp;`.

Paste the copied text into the HTML Entity Encoder / Decoder and switch **Mode** to **Decode**. `&amp;` turns back into `&`, `&quot;` into `"`, and numeric references such as `&#8212;` into a dash. The decoder knows every named entity in the HTML standard, more than 2,000 of them, and it parses the text in a sandboxed document, so markup in what you paste is never rendered or run.

The simpler route is to copy the answers from your Markdown draft, which never had entities in it. The decoder is for when the Markdown is gone and the JSX is all you have.

## How do you build the FAQPage JSON-LD?

Open the FAQ Schema Generator. It starts with two sample pairs about shipping and returns. Replace them with the studio's questions, and click **＋ Add question** for the third. Use the same wording that appears on the page.

How the generator handles what you type:

- Leading and trailing spaces are trimmed, and a pair with both boxes empty is ignored.
- A pair with only a question or only an answer stops the output with "Pair 1 needs both a question and an answer" (with its own number).
- The same question twice, even in different letter case, shows a warning that it is listed twice.
- The quotes around "Studio" are escaped as `\"Studio\"` for you, so the JSON stays valid.

The output is a `FAQPage` with a `mainEntity` array of three `Question` items, each holding an `acceptedAnswer` of type `Answer`. **Wrap in a &lt;script&gt; tag** is ticked by default. With it on, **Download** saves `faq-schema.html`; with it off, `faq-schema.json`. The wrapped version also writes any `</` in your text as `<\/`, so an answer can't close the script element early.

## Does the JSON-LD check out?

Paste the whole script tag into the JSON-LD Validator & Viewer. When the input starts with `<`, the tool pulls out every `<script type="application/ld+json">` block and ignores the rest of the HTML, so you can also paste a page's full source once it's live.

For the studio's three questions the summary reads "✓ Valid JSON. 7 typed entities, 0 errors, 0 warnings." Seven is one FAQPage plus three Questions plus three Answers. Expand the tree to see each one, and **Copy formatted JSON** if you want it indented.

The validator is most useful later, when someone edits the markup by hand. Say they delete the `acceptedAnswer` from the last question while fixing a typo. The JSON is still valid, but the validator lists a warning at `$.mainEntity[2]`: "Question is missing “acceptedAnswer”, which Google lists as required." A trailing comma after the last question is worse: the JSON no longer parses, and the validator shows an error with the line and column where it failed.

## Where does the schema go in the React app?

Don't run the script tag through the HTML to JSX Converter. It would keep the JSON as a string and add a note that React won't run inline `<script>` tags rendered this way. Keep the JSON as an object in your component and render it with `JSON.stringify` inside `dangerouslySetInnerHTML` on a `<script type="application/ld+json">` element. That's the pattern the Next.js documentation shows. The tag can go in the head or the body.

Then check the live page. Paste its source into the validator once more, and use Google's Rich Results Test for the official view.

## FAQ

### Will the FAQ schema give the page expandable results in Google?

Probably not. Since August 2023 Google shows FAQ rich results only for well-known, authoritative government and health sites. The markup still describes the page, and other search engines and AI tools may read it, but no tool can promise how it is shown.

### Do the questions have to be visible on the page?

Yes. Every question and answer in the JSON-LD should also appear on the page. Don't mark up content that visitors can't see.

### Can I put links or bold text in the schema answers?

Google allows a few basic tags (links, lists, bold and paragraphs) in answer text, but plain text is the safest choice. The generator escapes quotes, backslashes and line breaks so the JSON stays valid.

### Is the JSON-LD Validator the same as Google's Rich Results Test?

No. It checks syntax, `@context`, `@type`, dates, URLs and the properties Google lists as required, all locally. It doesn't fetch remote contexts or predict rich results, so run Google's test as the last step.

More converters, generators and validators are in [Developer Tools](/online-tool/developer-tools).
