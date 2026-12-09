"use strict";

const results = document.querySelectorAll(".card");
const topics = document.querySelectorAll("[data-topic]");
const sourceButtons = document.querySelectorAll("[data-show-source]");
const searchInput = document.querySelector("#query");
const sourceFilter = document.querySelector("#source-filter");
const resultCount = document.querySelector("#result-count");
const empty = document.querySelector("#empty");
let selectedTopic = "all";

function normalize(value) {
  return value.normalize("NFKC").toLowerCase();
}

const catalog = Array.from(results, (element) => ({
  element,
  category: element.dataset.category,
  source: element.dataset.source,
  haystack: normalize(element.textContent + " " + element.dataset.keywords),
}));

function renderResults() {
  const keywords = normalize(searchInput.value).trim().split(/\s+/).filter(Boolean);
  const selectedSource = sourceFilter.value;
  let visibleCount = 0;

  for (const { element, category, source, haystack } of catalog) {
    const matchesTopic = selectedTopic === "all" || category === selectedTopic;
    const matchesSource = selectedSource === "all" || source === selectedSource;
    const matchesSearch = keywords.every((word) => haystack.includes(word));
    element.hidden = !(matchesTopic && matchesSource && matchesSearch);
    if (!element.hidden) visibleCount += 1;
  }

  for (const button of topics) {
    button.setAttribute("aria-pressed", String(button.dataset.topic === selectedTopic));
  }
  resultCount.textContent = visibleCount + " 条资料";
  empty.hidden = visibleCount > 0;
}

for (const button of topics) {
  button.addEventListener("click", () => {
    selectedTopic = button.dataset.topic;
    renderResults();
  });
}

for (const button of sourceButtons) {
  button.addEventListener("click", () => {
    selectedTopic = "all";
    sourceFilter.value = button.dataset.showSource;
    searchInput.value = "";
    renderResults();
    document.querySelector("#catalog").scrollIntoView();
    searchInput.focus({ preventScroll: true });
  });
  button.hidden = false;
}

searchInput.addEventListener("input", renderResults);
sourceFilter.addEventListener("change", renderResults);
document.querySelector("#reset").addEventListener("click", () => {
  selectedTopic = "all";
  sourceFilter.value = "all";
  searchInput.value = "";
  renderResults();
  searchInput.focus();
});

document.querySelector("#filters").hidden = false;
document.querySelector("#topic-filter").hidden = false;
renderResults();
