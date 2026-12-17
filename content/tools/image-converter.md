
---
title: "Image Converter"
description: "Convert images between popular formats locally in your browser with Thal Tools."
url: "/tools/image-converter.html"
layout: "single"
tool_css: "tools/media-tools.css"
tool_scripts:
  - "/js/image-converter/image-converter.js"
---

<section class="tool-page">
<header class="page-heading">
<h1>Image Converter</h1>
<p>Convert images between popular formats locally in your browser.</p>
</header>

<div class="tool-controls">
<label for="imageInput">Choose images</label>
<div class="file-actions">
<input type="file" id="imageInput" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" multiple>
<button type="button" id="clearButton" disabled>Clear</button>
</div>
</div>

<p id="selectedFileName" aria-live="polite">No images selected</p>

<section id="converterOptions" hidden>
<div class="metadata-section">
<h2>Conversion settings</h2>

<label for="outputFormat">Output format</label>
<select id="outputFormat">
<option value="image/jpeg">JPEG</option>
<option value="image/png">PNG</option>
<option value="image/webp">WebP</option>
</select>

<label for="quality">Image quality</label>
<input type="range" id="quality" min="10" max="100" value="85">

<span id="qualityValue">85%</span>
<p id="qualityDescription">Quality adjustment applies to JPEG and WebP.</p>
</div>

<div id="imageList"></div>

<button type="button" id="convertButton" disabled>Convert images</button>
</section>

<p id="statusMessage" role="status" aria-live="polite"></p>

<section id="conversionResults" hidden>
<h2>Converted images</h2>
<div id="resultsList"></div>
</section>
</section>

<aside class="metadata-notice">
<strong>About image conversion</strong>
<p>
Images are processed locally in your browser. No files are uploaded to
a server. Conversion may affect image quality or metadata.
</p>
</aside>
