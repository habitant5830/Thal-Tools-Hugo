
---
title: "JSON Formatter"
description: "Format, validate and minify JSON documents locally in your browser."
url: "/tools/json-formatter.html"
layout: "single"
tool_scripts:
  - "/js/json-formatter/json-formatter.js"
---

<section class="tool-page">
<header class="page-heading">
<h1>JSON Formatter</h1>
<p>Format, validate and minify JSON documents locally in your browser.</p>
</header>

<div class="xml-formatter">
<div class="xml-input-section">
<label for="jsonInput">JSON input</label>
<textarea id="jsonInput" spellcheck="false" placeholder="Paste your JSON here..."></textarea>
</div>

<div class="xml-controls">
<label for="indentSize">Indentation</label>
<select id="indentSize">
<option value="2">2 spaces</option>
<option value="4" selected>4 spaces</option>
</select>

<button type="button" id="pasteButton">Paste</button>
<button type="button" id="formatButton">Format JSON</button>
<button type="button" id="minifyButton">Minify</button>
<button type="button" id="clearButton">Clear</button>
</div>

<p id="jsonStatus" role="status" aria-live="polite"></p>

<div class="xml-output-section">
<div class="xml-output-heading">
<label for="jsonOutput">Formatted JSON</label>
<input type="text" id="jsonFilename" value="formatted.json" aria-label="Download filename" placeholder="Filename.json">
<button type="button" id="copyButton" disabled>Copy</button>
<button type="button" id="downloadButton" disabled>Download</button>
<button type="button" id="swapButton" disabled>Swap</button>
</div>

<textarea id="jsonOutput" readonly spellcheck="false" placeholder="Formatted JSON will appear here..."></textarea>
</div>
</div>
</section>
