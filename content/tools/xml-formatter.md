---
title: "XML Formatter"
description: "Format and validate XML documents locally in your browser."
url: "/tools/xml-formatter.html"
layout: "single"
tool_scripts:
  - "/js/xml-formatter/xml-formatter.js"
---

{{< rawhtml >}}

<div class="xml-tool">

  <section class="xml-editor-panel">
    <div class="xml-panel-heading">
      <div>
        <h2>XML input</h2>
        <p>Paste or enter the XML document you want to format.</p>
      </div>
      <span class="xml-panel-label">INPUT</span>
    </div>

    <textarea
      id="xmlInput"
      spellcheck="false"
      placeholder="Paste your XML here..."
      aria-label="XML input"
    ></textarea>

  </section>

  <section class="xml-settings-panel">
    <div class="xml-indentation-control">
      <label for="indentSize">Indentation</label>
      <select id="indentSize">
        <option value="2">2 spaces</option>
        <option value="4" selected>4 spaces</option>
      </select>
    </div>

    <div class="xml-actions">
      <button type="button" id="pasteButton" class="xml-button-secondary">
        Paste
      </button>
      <button type="button" id="formatButton" class="xml-button-primary">
        Format XML
      </button>
      <button type="button" id="minifyButton" class="xml-button-secondary">
        Minify
      </button>
      <button type="button" id="clearButton" class="xml-button-secondary">
        Clear
      </button>
    </div>

  </section>

  <p id="xmlStatus" class="xml-status" role="status" aria-live="polite"></p>

  <section class="xml-editor-panel xml-output-panel">
    <div class="xml-panel-heading xml-output-heading">
      <div>
        <h2>Formatted XML</h2>
        <p>Your formatted or minified result appears here.</p>
      </div>
      <span class="xml-panel-label">OUTPUT</span>
    </div>

    <textarea
      id="xmlOutput"
      readonly
      spellcheck="false"
      placeholder="Formatted XML will appear here..."
      aria-label="Formatted XML output"
    ></textarea>

    <div class="xml-output-actions">
      <div class="xml-filename-control">
        <label for="xmlFilename">Filename</label>
        <input
          type="text"
          id="xmlFilename"
          value="formatted.xml"
          placeholder="Filename.xml"
        >
      </div>

      <div class="xml-export-buttons">
        <button type="button" id="copyButton" disabled>
          Copy
        </button>
        <button type="button" id="swapButton" disabled>
          Move to input
        </button>
        <button type="button" id="downloadButton" class="xml-button-primary" disabled>
          Download XML
        </button>
      </div>
    </div>

  </section>

  <div class="xml-privacy-notice">
    <strong>Private by design</strong>
    <p>Your XML is processed locally in your browser. No document is uploaded to a server.</p>
  </div>

</div>
{{< /rawhtml >}}
