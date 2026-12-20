---
title: "Document Compressor"
description: "Compress PDF, Office documents and ZIP archives locally in your browser."
url: "/tools/document-compressor.html"
layout: "single"
tool_scripts:
  - "/js/vendor/fflate.js"
  - "/js/document-compressor/document-compressor.js"
---

{{< rawhtml >}}

<div class="document-compressor">
  <div class="compressor-workspace">

    <section class="compressor-editor">

      <div class="compressor-upload">
        <div class="compressor-upload-area" id="uploadArea">
          <span class="upload-icon">↑</span>
          <h2>Drop your documents here</h2>
          <p>Choose files from your device to get started.</p>
          <button type="button" id="chooseFilesButton">Choose files</button>
          <span class="upload-formats">PDF, ZIP, DOCX, PPTX, XLSX and more</span>
        </div>

        <input
          type="file"
          id="fileInput"
          accept=".pdf,.zip,.docx,.pptx,.xlsx,.odt,.ods,.odp,.epub"
          multiple
          hidden
        >
      </div>

      <div class="compressor-file-header">
        <div>
          <h2>Selected files</h2>
          <p>Your files stay on this device.</p>
        </div>
        <button type="button" id="clearButton" disabled>Clear all</button>
      </div>

      <div id="fileList" class="compressor-file-list" aria-label="Selected documents">
        <p class="compressor-empty-list">Your selected documents will appear here.</p>
      </div>

      <p id="fileCount" aria-live="polite">No files selected</p>

      <div class="compressor-settings">
        <div class="compressor-section-heading">
          <h2>Compression settings</h2>
          <p>Adjust how your documents are processed.</p>
        </div>

        <div class="compressor-control-group">
          <label for="compressionLevel">Compression level</label>
          <select id="compressionLevel">
            <option value="light">Light — Preserve quality</option>
            <option value="balanced" selected>Balanced — Recommended</option>
            <option value="strong">Strong — Smaller files</option>
          </select>
          <p id="compressionDescription">
            ZIP-based documents use the selected compression level. PDFs
            receive lossless structural optimization by default.
          </p>
        </div>

        <div class="compressor-control-group">
          <label for="outputHandling">When compression increases size</label>
          <select id="outputHandling">
            <option value="original" selected>Keep the original file</option>
            <option value="compressed">Keep the compressed output</option>
          </select>
        </div>

        <div class="compressor-control-group compressor-pdf-settings">
          <label class="compressor-checkbox-label" for="pdfImageOptimization">
            <input type="checkbox" id="pdfImageOptimization">
            <span>Optimize embedded PDF images</span>
          </label>
          <p>
            Recompress supported JPEG images for smaller PDFs. This may
            reduce image quality. Text and document structure are preserved.
          </p>

          <label for="pdfImageQuality">Image quality</label>
          <select id="pdfImageQuality" disabled>
            <option value="0.88">High quality</option>
            <option value="0.78" selected>Balanced</option>
            <option value="0.65">Smaller file</option>
          </select>
        </div>

        <div class="compressor-actions">
          <button type="button" id="compressButton" disabled>
            Compress files
          </button>
        </div>

        <p id="compressorStatus" role="status" aria-live="polite"></p>
      </div>

    </section>

    <section class="compressor-results">
      <div class="compressor-section-heading">
        <h2>Compression results</h2>
        <p>Compare original and compressed file sizes.</p>
      </div>

      <div id="resultsPlaceholder">
        <span class="results-placeholder-icon">↗</span>
        <p>Your compression results will appear here.</p>
      </div>

      <div
        id="resultsList"
        class="compressor-results-list"
        aria-label="Compression results"
        hidden
      ></div>

      <div class="compressor-export-actions">
        <button type="button" id="downloadAllButton" disabled>
          Download all
        </button>
      </div>
    </section>

  </div>

  <aside class="compressor-notice">
    <span class="notice-icon">✓</span>
    <div>
      <strong>Private by design</strong>
      <p>
        All supported document processing happens locally in your browser.
        Your files are not uploaded to a server.
      </p>
    </div>
  </aside>
</div>
{{< /rawhtml >}}
