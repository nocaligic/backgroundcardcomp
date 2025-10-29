import html2canvas from "html2canvas";

const foregroundInput = document.getElementById("foregroundImage");
const foregroundPreview = document.getElementById("foregroundPreview");
const foregroundWrapper = document.querySelector(".foreground-wrapper");
const canvasPresetSelect = document.getElementById("canvasPreset");
const backgroundTypeSelect = document.getElementById("backgroundType");
const backgroundColorInput = document.getElementById("backgroundColor");
const gradientPresetSelect = document.getElementById("gradientPreset");
const patternPresetSelect = document.getElementById("patternPreset");
const backgroundImageInput = document.getElementById("backgroundImage");
const downloadButton = document.getElementById("downloadButton");
const cornerRadiusInput = document.getElementById("cornerRadius");
const cornerRadiusValue = document.getElementById("cornerRadiusValue");
const gradientColorStartInput = document.getElementById("gradientColorStart");
const gradientColorEndInput = document.getElementById("gradientColorEnd");
const gradientAngleInput = document.getElementById("gradientAngle");
const gradientAngleValue = document.getElementById("gradientAngleValue");

const previewBackground = document.getElementById("previewBackground");

const backgroundControls = document.querySelectorAll("[data-background-control]");

const gradientPresets = {
  sunset: "linear-gradient(135deg, #ff6a00, #c21fff)",
  twilight: "linear-gradient(140deg, #0b1f4b, #6d2ae8)",
  tropical: "linear-gradient(135deg, #ff8a00, #00d9ff)",
  cool: "linear-gradient(135deg, #0f172a, #1d4ed8)",
};

const patternPresets = {
  grid: {
    backgroundColor: "#090f1f",
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
  },
  dots: {
    backgroundColor: "#0c1428",
    backgroundImage:
      "radial-gradient(circle, rgba(255,255,255,0.18) 0.5px, transparent 0.5px)",
    backgroundSize: "26px 26px",
  },
  chevron: {
    backgroundColor: "#0a101f",
    backgroundImage:
      "repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 16px)",
    backgroundSize: "32px 32px",
  },
  stripes: {
    backgroundColor: "#081022",
    backgroundImage: "repeating-linear-gradient(120deg, rgba(255,255,255,0.14) 0 3px, transparent 3px 18px)",
    backgroundSize: "32px 32px",
  },
  waves: {
    backgroundColor: "#0d1530",
    backgroundImage:
      "radial-gradient( circle at 0% 50%, rgba(255,255,255,0.12) 0 12%, transparent 12% 100%), radial-gradient( circle at 100% 50%, rgba(255,255,255,0.12) 0 12%, transparent 12% 100%)",
    backgroundSize: "80px 40px",
    backgroundPosition: "0 0, 40px 20px",
  },
  crosshatch: {
    backgroundColor: "#0b1428",
    backgroundImage:
      "linear-gradient(45deg, rgba(255,255,255,0.08) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.08) 75%), linear-gradient(-45deg, rgba(255,255,255,0.08) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.08) 75%)",
    backgroundSize: "36px 36px",
  },
  noise: {
    backgroundColor: "#0d111f",
    backgroundImage:
      "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 100 100%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22 opacity=%220.25%22/%3E%3C/svg%3E')",
    backgroundSize: "180px 180px",
  },
  hex: {
    backgroundColor: "#0c162e",
    backgroundImage:
      "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2346.19%22 viewBox=%220 0 40 46.19%22%3E%3Cpath fill=%22none%22 stroke=%22rgba(255,255,255,0.12)%22 stroke-width=%221.5%22 d=%22M20 1 39 12.55v20.09L20 44.19 1 32.64V12.55Z%22/%3E%3C/svg%3E')",
    backgroundSize: "48px 55px",
  },
};

const state = {
  backgroundImageDataUrl: "",
  foregroundDataUrl: "",
  originalForegroundDataUrl: "",
  cornerRadius: Number(localStorage.getItem("bcc_corner_radius")) || 28,
  gradientConfig: JSON.parse(localStorage.getItem("bcc_gradient")) || {
    preset: "sunset",
    start: "#ff6a00",
    end: "#c21fff",
    angle: 135,
  },
};

