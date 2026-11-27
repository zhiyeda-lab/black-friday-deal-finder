// CheckedDeals board wiring: reads the filter state (from the controls, or from the page address so a
// view can be linked and screenshotted), renders the grid or one deal's page on hash routes, and keeps
// every control live. The deals are all in deals.js, so the board works with no network at all.
//
//   #/             the board, with search and filters
//   #/deal/<id>    one deal, with its verdict evidence
//
// window.__shotReady is false while a view renders and true once it is on screen, so a screenshot script
// knows when to capture.

import { deals } from "./deals.js";
import { categoriesOf, filterAndSort, storesOf } from "./filters.js";
import { checkedLabel, detailHtml, gridHtml, missingHtml } from "./render.js";

const app = document.getElementById("app");
const count = document.getElementById("count");
const stats = document.getElementById("stats");
const controls = {
  q: document.getElementById("q"),
  category: document.getElementById("category"),
  store: document.getElementById("store"),
  discount: document.getElementById("discount"),
  sort: document.getElementById("sort"),
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = allLabel;
  select.appendChild(all);
  for (const value of values) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = value;
    select.appendChild(opt);
  }
}

fillSelect(controls.category, categoriesOf(deals), "All categories");
fillSelect(controls.store, storesOf(deals), "All stores");

// A linked view may carry its filters in the address (?store=Walmart&min=40&sort=savings&q=lego), which
// is also how the maker's screenshots show the filters working.
const params = new URLSearchParams(location.search);
if (params.get("q")) controls.q.value = params.get("q");
if (params.get("category")) controls.category.value = params.get("category");
if (params.get("store")) controls.store.value = params.get("store");
if (params.get("min")) controls.discount.value = params.get("min");
if (params.get("sort")) controls.sort.value = params.get("sort");

function state() {
  return {
    query: controls.q.value,
    category: controls.category.value,
    store: controls.store.value,
    minDiscount: Number(controls.discount.value),
    sort: controls.sort.value,
  };
}

function renderStats() {
  const stores = storesOf(deals).length;
  const categories = categoriesOf(deals).length;
  const lows = deals.filter((d) => d.verdict === "low").length;
  stats.innerHTML = `<div><strong>${deals.length}</strong><span>deals, all checked</span></div>
<div><strong>${stores}</strong><span>stores compared</span></div>
<div><strong>${categories}</strong><span>categories</span></div>
<div><strong>${lows}</strong><span>true lows found</span></div>
<div><strong>${checkedLabel(deals[0].checked)}</strong><span>board last checked</span></div>`;
}

function renderBoard() {
  const shown = filterAndSort(deals, state());
  count.textContent = `Showing ${shown.length} of ${deals.length} checked deals`;
  app.innerHTML = gridHtml(shown, deals.length);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  document.body.classList.toggle("is-detail", Boolean(match));
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = found ? `${found.title} | CheckedDeals` : "Not on the board | CheckedDeals";
    app.innerHTML = found ? detailHtml(found) : missingHtml();
    count.textContent = "";
    window.scrollTo(0, 0);
  } else {
    document.title = "CheckedDeals — Black Friday deals, verified by hand";
    renderBoard();
  }
  window.__shotReady = true;
}

for (const el of Object.values(controls)) {
  el.addEventListener("input", renderBoard);
  el.addEventListener("change", renderBoard);
}
window.addEventListener("hashchange", render);

renderStats();
render();
