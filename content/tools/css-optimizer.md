---
title: "CSS Optimizer"
description: "Format, organize, and optimize CSS by removing redundant code and consolidating duplicate rules."
url: "/tools/css-optimizer.html"
layout: "single"
tool_scripts:
  - "/js/vendor/csstree/csstree.js"
  - "/js/vendor/prettier/standalone.js"
  - "/js/vendor/prettier/plugins/postcss.js"
  - "/js/css-optimizer/css-optimizer.js"
tool_css: "css/tools/css-optimizer.css"
---

{{< rawhtml >}}

<div class="css-optimizer">

  <section class="css-editor-panel">
    <div class="css-panel-heading">
      <div>
        <h2>CSS input</h2>
        <p>Paste your CSS or upload a stylesheet to get started.</p>
      </div>
      <span class="css-panel-label">INPUT</span>
    </div>

    <textarea
      id="cssInput"
      spellcheck="false"
      placeholder="Paste your CSS here..."
      aria-label="CSS input"
    ></textarea>

    <div class="css-input-actions">
      <label for="cssFileInput" class="css-button-secondary">
        Upload CSS
      </label>

      <input
        type="file"
        id="cssFileInput"
        accept=".css,text/css"
        hidden
      >

      <button type="button" id="cssPasteButton" class="css-button-secondary">
        Paste
      </button>

      <button type="button" id="cssClearButton" class="css-button-secondary">
        Clear
      </button>
    </div>

  </section>

  <section class="css-settings-panel">

    <div class="css-mode-controls">
      <label for="cssMode">Processing mode</label>

      <select id="cssMode">

  <option value="format" selected>Format CSS</option>
  <option value="organize">Organize CSS</option>
  <option value="optimize">Optimize CSS</option>
  <option value="debloat">Analyze CSS Bloat</option>
  <option value="minify">Minify CSS</option>
</select>
    </div>

    <div class="css-optimization-options" id="cssOptimizationOptions">

      <h3>Optimization options</h3>

      <label class="css-option">
        <input type="checkbox" id="removeDuplicates" checked>
        <span>
          <strong>Remove duplicate declarations</strong>
          <small>Remove redundant property declarations where safe.</small>
        </span>
      </label>

      <label class="css-option">
        <input type="checkbox" id="mergeSelectors" checked>
        <span>
          <strong>Merge identical selectors</strong>
          <small>Combine compatible rules with identical selectors.</small>
        </span>
      </label>

      <label class="css-option">
        <input type="checkbox" id="combineSelectors" checked>
        <span>
          <strong>Combine identical declarations</strong>
          <small>Group selectors that share identical declarations.</small>
        </span>
      </label>

      <label class="css-option">
        <input type="checkbox" id="removeEmptyRules" checked>
        <span>
          <strong>Remove empty rules</strong>
          <small>Remove unnecessary empty CSS rules.</small>
        </span>
      </label>


    </div>

    <div class="css-comment-options" id="cssCommentOptions">

  <label class="css-option">
    <input type="checkbox" id="preserveComments" checked>
    <span>
      <strong>Preserve comments</strong>
      <small>Keep comments in the processed stylesheet.</small>
    </span>
  </label>
</div>

<div class="css-debloat-options" id="cssDebloatOptions" hidden>
  <h3>Debloat analysis</h3>

  <p>
    Analyze your stylesheet for repeated selectors, redundant declarations,
    empty rules, and potentially unused CSS.
  </p>

<label for="cssHtmlInput">Optional HTML input</label>

<textarea
id="cssHtmlInput"
spellcheck="false"
placeholder="Paste the HTML that uses this stylesheet..."
aria-label="HTML input for unused CSS analysis"

> </textarea>

  <p class="css-help-text">
    HTML analysis only checks the markup you provide. Classes and selectors
    created dynamically by JavaScript may be reported as unused.
  </p>
</div>

    <div class="css-format-options" id="cssFormatOptions">

      <div class="css-control-group">
        <label for="cssIndentSize">Indentation</label>

        <select id="cssIndentSize">
          <option value="2">2 spaces</option>
          <option value="4" selected>4 spaces</option>
        </select>
      </div>

    </div>

    <div class="css-actions">
      <button type="button" id="cssProcessButton" class="css-button-primary">
        Optimize CSS
      </button>
    </div>

  </section>

  <p id="cssStatus" class="css-status" role="status" aria-live="polite"></p>

  <section class="css-debloat-results" id="cssDebloatResults" hidden>
  <div class="css-panel-heading">
    <div>
      <h2>Analysis results</h2>
      <p>Potential sources of unnecessary CSS.</p>
    </div>
    <span class="css-panel-label">REPORT</span>
  </div>

  <div class="css-debloat-summary" id="cssDebloatSummary"></div>

  <div class="css-debloat-findings" id="cssDebloatFindings"></div>
</section>

  <section class="css-editor-panel css-output-panel">

    <div class="css-panel-heading">
      <div>
        <h2>Processed CSS</h2>
        <p>Your formatted or optimized stylesheet will appear here.</p>
      </div>
      <span class="css-panel-label">OUTPUT</span>
    </div>

    <textarea
      id="cssOutput"
      readonly
      spellcheck="false"
      placeholder="Processed CSS will appear here..."
      aria-label="Processed CSS output"
    ></textarea>

    <div class="css-output-actions">

      <div class="css-filename-control">
        <label for="cssFilename">Filename</label>

        <input
          type="text"
          id="cssFilename"
          value="optimized.css"
          placeholder="Filename.css"
        >
      </div>

      <div class="css-export-buttons">

        <button type="button" id="cssCopyButton" disabled>
          Copy
        </button>

        <button type="button" id="cssSwapButton" disabled>
          Move to input
        </button>

        <button type="button" id="cssDownloadButton" class="css-button-primary" disabled>
          Download CSS
        </button>

      </div>

    </div>

  </section>

  <section class="css-statistics" id="cssStatistics" hidden>

    <h2>Optimization statistics</h2>

    <div class="css-statistics-grid">

      <div class="css-statistic">
        <span>Original size</span>
        <strong id="cssOriginalSize">0 KB</strong>
      </div>

      <div class="css-statistic">
        <span>Processed size</span>
        <strong id="cssProcessedSize">0 KB</strong>
      </div>

      <div class="css-statistic">
        <span>Space saved</span>
        <strong id="cssSpaceSaved">0 KB</strong>
      </div>

      <div class="css-statistic">
        <span>Reduction</span>
        <strong id="cssReduction">0%</strong>
      </div>

    </div>

  </section>

  <div class="css-privacy-notice">
    <strong>Private by design</strong>
    <p>Your CSS is processed locally in your browser. No stylesheet is uploaded to a server.</p>
  </div>

</div>

{{< /rawhtml >}}
