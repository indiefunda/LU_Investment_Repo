#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataCode = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
const appCode = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const dossier = fs.readFileSync(path.join(ROOT, "lufax-lu-2031-complete-dossier.md"), "utf8");
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");

// Load data.js and app.js solver functions in isolated VM
const sandbox = {
  window: {},
  document: { addEventListener: () => {} },
  console,
  Math,
  Number,
  Array,
  Object,
  isFinite,
  isNaN
};
vm.createContext(sandbox);
vm.runInContext(dataCode, sandbox);
vm.runInContext(appCode, sandbox);

const LU = sandbox.window.LU_DATA;
const solveScenario = sandbox.solveScenario;
const computeIrr = sandbox.computeIrr;

assert.ok(LU, "LU_DATA must load");
assert.equal(typeof solveScenario, "function", "solveScenario must be defined");
assert.equal(typeof computeIrr, "function", "computeIrr must be defined");

function approx(actual, expected, tol, label) {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `${label}: expected ${expected} (±${tol}), got ${actual}`
  );
}

// 1. Verify Core Share Count, ADS Ratio & Starting TBV Bridge Constants
const m = LU.meta;
assert.equal(m.priceUsd, 8.03, "Market price must be $8.03/ADS");
assert.equal(m.adsRatio, 20, "ADS ratio must be 1 ADS = 20 ordinary shares");
approx(m.adsM, 86.6694, 0.001, "ADS count (M)");
approx(m.mcapUsd, 695.96, 0.05, "Market cap ($M)");
approx(m.q3TbvOwnersRmb, 67468.02, 0.05, "Q3 2026 Standard TBV (RMB M)");
approx(m.q3TbvOwnersRmb - m.estQ4OwnerLossRmb, m.ye26TbvOwnersRmb, 0.01, "Q3 -> YE26E TBV bridge");

// 2. Verify Exact Preset Outputs (Round 3 — CAR-Constrained PACF Upstreaming & Exact 70% + 20 bps Servicing)
const bear = solveScenario({ ...LU.presets.bear });
const base = solveScenario({ ...LU.presets.base });
const bull = solveScenario({ ...LU.presets.bull });

approx(bear.tvUsd, 17.80, 0.01, "Bear 2031 TV");
approx(bear.cumDivsUsd, 1.29, 0.01, "Bear Cum Divs");
approx(bear.moic, 2.38, 0.01, "Bear MOIC");
approx(bear.irr * 100, 19.2, 0.1, "Bear IRR");
approx(bear.y5TbvUsd, 89.01, 0.02, "Bear 2031E Stressed TBV/ADS");
approx(bear.y5NiRmb, 1641, 2, "Bear 2031E NI (RMB M)");
approx(bear.y5PacfCar, 14.7, 0.1, "Bear 2031E PACF CAR");
assert.ok(bear.years[4].pacfDiv100 > 0, "Bear PACF must actively upstream surplus dividends");

approx(base.tvUsd, 45.45, 0.01, "Base 2031 TV");
approx(base.cumDivsUsd, 7.77, 0.01, "Base Cum Divs");
approx(base.moic, 6.63, 0.01, "Base MOIC");
approx(base.irr * 100, 49.3, 0.1, "Base IRR");
approx(base.y5TbvUsd, 113.61, 0.02, "Base 2031E Stressed TBV/ADS");
approx(base.y5NiRmb, 4081, 2, "Base 2031E NI (RMB M)");
approx(base.impliedPe, 6.5, 0.1, "Base Implied 2031E P/E");
approx(base.y5PacfCar, 13.0, 0.1, "Base 2031E PACF CAR");
assert.ok(base.years[0].niOwners < 0, "Base 2027E must conservatively remain loss-making");
assert.equal(base.years[0].netDivUsd, 0, "Base 2027E dividend must be $0");
assert.ok(base.years.every(y => y.pacfImpliedCar >= 12.99), "Base PACF CAR must stay >= 13.0% every year");
assert.ok(base.years[4].pacfDiv100 > 900, "Base PACF must actively upstream surplus dividends with 30% NCI leakage");

approx(bull.tvUsd, 89.67, 0.01, "Bull 2031 TV");
approx(bull.cumDivsUsd, 16.15, 0.01, "Bull Cum Divs");
approx(bull.moic, 13.18, 0.01, "Bull MOIC");
approx(bull.irr * 100, 74.3, 0.1, "Bull IRR");
approx(bull.y5TbvUsd, 128.09, 0.02, "Bull 2031E Stressed TBV/ADS");
approx(bull.y5NiRmb, 6580, 2, "Bull 2031E NI (RMB M)");
approx(bull.y5PacfCar, 13.0, 0.1, "Bull 2031E PACF CAR");
assert.ok(bull.years.every(y => y.pacfImpliedCar >= 12.99), "Bull PACF CAR must stay >= 13.0% every year");

