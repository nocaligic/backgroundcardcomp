const foregroundInput = document.getElementById("foregroundImage");
const cardTitleInput = document.getElementById("cardTitle");
const cardSubtitleInput = document.getElementById("cardSubtitle");
const backgroundTypeSelect = document.getElementById("backgroundType");
const backgroundColorInput = document.getElementById("backgroundColor");
const gradientPresetSelect = document.getElementById("gradientPreset");
const patternPresetSelect = document.getElementById("patternPreset");
const backgroundImageInput = document.getElementById("backgroundImage");

const previewBackground = document.getElementById("previewBackground");
const avatarPreview = document.getElementById("avatarPreview");
const cardTitlePreview = document.getElementById("cardTitlePreview");
const cardSubtitlePreview = document.getElementById("cardSubtitlePreview");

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
};

const state = {
  backgroundImageDataUrl: "",
};

function readFileAsDataURL(file, onLoad) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => onLoad(reader.result);
  reader.readAsDataURL(file);
}

function updateAvatarPreview(dataUrl) {
  avatarPreview.style.backgroundImage = dataUrl ? `url(${dataUrl})` : "";
  avatarPreview.classList.toggle("avatar--placeholder", !dataUrl);
}

function updateCardText() {
  cardTitlePreview.textContent = cardTitleInput.value.trim() || "Untitled";
  cardSubtitlePreview.textContent = cardSubtitleInput.value.trim() || "Add a subtitle";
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

  // reset styles before applying a new background
  previewBackground.style.background = "";
  previewBackground.style.backgroundColor = "";
  previewBackground.style.backgroundImage = "";
  previewBackground.style.backgroundSize = "";
  previewBackground.style.backgroundRepeat = "";
  previewBackground.style.backgroundPosition = "";

  if (type === "gradient") {
    const preset = gradientPresetSelect.value;
    const gradient = gradientPresets[preset] || gradientPresets.sunset;
    previewBackground.style.background = gradient;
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
      // fallback if no image selected yet
      previewBackground.style.background = gradientPresets.sunset;
    }
  }
}

foregroundInput.addEventListener("change", () => {
  const file = foregroundInput.files?.[0];
  readFileAsDataURL(file, (result) => {
    updateAvatarPreview(result);
  });
});

cardTitleInput.addEventListener("input", updateCardText);
cardSubtitleInput.addEventListener("input", updateCardText);

backgroundTypeSelect.addEventListener("change", () => {
  updateBackgroundControlsVisibility();
  applyBackground();
});

backgroundColorInput.addEventListener("input", applyBackground);

gradientPresetSelect.addEventListener("change", applyBackground);

patternPresetSelect.addEventListener("change", applyBackground);

backgroundImageInput.addEventListener("change", () => {
  const file = backgroundImageInput.files?.[0];
  readFileAsDataURL(file, (result) => {
    state.backgroundImageDataUrl = result;
    applyBackground();
  });
});

// initialize defaults
updateCardText();
updateBackgroundControlsVisibility();
applyBackground();
