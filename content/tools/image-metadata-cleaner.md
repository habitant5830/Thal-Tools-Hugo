---
title: "Image Metadata Cleaner"
description: "Inspect image metadata and remove it locally in your browser with Thal Tools."
url: "/tools/image-metadata-cleaner.html"
layout: "single"
tool_scripts:
  - "/js/image-metadata/image-metadata-reader.js"
  - "/js/image-metadata/image-metadata-cleaner.js"
---

{{< rawhtml >}}

<div class="metadata-cleaner">

  <section class="metadata-upload-panel">
    <div class="metadata-panel-heading">
      <div>
        <span class="metadata-step">01 / SELECT IMAGE</span>
        <h2>Choose an image to inspect</h2>
        <p>Select a JPEG or PNG image. Processing happens locally in your browser.</p>
      </div>
    </div>

    <div class="metadata-file-picker">
      <label for="imageInput" class="metadata-file-label">
        <span class="metadata-file-icon" aria-hidden="true">↑</span>
        <span class="metadata-file-label-text">
          <strong>Choose an image</strong>
          <span>JPEG or PNG files</span>
        </span>
      </label>

      <input type="file" id="imageInput" accept="image/jpeg,image/png">

      <button type="button" id="clearButton" class="metadata-button metadata-button-secondary" disabled>
        Clear
      </button>
    </div>

    <p id="selectedFileName" class="metadata-selected-file" aria-live="polite">
      No image selected
    </p>

  </section>

  <section id="imageDetails" class="metadata-inspection" hidden>

    <div class="metadata-section-heading">
      <span class="metadata-step">02 / INSPECTION</span>
      <h2>Image inspection</h2>
      <p>Review the image information and metadata detected in the original file.</p>
    </div>

    <div class="metadata-preview-panel">
      <div class="metadata-preview-heading">
        <h3>Image preview</h3>
        <span>Original image</span>
      </div>
      <div class="image-preview">
        <img id="imagePreview" alt="Selected image preview" hidden>
      </div>
    </div>

    <div class="metadata-information-grid">
      <section class="metadata-data-panel">
        <div class="metadata-data-heading">
          <span class="metadata-data-icon" aria-hidden="true">01</span>
          <h3>Image information</h3>
        </div>
        <dl id="imageInformation" class="metadata-data-list"></dl>
      </section>

      <section class="metadata-data-panel">
        <div class="metadata-data-heading">
          <span class="metadata-data-icon" aria-hidden="true">02</span>
          <h3>Detected metadata</h3>
        </div>
        <dl id="metadataInformation" class="metadata-data-list"></dl>
      </section>
    </div>

    <div id="locationWarning" class="location-warning" hidden>
      <div class="location-warning-heading">
        <div>
          <strong>Location information detected</strong>
          <span>This image may contain information about where it was taken.</span>
        </div>
        <button type="button" id="locationWarningToggle" aria-expanded="false" aria-controls="locationWarningDetails">
          Why does this matter?
        </button>
      </div>
      <p id="locationWarningDetails" hidden>
        This image contains recognized location metadata. It may reveal
        where the photograph was taken, potentially including private
        places such as your home or workplace. Review the information
        before sharing the original image.
      </p>
    </div>

    <div class="metadata-clean-action">
      <div>
        <h3>Remove image metadata</h3>
        <p>Re-encode the image in your browser and prepare a cleaned copy.</p>
      </div>
      <button type="button" id="cleanButton" class="metadata-button metadata-button-primary" disabled>
        Clean image
      </button>
    </div>

  </section>

  <div class="metadata-status" aria-live="polite">
    <span class="metadata-status-indicator" aria-hidden="true"></span>
    <p id="statusMessage" role="status"></p>
  </div>

  <a id="downloadLink" class="metadata-download-link" hidden>
    <span>Download cleaned image</span>
    <span aria-hidden="true">↓</span>
  </a>

  <section id="cleaningReport" class="cleaning-report" hidden>
    <div class="metadata-section-heading">
      <span class="metadata-step">03 / RESULT</span>
      <h2>Cleaning report</h2>
      <p>Review the output file and the metadata detected before cleaning.</p>
    </div>

    <div class="cleaning-summary">
      <div class="cleaning-summary-item">
        <span>Metadata fields detected</span>
        <strong id="reportMetadataCount">—</strong>
      </div>
      <div class="cleaning-summary-item">
        <span>Original file size</span>
        <strong id="reportOriginalSize">—</strong>
      </div>
      <div class="cleaning-summary-item">
        <span>Cleaned file size</span>
        <strong id="reportCleanedSize">—</strong>
      </div>
    </div>

    <details class="cleaning-details">
      <summary>View detected metadata</summary>
      <dl id="reportMetadata" class="metadata-data-list"></dl>
    </details>

  </section>

  <aside class="metadata-notice">
    <span class="metadata-notice-mark" aria-hidden="true">i</span>
    <div>
      <strong>About metadata cleaning</strong>
      <p>
        Detection and removal are best-effort. The image is re-encoded
        locally, but complete metadata removal cannot be guaranteed.
      </p>
    </div>
  </aside>

</div>
{{< /rawhtml >}}
