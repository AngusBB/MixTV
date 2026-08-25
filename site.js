const benchmarks = {
  dog: "Dog",
  painting: "Painting",
  mosaic: "Mosaic",
  cameraman: "Cameraman"
};

const noiseSettings = [
  { label: "Gaussian", slug: "gaussian", group: "Single noise" },
  { label: "Salt & pepper", slug: "salt-pepper", group: "Single noise" },
  { label: "Poisson", slug: "poisson", group: "Single noise" },
  { label: "Speckle", slug: "speckle", group: "Single noise" },
  { label: "Uniform", slug: "uniform", group: "Single noise" },
  { label: "Gaussian + Salt & pepper", slug: "gaussian-salt-pepper", group: "Gaussian first" },
  { label: "Gaussian + Poisson", slug: "gaussian-poisson", group: "Gaussian first" },
  { label: "Gaussian + Speckle", slug: "gaussian-speckle", group: "Gaussian first" },
  { label: "Gaussian + Uniform", slug: "gaussian-uniform", group: "Gaussian first" },
  { label: "Salt & pepper + Gaussian", slug: "salt-pepper-gaussian", group: "Salt & pepper first" },
  { label: "Salt & pepper + Poisson", slug: "salt-pepper-poisson", group: "Salt & pepper first" },
  { label: "Salt & pepper + Speckle", slug: "salt-pepper-speckle", group: "Salt & pepper first" },
  { label: "Salt & pepper + Uniform", slug: "salt-pepper-uniform", group: "Salt & pepper first" },
  { label: "Poisson + Gaussian", slug: "poisson-gaussian", group: "Poisson first" },
  { label: "Poisson + Salt & pepper", slug: "poisson-salt-pepper", group: "Poisson first" },
  { label: "Poisson + Speckle", slug: "poisson-speckle", group: "Poisson first" },
  { label: "Poisson + Uniform", slug: "poisson-uniform", group: "Poisson first" },
  { label: "Speckle + Gaussian", slug: "speckle-gaussian", group: "Speckle first" },
  { label: "Speckle + Salt & pepper", slug: "speckle-salt-pepper", group: "Speckle first" },
  { label: "Speckle + Poisson", slug: "speckle-poisson", group: "Speckle first" },
  { label: "Speckle + Uniform", slug: "speckle-uniform", group: "Speckle first" },
  { label: "Uniform + Gaussian", slug: "uniform-gaussian", group: "Uniform first" },
  { label: "Uniform + Salt & pepper", slug: "uniform-salt-pepper", group: "Uniform first" },
  { label: "Uniform + Poisson", slug: "uniform-poisson", group: "Uniform first" },
  { label: "Uniform + Speckle", slug: "uniform-speckle", group: "Uniform first" }
];

const experiment = { benchmark: "dog", noiseIndex: 10 };
const benchmarkTabs = [...document.querySelectorAll(".benchmark-tab")];
const noiseSelect = document.querySelector("#noise-select");
const noiseChips = document.querySelector("#noise-chips");
const resultTitle = document.querySelector("#result-title");
const resultKicker = document.querySelector("#result-kicker");
const resultImage = document.querySelector("#result-image");
const resultLink = document.querySelector("#result-link");
const openResult = document.querySelector("#open-result");
const galleryDetails = document.querySelector("#gallery-details");
const gallerySummary = document.querySelector("#gallery-summary");
const galleryGrid = document.querySelector("#gallery-grid");
let renderedGallery = "";

function imagePath(benchmark, slug) {
  return `assets/experiments/${benchmark}-${slug}.webp`;
}

function renderNoiseControls() {
  const groups = [...new Set(noiseSettings.map((item) => item.group))];

  groups.forEach((groupName) => {
    const group = document.createElement("optgroup");
    group.label = groupName;

    noiseSettings.forEach((item, index) => {
      if (item.group !== groupName) return;
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = item.label;
      group.appendChild(option);
    });

    noiseSelect.appendChild(group);
  });

  noiseSettings.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "noise-option";
    button.type = "button";
    button.textContent = item.label;
    button.dataset.noiseIndex = String(index);
    button.setAttribute("aria-pressed", index === experiment.noiseIndex ? "true" : "false");
    button.addEventListener("click", () => {
      experiment.noiseIndex = index;
      updateExperiment();
    });
    noiseChips.appendChild(button);
  });
}

function updateExperiment() {
  const noise = noiseSettings[experiment.noiseIndex];
  const benchmarkLabel = benchmarks[experiment.benchmark];
  const path = imagePath(experiment.benchmark, noise.slug);

  resultTitle.textContent = `${benchmarkLabel} · ${noise.label}`;
  resultKicker.textContent = `Experiment ${String(experiment.noiseIndex + 1).padStart(2, "0")} of 25`;
  resultImage.src = path;
  resultImage.alt = `Denoising comparison on the ${benchmarkLabel.toLowerCase()} benchmark with ${noise.label.toLowerCase()} noise`;
  resultLink.href = path;
  openResult.href = path;
  noiseSelect.value = String(experiment.noiseIndex);

  benchmarkTabs.forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.benchmark === experiment.benchmark ? "true" : "false");
  });

  document.querySelectorAll(".noise-option").forEach((button) => {
    const isActive = Number(button.dataset.noiseIndex) === experiment.noiseIndex;
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  gallerySummary.textContent = `View all 25 ${benchmarkLabel} results`;
  if (galleryDetails.open) renderGallery();
}

function renderGallery() {
  if (renderedGallery === experiment.benchmark) return;
  galleryGrid.replaceChildren();

  noiseSettings.forEach((noise) => {
    const figure = document.createElement("figure");
    const link = document.createElement("a");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    const path = imagePath(experiment.benchmark, noise.slug);

    link.href = path;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    image.src = path;
    image.loading = "lazy";
    image.width = 2400;
    image.height = 1238;
    image.alt = `${benchmarks[experiment.benchmark]} denoising comparison: ${noise.label}`;
    caption.textContent = noise.label;

    link.appendChild(image);
    figure.append(link, caption);
    galleryGrid.appendChild(figure);
  });

  renderedGallery = experiment.benchmark;
}

benchmarkTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    experiment.benchmark = tab.dataset.benchmark;
    renderedGallery = "";
    updateExperiment();
  });
});

noiseSelect.addEventListener("change", () => {
  experiment.noiseIndex = Number(noiseSelect.value);
  updateExperiment();
});

document.querySelector("#previous-result").addEventListener("click", () => {
  experiment.noiseIndex = (experiment.noiseIndex - 1 + noiseSettings.length) % noiseSettings.length;
  updateExperiment();
});

document.querySelector("#next-result").addEventListener("click", () => {
  experiment.noiseIndex = (experiment.noiseIndex + 1) % noiseSettings.length;
  updateExperiment();
});

galleryDetails.addEventListener("toggle", () => {
  if (galleryDetails.open) renderGallery();
});

document.querySelector("#copy-citation").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const citation = document.querySelector("#bibtex").textContent;

  try {
    await navigator.clipboard.writeText(citation);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select text";
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("#bibtex"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  window.setTimeout(() => { button.textContent = "Copy"; }, 1800);
});

renderNoiseControls();
updateExperiment();
