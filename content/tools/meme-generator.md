---
title: "Meme Generator"
description: "Create individual memes or combine multiple images into memes locally in your browser."
url: "/tools/meme-generator.html"
layout: "single"
tool_scripts:
  - "/js/meme-generator/meme-generator.js"
---

{{< rawhtml >}}

<div class="meme-generator">
  <div class="meme-workspace">
    <section class="meme-editor">
      <div class="meme-editor-section">
        <div class="meme-section-heading">
          <span class="meme-step">01</span>
          <div>
            <h2>Images</h2>
            <p>Add images and select one to edit.</p>
          </div>
        </div>

        <input type="file" id="imageInput" accept="image/*" multiple hidden>

        <div id="imageGallery" class="meme-gallery" aria-label="Uploaded images">
          <p class="meme-empty-gallery">Your uploaded images will appear here.</p>
        </div>

        <div class="meme-gallery-footer">
          <p id="imageCount" aria-live="polite">No images selected</p>
          <button type="button" id="clearButton" disabled>Clear all</button>
        </div>

        <div class="meme-editor-actions">
          <button type="button" id="removeImageButton" disabled>Remove selected</button>
        </div>
      </div>

      <div class="meme-editor-section">
        <div class="meme-section-heading">
          <span class="meme-step">02</span>
          <div>
            <h2>Composition</h2>
            <p>Choose how your images are arranged.</p>
          </div>
        </div>

        <div class="meme-control-group">
          <label for="memeMode">Creation mode</label>
          <select id="memeMode">
            <option value="individual">Individual meme</option>
            <option value="combined">Combined meme</option>
          </select>
        </div>

        <div id="layoutControls" class="meme-control-group" hidden>
          <label for="memeLayout">Image layout</label>
          <select id="memeLayout">
            <option value="auto">Automatic</option>
            <option value="columns">Side by side</option>
            <option value="rows">Stacked</option>
            <option value="grid">Grid</option>
          </select>
        </div>
      </div>

      <div id="imageTransformControls" class="meme-editor-section" hidden>
        <div class="meme-section-heading">
          <span class="meme-step">03</span>
          <div>
            <h2>Image adjustments</h2>
            <p>Adjust the currently selected image.</p>
          </div>
        </div>

        <div class="meme-control-group">
          <label for="imageFit">Image fitting</label>
          <select id="imageFit">
            <option value="crop">Crop to fill</option>
            <option value="fit">Fit entire image</option>
          </select>
        </div>

        <div class="meme-control-group">
          <label>Image rotation</label>
          <div class="meme-button-row meme-rotation-controls">
            <button type="button" id="rotateLeftButton" disabled>↶ Rotate left</button>
            <button type="button" id="rotateRightButton" disabled>↷ Rotate right</button>
          </div>
        </div>

        <div class="meme-control-group">
          <label>Image order</label>
          <div class="meme-button-row meme-order-controls">
            <button type="button" id="moveImageLeftButton" disabled>← Move earlier</button>
            <button type="button" id="moveImageRightButton" disabled>Move later →</button>
          </div>
        </div>

        <div class="meme-control-group">
          <label for="imageScale">Image scale <span id="imageScaleValue">100%</span></label>
          <input type="range" id="imageScale" min="0.5" max="3" step="0.1" value="1">
        </div>
      </div>

      <div class="meme-editor-section">
        <div class="meme-section-heading">
          <span class="meme-step">04</span>
          <div>
            <h2>Captions</h2>
            <p>Write and position your meme text.</p>
          </div>
        </div>

        <div class="meme-control-group">
          <label for="topText">First caption</label>
          <input type="text" id="topText" placeholder="Enter top caption..." maxlength="160">
        </div>

        <div class="meme-control-group">
          <label for="bottomText">Second caption</label>
          <input type="text" id="bottomText" placeholder="Enter bottom caption..." maxlength="160">
        </div>

        <div class="meme-control-group">
          <label for="captionScope">Caption applies to</label>
          <select id="captionScope">
            <option value="composition">Entire composition</option>
            <option value="selected">Selected image</option>
          </select>
        </div>

        <div class="meme-control-group">
          <label for="topCaptionPosition">First caption position</label>
          <select id="topCaptionPosition">
            <option value="top">Top</option>
            <option value="center">Center</option>
            <option value="bottom">Bottom</option>
            <option value="custom">Custom</option>
          </select>
          <div id="topCaptionCustom" class="meme-custom-position" hidden>
            <label for="topCaptionOffset">Vertical position</label>
            <input type="range" id="topCaptionOffset" min="0" max="100" value="15">
          </div>
        </div>

        <div class="meme-control-group">
          <label for="bottomCaptionPosition">Second caption position</label>
          <select id="bottomCaptionPosition">
            <option value="top">Top</option>
            <option value="center">Center</option>
            <option value="bottom" selected>Bottom</option>
            <option value="custom">Custom</option>
          </select>
          <div id="bottomCaptionCustom" class="meme-custom-position" hidden>
            <label for="bottomCaptionOffset">Vertical position</label>
            <input type="range" id="bottomCaptionOffset" min="0" max="100" value="85">
          </div>
        </div>
      </div>

      <div class="meme-editor-section">
        <div class="meme-section-heading">
          <span class="meme-step">05</span>
          <div>
            <h2>Text appearance</h2>
            <p>Customize the caption styling.</p>
          </div>
        </div>

        <div class="meme-control-group">
          <label for="fontSize">Text size <span id="fontSizeValue">64 px</span></label>
          <input type="range" id="fontSize" min="28" max="100" value="64">
        </div>

        <div class="meme-color-controls">
          <div class="meme-control-group">
            <label for="textColor">Text color</label>
            <input type="color" id="textColor" value="#ffffff">
          </div>
          <div class="meme-control-group">
            <label for="outlineColor">Outline color</label>
            <input type="color" id="outlineColor" value="#000000">
          </div>
        </div>

        <div class="meme-editor-actions">
          <button type="button" id="resetTextButton">Reset captions</button>
        </div>
      </div>
    </section>

    <section class="meme-preview-section">
      <div class="meme-preview-sticky">
        <div class="meme-section-heading">
          <div>
            <h2>Preview</h2>
            <p>Your meme updates as you edit it.</p>
          </div>
          <span class="meme-preview-label">LIVE PREVIEW</span>
        </div>

        <div class="meme-canvas-container">
          <canvas id="memeCanvas" width="1200" height="1200" hidden aria-label="Meme preview"></canvas>
          <p id="canvasPlaceholder">Upload images to start creating.</p>
        </div>

        <div class="meme-export-controls">
          <div class="meme-control-group">
            <label for="exportFormat">Export format</label>
            <select id="exportFormat">
              <option value="image/png">PNG</option>
              <option value="image/jpeg">JPEG</option>
            </select>
          </div>
          <button type="button" id="downloadButton" disabled>Download meme</button>
        </div>

        <p id="memeStatus" class="meme-status" role="status" aria-live="polite"></p>
        <p class="meme-privacy-note">Your images are processed locally in your browser. Nothing is uploaded.</p>
      </div>
    </section>

  </div>
</div>
{{< /rawhtml >}}