const canvasPresets = {
  landscape: {
    width: 1920,
    height: 1080,
  },
  square: {
    width: 1080,
    height: 1080,
  },
  portrait: {
    width: 1080,
    height: 1350,
  },
  story: {
    width: 1080,
    height: 1920,
  },
};

const customGradients = {
  sunset: { start: "#ff6a00", end: "#c21fff", angle: 135 },
  twilight: { start: "#0b1f4b", end: "#6d2ae8", angle: 140 },
  tropical: { start: "#ff8a00", end: "#00d9ff", angle: 135 },
  cool: { start: "#0f172a", end: "#1d4ed8", angle: 135 },
};

function readFileAsDataURL(file, onLoad) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => onLoad(reader.result);
  reader.readAsDataURL(file);
}

function updateForegroundPreview(dataUrl) {
  if (dataUrl) {
    foregroundPreview.src = dataUrl;
    foregroundWrapper.classList.add("has-image");
    downloadButton.disabled = false;
  } else {
    foregroundPreview.removeAttribute("src");
    foregroundWrapper.classList.remove("has-image");
    downloadButton.disabled = true;
  }
}

function applyCornerRadius(radius) {
  const clamped = Math.max(0, Math.min(60, radius));
  foregroundWrapper.style.setProperty("--foreground-radius", `${clamped}px`);
  cornerRadiusValue.textContent = `${clamped}px`;
  localStorage.setItem("bcc_corner_radius", String(clamped));
}

function syncCornerRadiusControl() {
  cornerRadiusInput.value = state.cornerRadius;
  applyCornerRadius(state.cornerRadius);
}

function updateBackgroundControlsVisibility() {
  const selectedType = backgroundTypeSelect.value;
  backgroundControls.forEach((control) => {
    const isVisible = control.dataset.backgroundControl === selectedType;
    control.style.display = isVisible ? "flex" : "none";
  });
}

function applyBackground() {
  const type = backgroundTypeSelect.value;
  previewBackground.dataset.mode = type;

  previewBackground.style.background = "";
  previewBackground.style.backgroundColor = "";
  previewBackground.style.backgroundImage = "";
  previewBackground.style.backgroundSize = "";
  previewBackground.style.backgroundRepeat = "";
  previewBackground.style.backgroundPosition = "";

  if (type === "gradient") {
    const preset = gradientPresetSelect.value;
    if (preset !== "custom" && customGradients[preset]) {
      const { start, end, angle } = customGradients[preset];
      gradientColorStartInput.value = start;
      gradientColorEndInput.value = end;
      gradientAngleInput.value = angle;
      gradientAngleValue.textContent = `${angle}°`;
      state.gradientConfig = { preset, start, end, angle };
    }

    const gradientString = `linear-gradient(${state.gradientConfig.angle}deg, ${state.gradientConfig.start}, ${state.gradientConfig.end})`;
    previewBackground.style.background = gradientString;
    return;
  }

  if (type === "color") {
    previewBackground.style.background = backgroundColorInput.value;
    return;
  }

  if (type === "pattern") {
    const preset = patternPresetSelect.value;
    const pattern = patternPresets[preset] || patternPresets.grid;
    previewBackground.style.backgroundColor = pattern.backgroundColor;
    previewBackground.style.backgroundImage = pattern.backgroundImage;
    previewBackground.style.backgroundSize = pattern.backgroundSize;
    previewBackground.style.backgroundRepeat = "repeat";
    previewBackground.style.backgroundPosition = "center";
    return;
  }

  if (type === "image") {
    if (state.backgroundImageDataUrl) {
      previewBackground.style.backgroundImage = `url(${state.backgroundImageDataUrl})`;
      previewBackground.style.backgroundSize = "cover";
      previewBackground.style.backgroundPosition = "center";
    } else {
      previewBackground.style.background = gradientPresets.sunset;
    }
  }
}