// 3. Verify 4-State Probability-Weighted Returns (20% Cat / 25% Bear / 40% Base / 15% Bull)
const catCfs = [-m.priceUsd, 0, 0, m.catRecoveryUsd, 0, 0];
const catMoic = m.catRecoveryUsd / m.priceUsd;
const catIrr = computeIrr([-m.priceUsd, 0, 0, m.catRecoveryUsd]);
approx(catMoic, 0.31, 0.01, "Catastrophe MOIC");
approx(catIrr * 100, -32.2, 0.1, "Catastrophe 3Y IRR");

const wtdCfs = [0, 1, 2, 3, 4, 5].map(
  i => 0.20 * catCfs[i] + 0.25 * bear.cfs[i] + 0.40 * base.cfs[i] + 0.15 * bull.cfs[i]
);
const wtdCfIrr = computeIrr(wtdCfs) * 100;
const expMoic = 0.20 * catMoic + 0.25 * bear.moic + 0.40 * base.moic + 0.15 * bull.moic;
const avgScenIrr = (0.20 * catIrr + 0.25 * bear.irr + 0.40 * base.irr + 0.15 * bull.irr) * 100;
const annExpMoic = (Math.pow(expMoic, 1 / 5) - 1) * 100;

approx(wtdCfIrr, 42.3, 0.1, "4-State Wtd-CF IRR");
approx(expMoic, 5.28, 0.01, "4-State Exp MOIC");
approx(avgScenIrr, 29.2, 0.1, "4-State Avg Scen IRR");
approx(annExpMoic, 39.5, 0.1, "4-State Ann Exp MOIC");

// 2-State Sandbox default
approx(base.expIrr * 100, 42.9, 0.1, "2-State Sandbox Default IRR");
approx(base.expMoic, 5.36, 0.01, "2-State Sandbox Default MOIC");

// 4. Verify All 12 Cells of 4x3 Exit Matrix + 0.00x Dividend-Only Check
const expectedGrid = {
  bear: { 0.07: [6.23, -1.3], 0.20: [17.80, 19.2], 0.40: [35.61, 36.0], 0.70: [62.31, 51.6] },
  base: { 0.07: [7.95, 16.9], 0.20: [22.72, 33.9], 0.40: [45.45, 49.3], 0.70: [79.53, 64.4] },
  bull: { 0.07: [8.97, 32.9], 0.20: [25.62, 46.6], 0.40: [51.24, 60.2], 0.70: [89.67, 74.3] }
};
for (const [k, cols] of Object.entries(expectedGrid)) {
  for (const [multStr, [expTv, expIrr]] of Object.entries(cols)) {
    const r = solveScenario({ ...LU.presets[k], exitPtbv: Number(multStr) });
    approx(r.tvUsd, expTv, 0.01, `Grid ${k} @ ${multStr}x TV`);
    approx(r.irr * 100, expIrr, 0.1, `Grid ${k} @ ${multStr}x IRR`);
  }
}

const baseZero = solveScenario({ ...LU.presets.base, exitPtbv: 0.00 });
approx(baseZero.tvUsd, 0.00, 0.001, "Base @ 0.00x TV");
approx(baseZero.moic, 0.97, 0.01, "Base @ 0.00x MOIC (Div-Only)");
approx(baseZero.irr * 100, -0.9, 0.1, "Base @ 0.00x IRR (Div-Only)");

// 5. Verify 20,000 Monte-Carlo Slider Combinations Produce Finite Outputs
let seed = 1337;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
for (let i = 0; i < 20000; i++) {
  const params = {
    pacfCagr: i === 0 ? 0 : rand() * 28,
    pacfRoa: i === 0 ? 1.0 : 1.0 + rand() * 2.2,
    sboLoss: i === 0 ? 12.0 : 3.5 + rand() * 8.5,
    tbvHaircutB: i === 0 ? 25.0 : rand() * 25.0,
    payout: Math.round(rand() * 12) * 5,
    exitPtbv: i < 100 ? 0.0 : rand() * 1.2,
    catProb: Math.floor(rand() * 66)
  };
  const r = solveScenario(params);
  assert.ok(Number.isFinite(r.tvUsd) && Number.isFinite(r.irr) && Number.isFinite(r.expIrr), `Non-finite at sample ${i}`);
}

