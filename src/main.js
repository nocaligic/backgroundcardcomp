import "./style.css";

const appRoot = document.querySelector("#app");

if (!appRoot) {
  throw new Error("#app mount point is missing");
}

appRoot.innerHTML = `
  <main class="app-shell">
    <header class="app-header">
      <h1>Background Card Composer</h1>
      <p>Upload a foreground image and craft a matching backdrop.</p>
    </header>

    <section class="controls-panel">
      <div class="control-group">
        <label for="foregroundImage">Foreground image</label>
        <input type="file" id="foregroundImage" accept="image/*" />
        <p class="hint">Foreground (card) sits centered on the canvas.</p>
      </div>

      <div class="control-group">
        <label for="cornerRadius">Foreground corner radius</label>
        <input type="range" id="cornerRadius" min="0" max="60" value="28" />
        <p class="hint hint--value"><span id="cornerRadiusValue">28px</span></p>
      </div>

      <div class="control-group">
        <label for="canvasPreset">Canvas preset</label>
        <select id="canvasPreset">
          <option value="landscape" selected>Landscape (1920 × 1080)</option>
          <option value="square">Square (1080 × 1080)</option>
          <option value="portrait">Portrait (1080 × 1350)</option>
          <option value="story">Story (1080 × 1920)</option>
        </select>
      </div>

      <fieldset class="control-group">
        <legend>Background style</legend>
        <select id="backgroundType">
          <option value="gradient" selected>Gradient</option>
          <option value="color">Solid color</option>
          <option value="pattern">Pattern</option>
          <option value="image">Custom image</option>
        </select>
      </fieldset>

      <div class="control-group" data-background-control="color">
        <label for="backgroundColor">Background color</label>
        <input type="color" id="backgroundColor" value="#ff6a00" />
      </div>

      <div class="control-group" data-background-control="gradient">
        <label for="gradientPreset">Gradient preset</label>
        <select id="gradientPreset">
          <option value="sunset" selected>Sunset Glow</option>
          <option value="twilight">Twilight Neon</option>
          <option value="tropical">Tropical Dawn</option>
          <option value="cool">Cool Horizon</option>
          <option value="custom">Custom</option>
        </select>
      </div>

      <div class="control-group" data-background-control="gradient">
        <label>Gradient colors</label>
        <div class="swatch-row">
          <div class="swatch">
            <span class="swatch__label">Start</span>
            <input type="color" id="gradientColorStart" />
          </div>
          <div class="swatch">
            <span class="swatch__label">End</span>
            <input type="color" id="gradientColorEnd" />
          </div>
        </div>
      </div>

      <div class="control-group" data-background-control="gradient">
        <label for="gradientAngle">Gradient angle</label>
        <input type="range" id="gradientAngle" min="0" max="360" value="135" />
        <p class="hint hint--value"><span id="gradientAngleValue">135°</span></p>
      </div>

      <div class="control-group" data-background-control="pattern">
        <label for="patternPreset">Pattern preset</label>
        <select id="patternPreset">
          <option value="grid" selected>Soft Grid</option>
          <option value="dots">Crisp Dots</option>
          <option value="chevron">Chevron Flow</option>
          <option value="stripes">Diagonal Stripes</option>
          <option value="waves">Wavy Horizon</option>
          <option value="crosshatch">Crosshatch</option>
          <option value="noise">Soft Noise</option>
          <option value="hex">Hex Tiling</option>
        </select>
      </div>

      <div class="control-group" data-background-control="image">
        <label for="backgroundImage">Background image</label>
        <input type="file" id="backgroundImage" accept="image/*" />
      </div>

      <div class="control-group">
        <button id="downloadButton" class="btn-primary" disabled>Download composition</button>
      </div>
    </section>

    <section class="preview-panel">
      <div id="previewBackground" class="preview-background">
        <div class="foreground-wrapper">
          <img id="foregroundPreview" class="foreground-image" alt="Foreground" />
          <p class="foreground-placeholder">Upload a foreground image to preview here.</p>
        </div>
      </div>
    </section>
  </main>
`;

import("./app.js");
