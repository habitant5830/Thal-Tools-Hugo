---
title: "Image Compressor"
description: "Compress JPEG, PNG, and WebP images locally in your browser with Thal Tools."
url: "/tools/image-compressor.html"
layout: "single"
tool_scripts:
  - "/js/vendor/UPNG.min.js"
  - "/js/image-compressor/image-compressor.js"
---

{{< rawhtml >}}

<div class="image-compressor">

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

  <section id="compressorOptions" class="image-settings-panel" hidden>
    <div class="image-settings-heading">
      <div>
        <span class="section-kicker">CONFIGURATION</span>
        <h2>Compression settings</h2>
        <p>Choose how much compression to apply to your images.</p>
      </div>
    </div>

    <div class="image-quality-control">
      <div class="image-quality-heading">
        <label for="quality">Image quality</label>
        <strong id="qualityValue">70%</strong>
      </div>

      <div class="quality-presets">
        <button type="button" data-quality="90">Low</button>
        <button type="button" data-quality="70" class="active">Medium</button>
        <button type="button" data-quality="40">High</button>
      </div>

      <input type="range" id="quality" min="10" max="100" value="70">

      <p id="qualityDescription">
        Low preserves more detail. High prioritizes smaller files. PNG uses color reduction below 100%.
      </p>
    </div>

    <div class="image-queue-heading">
      <h3>Selected images</h3>
      <span>Ready to process</span>
    </div>

    <div id="imageList" class="image-queue"></div>

    <div class="image-compress-actions">
      <button type="button" id="compressButton" class="workspace-button workspace-button-primary" disabled>
        Compress images
      </button>
    </div>

  </section>

  <p id="statusMessage" class="image-compressor-status" role="status" aria-live="polite"></p>

  <section id="compressionResults" class="image-results-panel" hidden>
    <div class="image-results-heading">
      <div>
        <span class="section-kicker">COMPLETED</span>
        <h2>Compression results</h2>
        <p>Compare your original images with the optimized versions.</p>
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
        Compression may affect image quality and remove image metadata.
      </p>
    </div>
  </aside>

</div>
{{< /rawhtml >}}