async function downloadComposition() {
  try {
    downloadButton.disabled = true;
    downloadButton.textContent = "Generating...";
    
    const canvas = await html2canvas(previewBackground, {
      backgroundColor: null, // transparent
      scale: 2,
    });
    
    const dataUrl = canvas.toDataURL("image/png");
    
    const link = document.createElement("a");
    const preset = canvasPresetSelect.value;
    link.download = `background-card-${preset}-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    
    downloadButton.textContent = "Download composition";
    downloadButton.disabled = false;
  } catch (error) {
    console.error("Download failed:", error);
    downloadButton.textContent = "Download failed";
    setTimeout(() => {
      downloadButton.textContent = "Download composition";
      downloadButton.disabled = false;
    }, 2000);
  }
}

foregroundInput.addEventListener("change", () => {
  const file = foregroundInput.files?.[0];
  readFileAsDataURL(file, (result) => {
    state.originalForegroundDataUrl = result;
    state.foregroundDataUrl = result;
    updateForegroundPreview(result);
  });
});

cornerRadiusInput.addEventListener("input", (event) => {
  const radius = Number(event.target.value);
  state.cornerRadius = radius;
  applyCornerRadius(radius);
});

downloadButton.addEventListener("click", downloadComposition);

canvasPresetSelect.addEventListener("change", () => {
  const presetKey = canvasPresetSelect.value;
  const preset = canvasPresets[presetKey] || canvasPresets.landscape;

  previewBackground.style.setProperty("--canvas-aspect", `${preset.width} / ${preset.height}`);

  // tune max width and padding so portrait/story don't fill the page
  if (presetKey === "portrait" || presetKey === "story") {
    previewBackground.style.setProperty("--canvas-max-width", "620px");
    previewBackground.style.setProperty("--canvas-padding", "48px");
    foregroundWrapper.style.setProperty("--foreground-max-width", "78%");
    foregroundWrapper.style.setProperty("--foreground-max-height", "78%");
  } else if (presetKey === "square") {
    previewBackground.style.setProperty("--canvas-max-width", "680px");
    previewBackground.style.setProperty("--canvas-padding", "52px");
    foregroundWrapper.style.setProperty("--foreground-max-width", "82%");
    foregroundWrapper.style.setProperty("--foreground-max-height", "82%");
  } else {
    previewBackground.style.setProperty("--canvas-max-width", "760px");
    previewBackground.style.setProperty("--canvas-padding", "56px");
    foregroundWrapper.style.setProperty("--foreground-max-width", "88%");
    foregroundWrapper.style.setProperty("--foreground-max-height", "88%");
  }
});

backgroundTypeSelect.addEventListener("change", () => {
  updateBackgroundControlsVisibility();
  applyBackground();
});

backgroundColorInput.addEventListener("input", applyBackground);
gradientPresetSelect.addEventListener("change", () => {
  state.gradientConfig.preset = gradientPresetSelect.value;
  localStorage.setItem("bcc_gradient", JSON.stringify(state.gradientConfig));
  applyBackground();
});
patternPresetSelect.addEventListener("change", applyBackground);

gradientColorStartInput.addEventListener("input", () => {
  state.gradientConfig.start = gradientColorStartInput.value;
  state.gradientConfig.preset = "custom";
  gradientPresetSelect.value = "custom";
  localStorage.setItem("bcc_gradient", JSON.stringify(state.gradientConfig));
  applyBackground();
});

gradientColorEndInput.addEventListener("input", () => {
  state.gradientConfig.end = gradientColorEndInput.value;
  state.gradientConfig.preset = "custom";
  gradientPresetSelect.value = "custom";
  localStorage.setItem("bcc_gradient", JSON.stringify(state.gradientConfig));
  applyBackground();
});

gradientAngleInput.addEventListener("input", () => {
  const angle = Number(gradientAngleInput.value);
  state.gradientConfig.angle = angle;
  gradientAngleValue.textContent = `${angle}°`;
  state.gradientConfig.preset = "custom";
  gradientPresetSelect.value = "custom";
  localStorage.setItem("bcc_gradient", JSON.stringify(state.gradientConfig));
  applyBackground();
});

backgroundImageInput.addEventListener("change", () => {
  const file = backgroundImageInput.files?.[0];
  readFileAsDataURL(file, (result) => {
    state.backgroundImageDataUrl = result;
    applyBackground();
  });
});

updateBackgroundControlsVisibility();
applyBackground();
canvasPresetSelect.dispatchEvent(new Event("change"));
updateForegroundPreview(state.foregroundDataUrl);
syncCornerRadiusControl();
gradientColorStartInput.value = state.gradientConfig.start;
gradientColorEndInput.value = state.gradientConfig.end;
gradientAngleInput.value = state.gradientConfig.angle;
gradientAngleValue.textContent = `${state.gradientConfig.angle}°`;
gradientPresetSelect.value = state.gradientConfig.preset;
