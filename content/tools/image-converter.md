---
title: "Image Converter"
description: "Convert images between popular formats locally in your browser with Thal Tools."
url: "/tools/image-converter.html"
layout: "single"
tool_scripts:
  - "/js/image-converter/image-converter.js"
---

{{< rawhtml >}}

<div class="image-converter">

  <section class="image-upload-panel">
    <div class="image-upload-heading">
      <div>
        <span class="section-kicker">IMAGE PROCESSING</span>
        <h2>Choose your images</h2>
        <p>Select JPEG, PNG, or WebP images to get started.</p>
      </div>
    </div>

    <div class="image-upload-controls">
      <label class="image-file-picker" for="imageInput">
        <span class="image-upload-icon" aria-hidden="true">↑</span>
        <strong>Choose image files</strong>
        <span>Browse images from your device</span>
        <input
          type="file"
          id="imageInput"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          multiple
        >
      </label>

      <div class="image-selection-footer">
        <p id="selectedFileName" aria-live="polite">No images selected</p>
        <button type="button" id="clearButton" class="workspace-button workspace-button-secondary" disabled>
          Clear
        </button>
      </div>
    </div>

  </section>

  <section id="converterOptions" class="image-settings-panel" hidden>
    <div class="image-settings-heading">
      <div>
        <span class="section-kicker">CONFIGURATION</span>
        <h2>Conversion settings</h2>
        <p>Choose the format and quality of your converted images.</p>
      </div>
    </div>

    <div class="image-conversion-settings">
      <div class="image-format-control">
        <label for="outputFormat">Output format</label>
        <select id="outputFormat">
          <option value="image/jpeg">JPEG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WebP</option>
        </select>
        <p>Choose the format you want your images converted into.</p>
      </div>

      <div class="image-quality-control">
        <div class="image-quality-heading">
          <label for="quality">Image quality</label>
          <strong id="qualityValue">85%</strong>
        </div>

        <input type="range" id="quality" min="10" max="100" value="85">

        <p id="qualityDescription">
          Quality adjustment applies to JPEG and WebP.
        </p>
      </div>
    </div>

    <div class="image-queue-heading">
      <h3>Selected images</h3>
      <span>Ready to convert</span>
    </div>

    <div id="imageList" class="image-queue"></div>

    <div class="image-compress-actions">
      <button type="button" id="convertButton" class="workspace-button workspace-button-primary" disabled>
        Convert images
      </button>
    </div>

  </section>

  <p id="statusMessage" class="image-compressor-status" role="status" aria-live="polite"></p>

  <section id="conversionResults" class="image-results-panel" hidden>
    <div class="image-results-heading">
      <div>
        <span class="section-kicker">COMPLETED</span>
        <h2>Converted images</h2>
        <p>Compare your original images with the converted versions.</p>
      </div>
    </div>

    <div id="resultsList" class="image-results-list"></div>

  </section>

  <aside class="image-compressor-notice">
    <span class="image-notice-mark" aria-hidden="true">i</span>
    <div>
      <strong>Private, local processing</strong>
      <p>
        Images are processed locally in your browser. No files are uploaded to a server.
        Conversion may affect image quality or metadata.
      </p>
    </div>
  </aside>

</div>
{{< /rawhtml >}}
