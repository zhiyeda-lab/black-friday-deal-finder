// HTML rendering for the deal board: one card per deal for the grid, and a full page per deal on its hash
// route. Every value from the data is escaped before it reaches the page. The verdict pill is the heart of
// the site: green for a true low, teal for a strong deal, grey for a routine sale, red for buy-with-care.

import { percentOff, savings } from "./filters.js";

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const VERDICTS = {
  low: { label: "TRUE LOW", hint: "Lowest price tracked anywhere" },
  strong: { label: "STRONG DEAL", hint: "A genuinely deep cut" },
  fair: { label: "FAIR SALE", hint: "Real, but routine" },
  watch: { label: "CHECK FIRST", hint: "Real price, read the note" },
};

export function checkedLabel(iso) {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Hong_Kong" });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Hong_Kong" });
  return `${date}, ${time} HKT`;
}

// The grid cards are narrow, so their check stamp drops the year and seconds to stay on one line; the
// detail page and the board header use the full label above.
export function checkedShort(iso) {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Hong_Kong" });
  const time = d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Hong_Kong" });
  return `${date}, ${time} HKT`;
}

export function cardHtml(deal) {
  const v = VERDICTS[deal.verdict];
  return `<article class="card" data-verdict="${deal.verdict}">
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="off">-${percentOff(deal)}%</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="blurb">${escapeHtml(deal.blurb)}</p>
  <div class="price-row">
    <span class="price">${usd(deal.price)}</span>
    <s class="was">${usd(deal.was)}</s>
    <span class="save">Save ${usd(savings(deal))}</span>
  </div>
  <div class="pill pill-${deal.verdict}" title="${escapeHtml(v.hint)}">${v.label}</div>
  <div class="card-meta">
    <span>${escapeHtml(deal.category)}</span>
    <span>Checked ${checkedShort(deal.checked)}</span>
  </div>
  <div class="card-actions">
    <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
    <a class="details" href="#/deal/${encodeURIComponent(deal.id)}">Why this verdict</a>
  </div>
</article>`;
}

export function gridHtml(shown, total) {
  if (shown.length === 0) {
    return `<div class="empty"><h2>No deal matches those filters</h2><p>Try a lower minimum discount or a different store — every deal on this board was checked by hand, so the board stays small on purpose.</p></div>`;
  }
  return `<div class="grid">${shown.map(cardHtml).join("")}</div>`;
}

export function detailHtml(deal) {
  const v = VERDICTS[deal.verdict];
  return `<article class="detail">
  <a class="back" href="#/">← All deals</a>
  <div class="card-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="off">-${percentOff(deal)}%</span>
  </div>
  <h1>${escapeHtml(deal.title)}</h1>
  <p class="blurb big">${escapeHtml(deal.blurb)}</p>
  <div class="price-row big">
    <span class="price">${usd(deal.price)}</span>
    <s class="was">${usd(deal.was)}</s>
    <span class="save">Save ${usd(savings(deal))}</span>
  </div>
  <section class="verdict-box verdict-${deal.verdict}">
    <h2><span class="pill pill-${deal.verdict}">${v.label}</span> Is it really a deal?</h2>
    <p>${escapeHtml(deal.verdictNote)}</p>
  </section>
  <dl class="facts">
    <div><dt>Store</dt><dd>${escapeHtml(deal.store)}</dd></div>
    <div><dt>Category</dt><dd>${escapeHtml(deal.category)}</dd></div>
    <div><dt>Price checked</dt><dd>${checkedLabel(deal.checked)}</dd></div>
    <div><dt>Price read at</dt><dd>${escapeHtml(deal.source)}</dd></div>
  </dl>
  <a class="buy big" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} →</a>
  <p class="fineprint">Prices move fast during Black Friday week. This price was true when checked; the store page is the final word.</p>
</article>`;
}

export function missingHtml() {
  return `<article class="detail"><a class="back" href="#/">← All deals</a><h1>That deal is not on the board</h1><p>It may have sold out and been pulled. <a href="#/">Back to every checked deal</a>.</p></article>`;
}
