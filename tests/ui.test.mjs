// User-interface checks against the built Worker in dist/ (run `npm test`, which builds first).
import assert from "node:assert/strict";
import test from "node:test";

async function loadWorker() {
  const url = new URL("../dist/server/index.js", import.meta.url);
  url.searchParams.set("t", `${process.pid}-${Date.now()}-${Math.random()}`);
  return (await import(url.href)).default;
}

const assets = { fetch: async () => new Response("Not found", { status: 404 }) };
const ctx = { waitUntil() {}, passThroughOnException() {} };

async function page(path) {
  const worker = await loadWorker();
  const response = await worker.fetch(new Request(`https://mbm.test${path}`, { headers: { accept: "text/html" } }), { ASSETS: assets }, ctx);
  assert.equal(response.status, 200, path);
  return response.text();
}

/** Visible text of a page: scripts, styles and tags removed, common entities decoded. */
function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, "\"")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
}

test("every page has the theme switcher and the theme-init script in <head>", async () => {
  for (const path of ["/", "/projects/calibre-blockchain", "/contact", "/company"]) {
    const html = await page(path);
    assert.match(html, /data-theme-switcher/, `${path}: theme switcher button`);
    assert.match(html, /class="theme-toggle"/, `${path}: theme toggle`);
    for (const label of ["Dark blue", "Dark grey", "White"]) assert.ok(html.includes(label), `${path}: theme option ${label}`);
    const head = html.slice(0, html.indexOf("</head>"));
    assert.match(head, /<script id="theme-init">/, `${path}: theme-init script runs before first paint`);
    assert.match(head, /localStorage/, `${path}: theme-init reads the saved choice`);
    assert.match(head, /"dark-blue"\)?;?d\.setAttribute|\|\|"dark-blue"/, `${path}: Dark blue is the default for first visits`);
    assert.doesNotMatch(head, /prefers-color-scheme/, `${path}: first visit always shows the brand colour`);
  }
});

test("CALIBRE page uses the settled names and wording", async () => {
  const html = await page("/projects/calibre-blockchain");
  const text = visibleText(html);
  assert.ok(text.includes("Sentinel (CALIBRE's own post-quantum checking algorithm"), "Sentinel explained on first use");
  assert.ok(text.includes("CALIBRE is developed by the CALIBRE community; MBM Technologies is a founding engineering contributor."));
  for (const name of ["Quarion Doric", "Post-Quantum Checkpoint", "CALIBRE Liracoin (CLX)", "clx1q", "tclx1q", "UTXO"]) {
    assert.ok(text.includes(name), `mentions ${name}`);
  }
  assert.ok(text.includes("CALIBRE is in a test phase."), "test-phase notice kept");
  assert.match(html, /\/brand\/calibre-logo-256\.webp/, "official CALIBRE logo shown");
  for (const word of ["Substrate", "Polkadot", "Solidity", "stamp"]) {
    assert.ok(!html.toLowerCase().includes(word.toLowerCase()), `must not contain "${word}"`);
  }
  assert.doesNotMatch(text, /MBM['’]s own Layer 1|Approved validator/i, "old wording removed");
});

test("public build has no local portal links", async () => {
  const html = await page("/");
  assert.doesNotMatch(html, /127\.0\.0\.1:(3031|3900)|localhost:30(01|30)/);
});
