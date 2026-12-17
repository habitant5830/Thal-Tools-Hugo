---
title: "Image Compressor"
description: "Compress JPEG, PNG, and WebP images locally in your browser with Thal Tools."
url: "/tools/image-compressor.html"
layout: "single"
tool_css: "tools/media-tools.css"
tool_scripts:
  - "/js/vendor/UPNG.min.js"
  - "/js/image-compressor/image-compressor.js"
---

<section class="tool-page">
  <header class="page-heading">
    <h1>Image Compressor</h1>
    <p>Reduce image file sizes locally in your browser.</p>
  </header>

  <div class="tool-controls">
    <label for="imageInput">Choose images</label>
    <div class="file-actions">
      <input type="file" id="imageInput" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple>
      <button type="button" id="clearButton" disabled>Clear</button>
    </div>
  </div>

  <p id="selectedFileName" aria-live="polite">No images selected</p>

  <section id="compressorOptions" hidden>
    <div class="metadata-section">
      <h2>Compression settings</h2>
      <label for="quality">Image quality</label>
      <div class="quality-presets">
        <button type="button" data-quality="90">Low</button>
        <button type="button" data-quality="70" class="active">Medium</button>
        <button type="button" data-quality="40">High</button>
      </div>
      <input type="range" id="quality" min="10" max="100" value="70">
      <span id="qualityValue">70%</span>
      <p id="qualityDescription">Low preserves more detail. High prioritizes smaller files. PNG uses color reduction below 100%.</p>
    </div>
    <div id="imageList"></div>
    <button type="button" id="compressButton" disabled>Compress images</button>
  </section>

  <p id="statusMessage" role="status" aria-live="polite"></p>

  <section id="compressionResults" hidden>
    <h2>Compression results</h2>
    <div id="resultsList"></div>
  </section>
</section>

<aside class="metadata-notice">
  <strong>About image compression</strong>
  <p>Images are processed locally in your browser. No files are uploaded to a server. Compression may affect image quality and remove image metadata.</p>
</aside>