// 6. Verify 32-Entry Regulatory Dataset Integrity & Exact FY2025 20-F SEC URLs
assert.equal(LU.regulations.length, 32, "Regulatory dataset must have 32 entries");
const counts = { cfc2024: 0, doc9: 0, micro: 0, collect2026: 0 };
for (const reg of LU.regulations) {
  counts[reg.layer] = (counts[reg.layer] || 0) + 1;
  const layerMeta = LU.layerSources[reg.layer] || {};
  const srcType = reg.sourceType || layerMeta.sourceType;
  const srcUrl = reg.sourceUrl || layerMeta.sourceUrl;
  assert.ok(srcType && srcType.length > 3, `Missing sourceType on ${reg.id}`);
  assert.ok(srcUrl && srcUrl.startsWith("https://"), `Missing/invalid sourceUrl on ${reg.id}`);
  if (reg.id === "Micro 4x LPR Guide" || reg.id === "PRC Statutory Res.") {
    assert.ok(srcUrl.includes("000119312526194102/d88899d20f.htm"), `${reg.id} must link to audited FY2025 Form 20-F SEC URL`);
  }
}
assert.deepEqual(counts, { cfc2024: 10, doc9: 10, micro: 6, collect2026: 6 }, "Layer entry counts must be 10/10/6/6");

// 7. Verify CSS, HTML, Dossier, README, Summary JSON & Dedicated Cloudflare Token Isolation
assert.ok(css.includes("tr.row-highlight") && css.includes("td.pos") && css.includes("td.neg") && css.includes("td.blue"), "CSS must style row-highlight and td color classes");
assert.ok(css.includes(".timeline.timeline-4") && css.includes(".matrix-pair {\n  display: grid;"), "CSS must define responsive .timeline-4 and display:grid on .matrix-pair");
assert.ok(!html.includes("grid-template-columns:repeat(4"), "index.html must not use inline 4-col grid style on .timeline");
assert.ok(!html.includes("`QFIN`"), "index.html must not contain raw markdown backticks");
assert.ok(html.includes('id="readingProgress"'), "index.html must include id=readingProgress");
assert.ok(html.includes('integrity="sha384-JUh163oCRItcbPme8pYnROHQMC6fNKTBWtRG3I3I0erJkzNgL7uxKlNwcrcFKeqF"'), "Chart.js SRI hash must be present");
assert.ok(html.includes('role="tab"') && html.includes('role="tabpanel"'), "WAI-ARIA tab roles must be present");
assert.ok(html.includes('id="slMult" min="0.00"'), "Exit multiple slider must allow 0.00x");
assert.ok(html.includes("$45.45") && html.includes("+42.3%"), "Round 3 Base target and 4-State Wtd-CF IRR must appear in index.html");
assert.ok(dossier.includes("$45.45") && dossier.includes("+42.3%") && dossier.includes("$72.00"), "Dossier must be synced with Round 3 website");
assert.ok(dossier.includes("000119312526194102/d88899d20f.htm"), "Dossier must link audited FY2025 Form 20-F URL");
assert.ok(html.includes("nfra.gov.cn") && html.includes("gov.cn"), "Primary PRC regulatory source links must appear in index.html");

// Dedicated Cloudflare Web Analytics token check (MUST NOT reuse Yuanbao token!)
assert.ok(html.includes("0cff25d78a764c1798922cf1e3013d28"), "Dedicated Lufax Cloudflare Web Analytics token must be present");
assert.ok(!html.includes("e15e107ba81c4c93921c1ec0ed02f362"), "Yuanbao Cloudflare Web Analytics token must NOT be reused");
assert.ok(!/netlify/i.test(readme) && !/netlify/i.test(dossier) && !/netlify/i.test(html), "No Netlify references should appear");

const jsonMatch = html.match(/<!-- valuation-summary-json (\{.*?\}) -->/);
assert.ok(jsonMatch, "valuation-summary-json comment must exist");
const summaryJson = JSON.parse(jsonMatch[1]);
assert.equal(summaryJson.ticker, "LU", "summary JSON ticker");
assert.equal(summaryJson.base_price_usd, 45.45, "summary JSON base_price_usd");
assert.equal(summaryJson.bear_price_usd, 17.8, "summary JSON bear_price_usd");
assert.equal(summaryJson.bull_price_usd, 89.67, "summary JSON bull_price_usd");
assert.equal(summaryJson.wtd_cf_irr_pct, 42.3, "summary JSON wtd_cf_irr_pct");
assert.equal(summaryJson.avg_scenario_irr_pct, 29.2, "summary JSON avg_scenario_irr_pct");
assert.equal(LU.meta.valuationDate, summaryJson.valuation_date, "data.js valuationDate must match summary JSON");
assert.equal(LU.meta.marketPriceDate, summaryJson.market_price_date, "data.js marketPriceDate must match summary JSON");

