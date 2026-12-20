---
title: "JSON Formatter"
description: "Format, validate and minify JSON documents locally in your browser."
url: "/tools/json-formatter.html"
layout: "single"
tool_scripts:
  - "/js/json-formatter/json-formatter.js"
---

{{< rawhtml >}}

<div class="json-tool">

  <section class="json-input-panel">
    <div class="json-panel-heading">
      <div>
        <span class="json-step">01 / INPUT</span>
        <h2>JSON source</h2>
        <p>Paste or type your JSON document below.</p>
      </div>
      <button type="button" id="pasteButton" class="json-button json-button-secondary">
        Paste
      </button>
    </div>

    <textarea
      id="jsonInput"
      spellcheck="false"
      placeholder='{

"name": "Thal",
"type": "workspace"
}'
aria-label="JSON input" ></textarea>

    <div class="json-input-footer">
      <label for="indentSize">Indentation</label>
      <select id="indentSize">
        <option value="2">2 spaces</option>
        <option value="4" selected>4 spaces</option>
      </select>
    </div>

  </section>

  <section class="json-actions">
    <div class="json-action-description">
      <span class="json-step">02 / ACTIONS</span>
      <strong>Process your JSON</strong>
    </div>

    <div class="json-action-buttons">
      <button type="button" id="formatButton" class="json-button json-button-primary">
        Format JSON
      </button>
      <button type="button" id="minifyButton" class="json-button json-button-secondary">
        Minify
      </button>
      <button type="button" id="clearButton" class="json-button json-button-secondary">
        Clear
      </button>
    </div>

  </section>

  <div class="json-status" aria-live="polite">
    <span class="json-status-indicator" aria-hidden="true"></span>
    <p id="jsonStatus" role="status"></p>
  </div>

  <section class="json-output-panel">
    <div class="json-panel-heading json-output-heading">
      <div>
        <span class="json-step">03 / OUTPUT</span>
        <h2>Formatted result</h2>
        <p>Your processed JSON document appears here.</p>
      </div>
      <span class="json-output-type">JSON</span>
    </div>

    <textarea
      id="jsonOutput"
      readonly
      spellcheck="false"
      placeholder="Formatted JSON will appear here..."
      aria-label="Formatted JSON output"
    ></textarea>

    <div class="json-output-footer">
      <label for="jsonFilename">Download filename</label>
      <input
        type="text"
        id="jsonFilename"
        value="formatted.json"
        aria-label="Download filename"
        placeholder="Filename.json"
      >

      <div class="json-output-actions">
        <button type="button" id="copyButton" class="json-button json-button-secondary" disabled>
          Copy
        </button>
        <button type="button" id="swapButton" class="json-button json-button-secondary" disabled>
          Move to input
        </button>
        <button type="button" id="downloadButton" class="json-button json-button-primary" disabled>
          Download
        </button>
      </div>
    </div>

  </section>

  <aside class="json-notice">
    <span class="json-notice-mark" aria-hidden="true">i</span>
    <div>
      <strong>Private JSON processing</strong>
      <p>Your JSON is processed locally in your browser. It is not uploaded to a server.</p>
    </div>
  </aside>

</div>
{{< /rawhtml >}}
