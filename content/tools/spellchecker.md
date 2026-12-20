---
title: "Spellchecker"
description: "Check spelling, find mistakes and correct your writing with an offline spellchecker."
url: "/tools/spellchecker.html"
layout: "single"
tool_scripts:
  - "/js/vendor/typo.js"
  - "/js/spellchecker/spellchecker.js"
---

{{< rawhtml >}}

<div class="spellchecker-tool">
  <div class="dictionary-update-notice">
    <div class="dictionary-update-icon" aria-hidden="true">Aa</div>
    <div>
      <strong>English (US) dictionary</strong>
      <p>Using the locally bundled dictionary. Dictionary updates are included with Thal Tools releases.</p>
    </div>
  </div>

  <div class="spellchecker-layout">
    <div class="spellchecker-main">
      <section class="spellchecker-editor">
        <div class="spellchecker-toolbar">
          <div class="spellchecker-language">
            <span>Language</span>
            <strong>English (US)</strong>
          </div>

          <label class="autocorrect-toggle" for="autoCorrectToggle">
            <input type="checkbox" id="autoCorrectToggle">
            <span>Auto Correct</span>
          </label>
        </div>

        <div class="spellchecker-input-wrap">
          <label for="spellcheckInput">Your text</label>
          <textarea id="spellcheckInput" placeholder="Start typing or paste your text here..." spellcheck="false" aria-label="Text to check"></textarea>
        </div>

        <div class="spellchecker-stats">
          <span id="wordCount">0 words</span>
          <span id="characterCount">0 characters</span>
          <span id="errorCount">0 spelling errors</span>
        </div>

        <div class="spellchecker-actions">
          <button id="checkButton" class="primary-button">Check spelling</button>
          <button id="correctAllButton" disabled>Correct all</button>
          <button id="copyButton" disabled>Copy text</button>
          <button id="downloadButton" disabled>Download</button>
          <button id="clearButton">Clear</button>
        </div>

        <div id="spellcheckStatus" class="spellchecker-status" role="status" aria-live="polite"></div>
      </section>

      <section class="spellchecker-suggestions">
        <div class="spellchecker-section-heading">
          <div>
            <h2>Suggestions</h2>
            <p>Choose a highlighted word to see possible corrections.</p>
          </div>
        </div>

        <p id="suggestionPlaceholder">Spelling suggestions will appear here when you select a highlighted word.</p>
        <div id="suggestionList"></div>
      </section>
    </div>

    <aside class="spellchecker-sidebar">
      <section class="custom-dictionary">
        <div class="custom-dictionary-heading">
          <div>
            <h2>Custom dictionary</h2>
            <p>Add words that should not be marked as mistakes.</p>
          </div>
          <button id="manageDictionaryButton">Manage</button>
        </div>

        <div class="custom-word-input">
          <input type="text" id="customWordInput" placeholder="Enter a word..." aria-label="Custom word">
          <button id="addWordButton">Add word</button>
        </div>

        <div id="dictionaryManager" hidden>
          <div class="dictionary-manager-heading">
            <strong>Your saved words</strong>
            <div class="dictionary-manager-actions">
              <button id="exportDictionaryButton">Export</button>
              <button id="importDictionaryButton">Import</button>
              <button id="clearDictionaryButton">Clear all</button>
            </div>
          </div>

          <input type="file" id="importDictionaryFile" accept=".json,application/json" hidden>
          <ul id="customWordList"></ul>
        </div>
      </section>

      <div class="spellchecker-privacy">
        <span class="spellchecker-privacy-label">PRIVATE BY DESIGN</span>
        <p><strong>Local spellchecking</strong></p>
        <p>Your text is checked directly in your browser. Nothing is uploaded to a server.</p>
        <p><strong>Custom dictionary</strong></p>
        <p>Saved words stay in this browser. Export your dictionary to keep a backup before clearing browser data.</p>
      </div>
    </aside>

  </div>
</div>
{{< /rawhtml >}}