// 8. Verify Q3 2026 Liquidity Divergence & 4-Column Normalized Unit Economics Waterfall (Round 4)
assert.ok(LU.fundingDivergence && LU.fundingDivergence.entries.length === 4, "fundingDivergence must have 4 entries");
assert.equal(LU.fundingDivergence.chinaLpr1Y, 3.00, "China 1Y LPR benchmark must be 3.00%");
const [fdPacf, fdSbo, fdQfin, fdFinv] = LU.fundingDivergence.entries;
assert.ok(fdPacf.q3Pct < LU.fundingDivergence.chinaLpr1Y, "PACF funding must be below 3.00% 1Y LPR");
assert.ok(fdSbo.qoqBps === -20 && fdSbo.q3Pct === 3.60, "LU SBO must be 3.60% (-20 bps QoQ)");
assert.ok(fdQfin.qoqBps === 15 && fdFinv.qoqBps === 60 && fdFinv.q3Pct === 4.30, "QFIN (+15 bps) & FINV (+60 bps to 4.30%) must reflect rising funding costs");

assert.ok(LU.unitEconomics4Col && LU.unitEconomics4Col.columns.length === 4, "unitEconomics4Col must have 4 columns");
assert.equal(LU.unitEconomics4Col.abandonedQfinTarget, 3.00, "Abandoned QFIN target must be 3.00%");
for (const col of LU.unitEconomics4Col.columns) {
  approx(col.apr + col.vatAndPrepay + col.funding + col.acqAnd3p, col.grossTake, 0.001, `${col.id} grossTake`);
  approx(col.grossTake + col.opex, col.ppop, 0.001, `${col.id} ppop`);
  approx(col.ppop + col.creditLoss, col.pbt, 0.001, `${col.id} pbt`);
  approx(col.pbt + col.tax, col.coreNetTake, 0.001, `${col.id} coreNetTake`);
}
const [ueSbo, uePacf, ueQfin, ueFinv] = LU.unitEconomics4Col.columns;
approx(ueSbo.grossTake, LU.presets.base.sboTakes[4] * 100, 0.01, "4-col SBO grossTake matches Base 2030E/31E");
approx(uePacf.coreNetTake, LU.presets.base.pacfRoa, 0.01, "4-col PACF coreNetTake matches Base mature ROA");
approx(uePacf.coreNetTake * 0.70 + 0.20, uePacf.allInNetTake, 0.001, "4-col PACF allInNetTake = 70% + 20 bps servicing");
assert.ok(uePacf.coreNetTake > ueFinv.coreNetTake && ueFinv.coreNetTake > ueQfin.coreNetTake, "PACF normalized net take rate must lead peers");

assert.ok(html.includes('id="fundingDivergenceChart"') && html.includes('id="takeRateChart"'), "HTML must include Charts F & G canvases");
assert.ok(html.includes("impossible to maintain a 3% take rate") && html.includes("4x LPR"), "HTML must include verbatim QFIN 3% abandonment & 4x LPR quotes");
assert.ok(dossier.includes("impossible to maintain a 3% take rate") && dossier.includes("4-Column Normalized 2029E–2030E Unit Economics Waterfall"), "Dossier must sync Q3 liquidity & 4-column take-rate sections");

// 9. Round 5 Institutional Audit Regression Assertions
const auditLog = fs.readFileSync(path.join(ROOT, "review/institutional_audit_r5.md"), "utf8");
assert.ok(auditLog.length > 1000, "Round 5 institutional audit log must exist and be populated");

// Stale error strings must be 100% eradicated across HTML & dossier
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  assert.ok(!text.includes("3.3% interbank funding"), `${name} must not retain stale 3.3% PACF funding`);
  assert.ok(!text.includes("10+ consecutive quarters"), `${name} must not claim 10+ consecutive quarters`);
  assert.ok(!text.includes("30%–40% dividend"), `${name} must use official 20%–40% Board dividend policy`);
  assert.ok(!text.includes("30–40%"), `${name} must use official 20%–40% Board dividend policy`);
  assert.ok(!text.includes("former GM"), `${name} must state Xiaodi Wang concurrently serves at Ping An AM`);
  assert.ok(!text.includes("includes RMB 1.37B already 100%-impaired"), `${name} must not conflate net Q3 AC debt with H1 Stage 3 gross AC debt`);
  assert.ok(!text.includes("$113.62"), `${name} must use exact $113.61/ADS YE26E pro-forma TBV`);
  assert.ok(!text.includes("$66,282"), `${name} must use exact $66,276 survival MOIC proceeds`);
  assert.ok(!text.includes("17 straight months"), `${name} must cite 18 consecutive monthly PBOC LPR fixings`);
  assert.ok(!text.includes("was the ONLY"), `${name} must scope peer comparison to major listed peers (LU/QFIN/FINV)`);
}

