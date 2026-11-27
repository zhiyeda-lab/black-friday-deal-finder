// Filtering and sorting for the deal board. Pure functions over the deal data: the page state (search
// text, category, store, minimum discount, sort order) goes in, the deals to show come out. Nothing here
// touches the network or the DOM, so the same code drives the first render and every keystroke after it.

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savings(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// A deal score for the "best value" sort: deep percentage cuts count most, then the verdict's strength,
// then the dollars saved, so a 67% cut on a $30 gadget does not bury a 40% cut that saves $100.
const VERDICT_RANK = { low: 4, strong: 3, fair: 2, watch: 1 };

export function dealScore(deal) {
  return percentOff(deal) * 10 + VERDICT_RANK[deal.verdict] * 25 + Math.min(savings(deal), 400) / 8;
}

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (percentOff(d) < state.minDiscount) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a) || savings(b) - savings(a),
    score: (a, b) => dealScore(b) - dealScore(a),
    savings: (a, b) => savings(b) - savings(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  }[sort] ?? ((a, b) => percentOff(b) - percentOff(a));
  return [...deals].sort(by);
}

export function filterAndSort(deals, state) {
  return sortDeals(applyFilters(deals, state), state.sort);
}