// Required institutional facts & Q3 APR / on-BS microloan footnote must be present
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  for (const needle of [
    "1.89%", "¥9.79B", "20%–40%", "RMB 32.63B", "RMB 6.60B",
    "18 consecutive monthly fixings", "19.0%", "¥56.5B", "¥12.1B"
  ]) {
    assert.ok(text.includes(needle), `${name} must include verified Round 5 fact: ${needle}`);
  }
}
assert.ok(html.includes("91.64%") && html.includes("61.98%") && html.includes("80.42%"), "HTML IFRS 9 table must use 2-decimal YE24 coverage");

// Verify Bear/Bull 1-tick slider continuity (no sudden cliff when nudging 1 tick from preset!)
const bearTick = solveScenario({
  ...LU.presets.bear,
  pacfRoa: LU.presets.bear.pacfRoa + 0.05,
  pacfRoas: LU.presets.bear.pacfRoas.map(v => Math.max(0.001, v + 0.0005)),
  sboLosses: LU.presets.bear.sboLosses
});
assert.ok(bearTick.tvUsd > bear.tvUsd && (bearTick.tvUsd - bear.tvUsd) < 1.0, `Bear +5 bps PACF ROA tick must move smoothly (got ${bear.tvUsd.toFixed(2)} -> ${bearTick.tvUsd.toFixed(2)})`);

const bullTick = solveScenario({
  ...LU.presets.bull,
  sboLoss: LU.presets.bull.sboLoss + 0.1,
  pacfRoas: LU.presets.bull.pacfRoas,
  sboLosses: LU.presets.bull.sboLosses.map(v => Math.max(0.01, v + 0.001))
});
assert.ok(bullTick.tvUsd < bull.tvUsd && (bull.tvUsd - bullTick.tvUsd) < 2.0, `Bull +10 bps SBO loss tick must move smoothly downward (got ${bull.tvUsd.toFixed(2)} -> ${bullTick.tvUsd.toFixed(2)})`);

console.log("ALL LUFAX ROUND 5 INSTITUTIONAL VERIFICATION CHECKS PASSED:");
console.log(`  Bear: $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}% IRR, ${bear.moic.toFixed(2)}x, 2031E TBV $${bear.y5TbvUsd.toFixed(2)}, CAR ${bear.y5PacfCar.toFixed(1)}%)`);
console.log(`  Base: $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}% IRR, ${base.moic.toFixed(2)}x, 2031E TBV $${base.y5TbvUsd.toFixed(2)}, ${base.impliedPe.toFixed(1)}x P/E, CAR ${base.y5PacfCar.toFixed(1)}%)`);
console.log(`  Bull: $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}% IRR, ${bull.moic.toFixed(2)}x, 2031E TBV $${bull.y5TbvUsd.toFixed(2)}, CAR ${bull.y5PacfCar.toFixed(1)}%)`);
console.log(`  4-State: +${wtdCfIrr.toFixed(1)}% Wtd-CF IRR | ${expMoic.toFixed(2)}x Exp MOIC (+${annExpMoic.toFixed(1)}% 5Y ann) | +${avgScenIrr.toFixed(1)}% Avg Scen IRR`);
console.log(`  4-Col Norm. Net Take Rate (2030E): LU SBO +${ueSbo.coreNetTake.toFixed(2)}% (+${ueSbo.allInNetTake.toFixed(2)}% all-in) | LU PACF +${uePacf.coreNetTake.toFixed(2)}% (+${uePacf.allInNetTake.toFixed(2)}% own) | QFIN +${ueQfin.coreNetTake.toFixed(2)}% | FINV +${ueFinv.coreNetTake.toFixed(2)}%`);
console.log(`  Q3 Funding Divergence vs 3.00% LPR: PACF ${fdPacf.q3Pct.toFixed(2)}% | LU SBO ${fdSbo.q3Pct.toFixed(2)}% (${fdSbo.qoqBps} bps) | QFIN ${fdQfin.q3Pct.toFixed(2)}% (+${fdQfin.qoqBps} bps) | FINV ${fdFinv.q3Pct.toFixed(2)}% (+${fdFinv.qoqBps} bps)`);
console.log(`  20,000 Monte-Carlo samples + Bear/Bull slider continuity + 32 regulatory entries + Round 5 institutional regression guards verified.`);
