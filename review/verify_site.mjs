#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readLf = (relPath) => fs.readFileSync(path.join(ROOT, relPath), "utf8").replace(/\r\n/g, "\n");

const dataCode = readLf("data.js");
const appCode = readLf("app.js");
const css = readLf("styles.css");
const html = readLf("index.html");
const dossier = readLf("lufax-lu-2031-complete-dossier.md");
const readme = readLf("README.md");
const gitattributes = readLf(".gitattributes");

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
const computeNormalizedTriangulation = sandbox.computeNormalizedTriangulation;

assert.ok(LU, "LU_DATA must load");
assert.equal(typeof solveScenario, "function", "solveScenario must be defined");
assert.equal(typeof computeIrr, "function", "computeIrr must be defined");
assert.equal(typeof computeNormalizedTriangulation, "function", "computeNormalizedTriangulation must be defined");

function approx(actual, expected, tol, label) {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `${label}: expected ${expected} (±${tol}), got ${actual}`
  );
}

// 1. Verify Core Share Count, Verified Dec 28 Close ($7.22), ADS Ratio & Post-Dec-29 YE26E Bridge
const m = LU.meta;
assert.equal(m.valuationDate, "2026-12-30", "Valuation date must be 2026-12-30");
assert.equal(m.marketPriceDate, "2026-12-28", "Market price date must be 2026-12-28");
assert.equal(m.priceUsd, 7.22, "Market price must be verified Dec 28 close $7.22/ADS");
assert.equal(m.adsRatio, 20, "ADS ratio must be 1 ADS = 20 ordinary shares");
approx(m.adsM, 86.6694, 0.001, "ADS count (M)");
approx(m.mcapUsd, 625.75, 0.05, "Market cap ($M)");
approx(m.q3TbvOwnersRmb, 67468.02, 0.05, "Q3 2026 Standard TBV (RMB M)");
approx(m.q4DtaWritedownMidRmb, 5500.0, 0.01, "Dec 29 midpoint DTA write-down");
approx(m.q4GwIntangImpairMidRmb, 9500.0, 0.01, "Dec 29 midpoint GW/Intang impairment");
approx(m.q4OperatingLossMidRmb, 1150.0, 0.01, "Dec 29 midpoint Q4 operating loss");
approx(m.q3TbvOwnersRmb - m.estQ4TbvHitRmb, m.ye26TbvOwnersRmb, 0.01, "Post-Dec-29 Q3 -> YE26E TBV bridge");
approx(m.ye26TbvOwnersRmb, 60768.02, 0.05, "YE26E Pro-Forma Standard TBV (RMB M)");
approx(m.ye26RemDtaRmb, 2104.93, 0.05, "YE26E Remaining DTA (RMB M)");

// 2. Verify Exact Preset Outputs (Round 7.1 Operational Audit — $7.22 Close + Ordinary 10% WHT + 2027E Lag/Severance + OpEx Lean-Down)
const bear = solveScenario({ ...LU.presets.bear });
const base = solveScenario({ ...LU.presets.base });
const bull = solveScenario({ ...LU.presets.bull });

approx(bear.tvUsd, 16.06, 0.01, "Bear 2031 TV");
approx(bear.cumDivsUsd, 0.78, 0.01, "Bear Cum Net Divs");
approx(bear.moic, 2.33, 0.01, "Bear MOIC");
approx(bear.irr * 100, 18.5, 0.1, "Bear IRR");
approx(bear.y5TbvUsd, 80.30, 0.02, "Bear 2031E Stressed TBV/ADS");
approx(bear.y5NiRmb, 1667, 2, "Bear 2031E NI (RMB M)");
approx(bear.y5PacfCar, 13.8, 0.1, "Bear 2031E PACF CAR");
assert.ok(bear.years[4].pacfDiv100 > 0, "Bear PACF must actively upstream surplus dividends");

approx(base.tvUsd, 34.94, 0.01, "Base 2031 TV");
approx(base.cumDivsUsd, 4.43, 0.01, "Base Cum Net Divs");
approx(base.moic, 5.45, 0.01, "Base MOIC");
approx(base.irr * 100, 41.7, 0.1, "Base IRR");
approx(base.y5TbvUsd, 99.82, 0.02, "Base 2031E Stressed TBV/ADS");
approx(base.y5NiRmb, 3244, 2, "Base 2031E NI (RMB M)");
approx(base.impliedPe, 6.3, 0.1, "Base Implied 2031E P/E");
approx(base.y5PacfCar, 13.0, 0.1, "Base 2031E PACF CAR");
approx(base.years[0].niOwners, -4524, 2, "Base 2027E front-loaded lag + severance pivot loss");
assert.equal(LU.presets.base.severanceRmb, 700, "Base 2027E severance must be ¥700M");
assert.equal(base.years[0].netDivUsd, 0, "Base 2027E dividend must be $0");
assert.equal(base.years[1].netDivUsd, 0, "Base 2028E dividend must be gated to $0 by recurring cash gate");
assert.ok(base.years.every(y => y.pacfImpliedCar >= 12.85), "Base PACF CAR must stay >= 12.9% every year (240+ bps above 10.5% NFRA floor)");
assert.ok(base.years[4].pacfDiv100 > 600, "Base PACF must actively upstream surplus dividends in 2031E with 30% NCI leakage");

// Verify strict 5-year monotonicity across Bull < Base < Bear < Downside on both sboLosses and sboOpexs
for (let t = 0; t < 5; t++) {
  assert.ok(
    LU.presets.bull.sboLosses[t] < LU.presets.base.sboLosses[t] &&
    LU.presets.base.sboLosses[t] < LU.presets.bear.sboLosses[t] &&
    LU.presets.bear.sboLosses[t] < LU.presets.downside.sboLosses[t],
    `sboLosses must be strictly monotonic Bull < Base < Bear < Downside at year idx ${t}`
  );
  assert.ok(
    LU.presets.bull.sboOpexs[t] < LU.presets.base.sboOpexs[t] &&
    LU.presets.base.sboOpexs[t] < LU.presets.bear.sboOpexs[t] &&
    LU.presets.bear.sboOpexs[t] < LU.presets.downside.sboOpexs[t],
    `sboOpexs must be strictly monotonic Bull < Base < Bear < Downside at year idx ${t}`
  );
}

// Verify solveScenario() fallback arrays stay synced to Base preset within $0.10
const fallbackRun = solveScenario({
  pacfCagr: LU.presets.base.pacfCagr,
  pacfRoa: LU.presets.base.pacfRoa,
  sboLoss: LU.presets.base.sboLoss,
  tbvHaircutB: LU.presets.base.tbvHaircutB,
  payout: LU.presets.base.payout,
  exitPtbv: LU.presets.base.exitPtbv,
  downsideProb: LU.presets.base.downsideProb,
  pacfRoas: LU.presets.base.pacfRoas,
  pacfGs: LU.presets.base.pacfGs,
  sboGs: LU.presets.base.sboGs,
  sboLosses: LU.presets.base.sboLosses
});
approx(fallbackRun.tvUsd, base.tvUsd, 0.10, "Fallback solveScenario arrays must reproduce Base TV within $0.10");

// Verify ordinary statutory 10% WHT accounting identity (no WHT double-counting)
let prevTbv = m.ye26TbvOwnersRmb - LU.presets.base.tbvHaircutB * 1000;
for (const yr of base.years) {
  approx(yr.tbvRmb, prevTbv + yr.niOwners - yr.grossDivRmb, 0.01, `Ordinary WHT TBV roll-forward ${yr.yr}`);
  if (yr.grossDivRmb > 0) {
    const expNetDiv = Math.max(0, ((yr.grossDivRmb * (1 - m.corpDivWht)) / m.fxUsdCny / m.adsM) - m.adrFee);
    approx(yr.netDivUsd, expNetDiv, 0.0005, `Ordinary WHT shareholder net dividend ${yr.yr}`);
  }
  prevTbv = yr.tbvRmb;
}

approx(bull.tvUsd, 54.08, 0.01, "Bull 2031 TV");
approx(bull.cumDivsUsd, 9.62, 0.01, "Bull Cum Net Divs");
approx(bull.moic, 8.82, 0.01, "Bull MOIC");
approx(bull.irr * 100, 58.6, 0.1, "Bull IRR");
approx(bull.y5TbvUsd, 108.16, 0.02, "Bull 2031E Stressed TBV/ADS");
approx(bull.y5NiRmb, 4718, 2, "Bull 2031E NI (RMB M)");
approx(bull.y5PacfCar, 13.0, 0.1, "Bull 2031E PACF CAR");
assert.ok(bull.years.every(y => y.pacfImpliedCar >= 12.85), "Bull PACF CAR must stay >= 12.9% every year");

// 3. Verify Solver-Derived Distressed Lowball and 4-State Probability-Weighted Returns (25/25/35/15)
const downside = solveScenario({ ...LU.presets.downside });
approx(downside.tvUsd, 8.47, 0.02, "Distressed Lowball TV");
approx(downside.moic, 1.17, 0.01, "Distressed Lowball MOIC");
approx(downside.irr * 100, 3.3, 0.1, "Distressed Lowball 5Y IRR");
approx(downside.cumDivsUsd, 0.00, 0.001, "Distressed Lowball cumulative dividends");
approx(downside.y5TbvUsd, 56.50, 0.02, "Distressed Lowball 2031E TBV/ADS");
approx(downside.y5NiRmb, -1159, 2, "Distressed Lowball 2031E NI");
assert.equal(downside.years.every(y => y.grossDivRmb === 0), true, "Distressed Lowball must pay $0 dividends");
assert.equal(downside.years.every(y => y.sboNi < 0), true, "Distressed Lowball SBO must remain loss-making");
assert.ok(LU.presets.downside.sboLosses[4] > LU.presets.downside.sboLosses[0], "Distressed Lowball credit losses must rise over the path");
assert.ok(downside.tvUsd > m.priceUsd, "Distressed Lowball should finish above entry rather than an arbitrary wipeout");

const w = LU.stateWeights;
approx(w.downside, 0.25, 1e-9, "Downside state weight");
approx(w.bear, 0.25, 1e-9, "Bear state weight");
approx(w.base, 0.35, 1e-9, "Base state weight");
approx(w.bull, 0.15, 1e-9, "Bull state weight");
approx(w.downside + w.bear + w.base + w.bull, 1.0, 1e-9, "State weights must sum to 100%");
const states = { downside, bear, base, bull };
const wtdCfs = [0, 1, 2, 3, 4, 5].map(i => Object.keys(states).reduce((s, k) => s + w[k] * states[k].cfs[i], 0));
const wtdCfIrr = computeIrr(wtdCfs) * 100;
const expMoic = Object.keys(states).reduce((s, k) => s + w[k] * states[k].moic, 0);
const avgScenIrr = Object.keys(states).reduce((s, k) => s + w[k] * states[k].irr, 0) * 100;
const annExpMoic = (Math.pow(expMoic, 1 / 5) - 1) * 100;

approx(wtdCfIrr, 33.7, 0.1, "4-State Expected-CF IRR");
approx(expMoic, 4.11, 0.01, "4-State Exp MOIC");
approx(avgScenIrr, 28.8, 0.1, "4-State Avg Scen IRR");
approx(annExpMoic, 32.7, 0.1, "4-State Ann Exp MOIC");
const cfsDown15 = [0, 1, 2, 3, 4, 5].map(i => 0.15 * downside.cfs[i] + 0.25 * bear.cfs[i] + 0.45 * base.cfs[i] + 0.15 * bull.cfs[i]);
const cfsDown35 = [0, 1, 2, 3, 4, 5].map(i => 0.35 * downside.cfs[i] + 0.25 * bear.cfs[i] + 0.25 * base.cfs[i] + 0.15 * bull.cfs[i]);
approx(computeIrr(cfsDown15) * 100, 36.5, 0.1, "Downside 15% / Base 45% Expected-CF IRR");
approx(computeIrr(cfsDown35) * 100, 30.7, 0.1, "Downside 35% / Base 25% Expected-CF IRR");

// 2-State Sandbox default (Base + 25% Downside)
approx(base.expIrr * 100, 35.4, 0.1, "2-State Sandbox Default IRR");
approx(base.expMoic, 4.38, 0.01, "2-State Sandbox Default MOIC");

// 3b. Unweighted Normalized Credit-Cycle & Remaining-DTA Sensitivity (never enters state weights)
const normalized = computeNormalizedTriangulation();
assert.ok(normalized, "Unweighted normalized triangulation must compute");
assert.equal(LU.normalizedTriangulation.unweighted, true, "Triangulation must be marked unweighted");
assert.equal(LU.normalizedTriangulation.creditAddonBps, 60, "Normalized credit add-on must be 60 bps");
assert.equal(LU.normalizedTriangulation.coePct, 14.0, "Normalized CoE must be 14%");
assert.equal(LU.normalizedTriangulation.terminalGrowthPct, 1.0, "Normalized terminal growth must be 1%");
approx(LU.normalizedTriangulation.dqAnchors.sbo.m3FlowPct, 0.9, 1e-9, "Normalized SBO C-M3 anchor must be post-exit 0.9%");
approx(LU.normalizedTriangulation.dqAnchors.sbo.dpd30Pct, 5.0, 1e-9, "Normalized SBO DPD30+ anchor must be 5.0%");
approx(LU.normalizedTriangulation.dqAnchors.sbo.dpd90Pct, 3.0, 1e-9, "Normalized SBO DPD90+ anchor must be 3.0%");
assert.ok(!("normalized" in LU.stateWeights), "Normalized triangulation must not be a probability-weighted state");
approx(normalized.facts.reportedBookPerAds, 133.42, 0.01, "Reported Q3 owners' book / ADS");
approx(normalized.facts.standardTbvPerAds, 104.58, 0.01, "Post-Dec-29 YE26E Standard TBV / ADS");
approx(normalized.facts.baseStartTbvPerAds, 96.83, 0.01, "Pivot Base-start stressed TBV / ADS");
approx(normalized.facts.hardTbvPerAds, 94.94, 0.01, "Full-Remaining-DTA hard tangible book / ADS");
approx(normalized.dq.sboCredit, 7.10, 0.001, "Normalized SBO credit cost");
approx(normalized.dq.pacfCredit, 6.83, 0.001, "Normalized PACF credit cost");
approx(normalized.dq.sboPbt, 1.90, 0.001, "Normalized SBO pre-tax take (with 3.50% lean OpEx)");
approx(normalized.dq.pacfPbt, 2.07, 0.001, "Normalized PACF pre-tax take");
approx(normalized.credit.price, 27.47, 0.02, "Credit-Cycle normalized 2031 value");
approx(normalized.credit.irr * 100, 34.8, 0.1, "Credit-Cycle normalized IRR");
approx(normalized.credit.moic, 4.29, 0.01, "Credit-Cycle normalized MOIC");
approx(normalized.credit.niRmb, 2631, 2, "Credit-Cycle normalized 2031 NI");
approx(normalized.credit.roePct, 4.73, 0.02, "Credit-Cycle normalized ROTCE");
approx(normalized.credit.tbvPerAds, 95.68, 0.02, "Credit-Cycle normalized ending TBV/ADS");
approx(normalized.credit.fairPtbv, 0.287, 0.002, "Credit-Cycle justified P/TBV");
approx(normalized.credit.fairPe, 6.07, 0.05, "Credit-Cycle implied P/E");
approx(normalized.book.price, 27.45, 0.02, "Remaining-DTA normalized 2031 value");
approx(normalized.book.irr * 100, 34.7, 0.1, "Remaining-DTA normalized IRR");
approx(normalized.book.niRmb, 2618, 2, "Remaining-DTA normalized 2031 NI");
approx(normalized.book.roePct, 4.81, 0.02, "Remaining-DTA normalized ROTCE");
approx(normalized.book.tbvPerAds, 93.71, 0.02, "Remaining-DTA normalized ending TBV/ADS");
approx(normalized.book.fairPtbv, 0.293, 0.002, "Remaining-DTA justified P/TBV");
approx(normalized.diff.creditMinusBase, -7.47, 0.02, "Credit-Cycle minus Base");
approx(normalized.diff.bookMinusCredit, -0.02, 0.02, "Remaining-DTA minus Credit-Cycle");
assert.ok(normalized.credit.price < normalized.base.price && normalized.book.price < normalized.base.price, "Both normalized lenses must sit below Base");
assert.ok(normalized.book.price > m.priceUsd && normalized.credit.price > m.priceUsd, "Normalized lenses remain above $7.22 spot");

// 4. Verify All 12 Cells of 4x3 Exit Matrix + 0.00x Dividend-Only Check
const expectedGrid = {
  bear: { 0.07: [5.62, -2.4], 0.20: [16.06, 18.5], 0.35: [28.11, 32.1], 0.50: [40.15, 41.6] },
  base: { 0.07: [6.99, 10.4], 0.20: [19.96, 28.8], 0.35: [34.94, 41.7], 0.50: [49.91, 51.0] },
  bull: { 0.07: [7.57, 22.6], 0.20: [21.63, 38.2], 0.35: [37.86, 49.9], 0.50: [54.08, 58.6] }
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
approx(baseZero.moic, 0.61, 0.01, "Base @ 0.00x MOIC (Div-Only)");
approx(baseZero.irr * 100, -11.1, 0.1, "Base @ 0.00x IRR (Div-Only)");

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
    sboLoss: i === 0 ? 16.0 : 3.5 + rand() * 12.5,
    tbvHaircutB: i === 0 ? 20.0 : rand() * 20.0,
    payout: Math.round(rand() * 12) * 5,
    exitPtbv: i < 100 ? 0.0 : rand() * 1.2,
    downsideProb: Math.floor(rand() * 66),
    severanceRmb: i === 0 ? 1400 : 700
  };
  const r = solveScenario(params);
  assert.ok(Number.isFinite(r.tvUsd) && Number.isFinite(r.irr) && Number.isFinite(r.expIrr), `Non-finite at sample ${i}`);
}

// 6. Verify 32-Entry Regulatory Dataset Integrity & Verified Statutory Citations
assert.equal(LU.regulations.length, 32, "Regulatory dataset must have 32 entries");
const counts = { cfc2024: 0, doc9: 0, micro: 0, collect2026: 0 };
const regIds = new Set();
for (const reg of LU.regulations) {
  counts[reg.layer] = (counts[reg.layer] || 0) + 1;
  regIds.add(reg.id);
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

for (const reqId of [
  "CFC Art. 60(4)", "CFC Art. 60(1)–(3)", "CFC Art. 18", "CFC Arts. 41 & 44–49",
  "CFC Arts. 51–55", "CFC License Scarcity", "Doc 9 — Arts. 3–4", "Doc 9 — Art. 5",
  "Doc 9 — Art. 6", "Micro Art. 20", "Micro Arts. 10 & 21", "Guar Asset Ratio"
]) {
  assert.ok(regIds.has(reqId), `Regulatory dataset must include verified statutory ID: ${reqId}`);
}
for (const badId of [
  "CFC Art. 41", "CFC Art. 42", "CFC Art. 15(1)", "CFC Art. 61",
  "Doc 9 — Art. 1–2", "Doc 9 — Art. 3–5", "Micro Art. 15–17", "Micro Art. 20–24"
]) {
  assert.ok(!regIds.has(badId), `Regulatory dataset must NOT retain mis-cited ID: ${badId}`);
}
assert.ok(LU.layerSources.doc9.sourceUrl.includes("gov.cn/gongbao"), "Doc 9 must link to official State Council Gazette URL");

// 7. Verify CSS, HTML, Dossier, README, Summary JSON, .gitattributes & Dedicated Cloudflare Token Isolation
assert.ok(gitattributes.includes("eol=lf"), ".gitattributes must enforce LF line endings");
assert.ok(css.includes("tr.row-highlight") && css.includes("td.pos") && css.includes("td.neg") && css.includes("td.blue"), "CSS must style row-highlight and td color classes");
assert.ok(css.includes(".timeline.timeline-4") && css.includes(".matrix-pair {\n  display: grid;"), "CSS must define responsive .timeline-4 and display:grid on .matrix-pair");
assert.ok(!html.includes("grid-template-columns:repeat(4"), "index.html must not use inline 4-col grid style on .timeline");
assert.ok(!html.includes("`QFIN`") && !html.includes("**"), "index.html must not contain raw markdown syntax");
assert.ok(html.includes('id="readingProgress"'), "index.html must include id=readingProgress");
assert.ok(html.includes('integrity="sha384-JUh163oCRItcbPme8pYnROHQMC6fNKTBWtRG3I3I0erJkzNgL7uxKlNwcrcFKeqF"'), "Chart.js SRI hash must be present");
assert.ok(html.includes('role="tab"') && html.includes('role="tabpanel"'), "WAI-ARIA tab roles must be present");
assert.ok(html.includes('id="slMult" min="0.00"'), "Exit multiple slider must allow 0.00x");
assert.ok(html.includes('id="slSboLoss"') && html.includes('max="16.0"'), "SBO credit-cost slider must expose the Distressed Lowball 16.0% ending rate");
assert.equal(LU.presets.downside.sboLoss, 16.0, "Downside sboLoss slider default must equal its ending 16.0% path value");
assert.ok(html.includes('id="triangulation"') && (html.match(/class="tri-tab(?: active)?"/g) || []).length === 3, "Triangulation must have a 3-tab UI");
assert.ok((html.match(/class="tri-panel(?: active)?"/g) || []).length === 3, "Triangulation must have 3 switchable panels");
assert.ok(html.includes('data-tri-tab="credit"') && html.includes('data-tri-tab="book"') && html.includes('data-tri-tab="diff"'), "Triangulation tabs must expose credit-cycle, remaining-DTA and difference views");
assert.ok(html.includes('id="triCreditPrice"') && html.includes('id="triBookPrice"') && html.includes('id="triTriangulatedRange"'), "Triangulation must display both prices and the difference/range");
assert.ok((html.match(/<details class="tri-details"/g) || []).length === 2, "Each normalized lens needs an expandable logic area");
assert.ok(html.includes("UNWEIGHTED NORMALIZED CHECK") && html.includes("EXCLUDED FROM THE 4-STATE PROBABILITY WEIGHTS"), "Normalized check must be clearly labelled unweighted");
assert.ok(html.includes("app.js?v=7.1") && html.includes("data.js?v=7.1"), "Scripts must be cache-busted for Round 7.1 (?v=7.1)");
assert.ok(dossier.includes("Rounds 5–7.1"), "Dossier QA-log reference must be synced to Round 7.1");

// Dedicated Cloudflare Web Analytics token check (MUST NOT reuse Yuanbao token!)
assert.ok(html.includes("0cff25d78a764c1798922cf1e3013d28"), "Dedicated Lufax Cloudflare Web Analytics token must be present");
assert.ok(!html.includes("e15e107ba81c4c93921c1ec0ed02f362"), "Yuanbao Cloudflare Web Analytics token must NOT be reused");
assert.ok(!/netlify/i.test(readme) && !/netlify/i.test(dossier) && !/netlify/i.test(html), "No Netlify references should appear");

const jsonMatch = html.match(/<!-- valuation-summary-json (\{.*?\}) -->/);
assert.ok(jsonMatch, "valuation-summary-json comment must exist");
const summaryJson = JSON.parse(jsonMatch[1]);
assert.equal(summaryJson.ticker, "LU", "summary JSON ticker");
assert.equal(summaryJson.valuation_date, "2026-12-30", "summary JSON valuation_date");
assert.equal(summaryJson.market_price_date, "2026-12-28", "summary JSON market_price_date");
assert.equal(summaryJson.current_price_usd, 7.22, "summary JSON current_price_usd");
assert.equal(summaryJson.base_price_usd, 34.94, "summary JSON base_price_usd");
assert.equal(summaryJson.bear_price_usd, 16.06, "summary JSON bear_price_usd");
assert.equal(summaryJson.bull_price_usd, 54.08, "summary JSON bull_price_usd");
assert.equal(summaryJson.downside_price_usd, 8.47, "summary JSON downside_price_usd");
assert.equal(summaryJson.wtd_cf_irr_pct, 33.7, "summary JSON wtd_cf_irr_pct");
assert.equal(summaryJson.avg_scenario_irr_pct, 28.8, "summary JSON avg_scenario_irr_pct");
assert.equal(summaryJson.prob_downside_pct, 25.0, "summary JSON prob_downside_pct");
assert.equal(summaryJson.prob_base_pct, 35.0, "summary JSON prob_base_pct");
assert.equal(summaryJson.expected_moic, 4.11, "summary JSON expected_moic");
assert.equal(summaryJson.normalized_unweighted, true, "summary JSON must mark triangulation unweighted");
assert.equal(summaryJson.normalized_credit_price_usd, 27.47, "summary JSON normalized credit-cycle price");
assert.equal(summaryJson.normalized_tangible_book_price_usd, 27.45, "summary JSON normalized remaining-DTA price");

// 8. Verify Q3 2026 Liquidity Divergence & 4-Column Normalized Unit Economics Waterfall
assert.ok(LU.fundingDivergence && LU.fundingDivergence.entries.length === 4, "fundingDivergence must have 4 entries");
assert.equal(LU.fundingDivergence.chinaLpr1Y, 3.00, "China 1Y LPR benchmark must be 3.00%");
const [fdPacf, fdSbo, fdQfin, fdFinv] = LU.fundingDivergence.entries;
assert.ok(fdPacf.q3Pct === 2.40 && fdPacf.q2Pct === 2.45, "Chart F PACF debt-rate estimate must be 2.45% -> 2.40%");
assert.ok(fdSbo.qoqBps === -20 && fdSbo.q3Pct === 3.60, "LU SBO must be 3.60% (-20 bps QoQ)");
assert.ok(fdQfin.qoqBps === 15 && fdFinv.qoqBps === 60 && fdFinv.q3Pct === 4.30, "QFIN (+15 bps) & FINV (+60 bps to 4.30%) must reflect rising funding costs");

assert.ok(LU.unitEconomics4Col && LU.unitEconomics4Col.columns.length === 4, "unitEconomics4Col must have 4 columns");
for (const col of LU.unitEconomics4Col.columns) {
  approx(col.apr + col.vatAndPrepay + col.funding + col.acqAnd3p, col.grossTake, 0.001, `${col.id} grossTake`);
  approx(col.grossTake + col.opex, col.ppop, 0.001, `${col.id} ppop`);
  approx(col.ppop + col.creditLoss, col.pbt, 0.001, `${col.id} pbt`);
  approx(col.pbt + col.tax, col.coreNetTake, 0.001, `${col.id} coreNetTake`);
}
const [ueSbo, uePacf, ueQfin, ueFinv] = LU.unitEconomics4Col.columns;
approx(ueSbo.grossTake, LU.presets.base.sboTakes[4] * 100, 0.01, "4-col SBO grossTake matches Base 2031E");
approx(Math.abs(ueSbo.opex), LU.presets.base.sboOpexs[4] * 100, 0.01, "4-col SBO lean OpEx (3.50%) matches Base 2031E");
approx(ueSbo.coreNetTake, 1.88, 0.01, "4-col SBO mature core net take must be +1.88%");
approx(uePacf.coreNetTake, LU.presets.base.pacfRoa, 0.01, "4-col PACF coreNetTake matches Base mature RoAL");
approx(uePacf.coreNetTake * 0.70 + 0.20, uePacf.allInNetTake, 0.001, "4-col PACF allInNetTake = 70% + 20 bps servicing");
assert.ok(uePacf.coreNetTake > ueFinv.coreNetTake && ueFinv.coreNetTake > ueQfin.coreNetTake, "PACF normalized net take rate must lead peers");

// Verify dossier & index.html 4-col SBO waterfall rows match data.js 1:1
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  for (const rowToken of ["19.00%", "(2.05%)", "(1.05%)", "(3.50%)", "+1.88%"]) {
    assert.ok(text.includes(rowToken), `${name} 4-column SBO waterfall must match data.js (${rowToken})`);
  }
}

// 9. Round 7.1 Regression & Cross-File Sync Guards
const qaLog = readLf("review/qa_and_external_review_log.md");
assert.ok(qaLog.includes("Round 7.1") && qaLog.includes("94.81%") && qaLog.includes("RMB 292M"), "QA log must document Round 7.1 operational audit");
assert.ok(!fs.existsSync(path.join(ROOT, "review/institutional_audit_r5.md")), "Superseded Round 5 self-audit file must remain removed");

// Stale Round 1–7.0 error or superseded valuation strings must be eradicated from active pages/docs
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["README.md", readme], ["data.js", dataCode]]) {
  for (const forbidden of [
    "$8.03", "$8.28", "$45.77", "$72.00", "$35.19", "$35.11", "$114.42", "$101.05", "$94.51", "$717.62",
    "$35.13", "$15.92", "$54.35", "$26.60", "$26.57", "~14.2%", "¥3,875", "¥3,181", "$100.37", "Final 50%",
    "HKEX Rule 2.10", "PwC withdrew", "Nuclear TBV Floor", "nuclear TBV floor",
    "NFRA Cuts CFC Ceiling From 24%", "Independent Institutional Audit Log",
    "institutional_audit_r5.md", "Note 20's filed", "Chapter 5 (Articles 51–55)",
    "Simple probability-weighted", "or charging hidden fees", "compounded over four quarters",
    "4.7% annual new NPL", "not a monthly default rate", "Catastrophe", "catastrophe",
    "$2.50/ADS Yr 3", "30.30x", "$50,900"
  ]) {
    assert.ok(!text.includes(forbidden), `${name} must not retain superseded/stale string: ${forbidden}`);
  }
}

// Required Round 7.1 primary filing, operational audit & valuation facts must appear across HTML & Dossier
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  for (const needle of [
    "$7.22", "$105.54", "$104.58", "$96.83", "$94.94", "$69.52",
    "$34.94", "$16.06", "$54.08", "$8.47", "$27.47", "$27.45",
    "+41.7%", "+33.7%", "+28.8%", "4.11x",
    "94.81%", "Dec 22", "Dec 29", "Zhangjiang", "41.5%", "292M", "4,869M", "1,041M",
    "SFC Takeovers Code Rule 2.10", "$16.5M", "$20.7M",
    "distributable owner cash flow", "impossible to maintain a 3% take rate", "4x LPR",
    "1.89%", "20%–40%", "RMB 32.63B", "35.0%", "Dec 8, 2026", "qa_and_external_review_log.md"
  ]) {
    assert.ok(text.includes(needle), `${name} must include verified Round 7.1 fact: ${needle}`);
  }
}

// 10. Recurring Cash Dividend Gate & Extreme Stress Assertions
assert.ok(bear.minDivCashCoverage >= 0.999, `Bear recurring dividend cash coverage must be >= 1.00x (got ${bear.minDivCashCoverage})`);
assert.ok(base.minDivCashCoverage >= 1.20, `Base recurring dividend cash coverage must be >= 1.20x (got ${base.minDivCashCoverage})`);
assert.ok(bull.minDivCashCoverage >= 0.999, `Bull recurring dividend cash coverage must be >= 1.00x (got ${bull.minDivCashCoverage})`);

for (const stressPayout of [50, 60]) {
  const stress = solveScenario({
    ...LU.presets.base,
    pacfCagr: 28,
    pacfGs: null,
    sboLoss: 12,
    sboLosses: LU.presets.base.sboLosses.map(v => Math.min(0.160, v + (12 - LU.presets.base.sboLoss) / 100)),
    payout: stressPayout
  });
  for (const yr of stress.years) {
    assert.ok(
      yr.grossDivRmb <= Math.max(0, yr.distributableOwnerCf) + 1e-6,
      `Cash gate failed at payout=${stressPayout} yr=${yr.yr}: grossDiv=${yr.grossDivRmb} > distCf=${yr.distributableOwnerCf}`
    );
    if (yr.pacfDiv100 === 0 && yr.sboNi < 0 && yr.distributableOwnerCf <= 0) {
      assert.equal(yr.grossDivRmb, 0, `Unfunded dividend paid at payout=${stressPayout} yr=${yr.yr}`);
    }
  }
  assert.equal(stress.cumDivsUsd, 0, `Extreme stress (pacfCagr=28, sboLoss=12, payout=${stressPayout}) must gate total dividends to $0`);
}

// Verify Bear/Base/Bull 1-tick slider continuity
const bearTick = solveScenario({
  ...LU.presets.bear,
  pacfRoa: LU.presets.bear.pacfRoa + 0.05,
  pacfRoas: LU.presets.bear.pacfRoas.map(v => Math.max(0.001, v + 0.0005)),
  sboLosses: LU.presets.bear.sboLosses
});
assert.ok(bearTick.tvUsd > bear.tvUsd && (bearTick.tvUsd - bear.tvUsd) < 1.0, `Bear +5 bps PACF RoAL tick must move smoothly (got ${bear.tvUsd.toFixed(2)} -> ${bearTick.tvUsd.toFixed(2)})`);

const baseCagrTick = solveScenario({
  ...LU.presets.base,
  pacfCagr: LU.presets.base.pacfCagr + 0.5,
  pacfGs: LU.presets.base.pacfGs.map(v => Math.max(0, v + 0.005))
});
assert.ok(baseCagrTick.tvUsd > base.tvUsd && (baseCagrTick.tvUsd - base.tvUsd) < 0.5, `Base +50 bps PACF CAGR tick must move smoothly (got ${base.tvUsd.toFixed(2)} -> ${baseCagrTick.tvUsd.toFixed(2)})`);

const bullTick = solveScenario({
  ...LU.presets.bull,
  sboLoss: LU.presets.bull.sboLoss + 0.1,
  pacfRoas: LU.presets.bull.pacfRoas,
  sboLosses: LU.presets.bull.sboLosses.map(v => Math.max(0.01, v + 0.001))
});
assert.ok(bullTick.tvUsd < bull.tvUsd && (bull.tvUsd - bullTick.tvUsd) < 2.0, `Bull +10 bps SBO loss tick must move smoothly downward (got ${bull.tvUsd.toFixed(2)} -> ${bullTick.tvUsd.toFixed(2)})`);

console.log("ALL LUFAX ROUND 7.1 QA & OPERATIONAL MODEL REGRESSION CHECKS PASSED:");
console.log(`  Entry Price: $${m.priceUsd.toFixed(2)}/ADS (Dec 28 Close) | MCap $${m.mcapUsd.toFixed(2)}M | YE26E Std TBV $104.58 | Ordinary 10% WHT + Cash Gate + ¥700M Sev + OpEx Lean-Down`);
console.log(`  Unweighted Normalized Check: Credit-Cycle $${normalized.credit.price.toFixed(2)} (+${(normalized.credit.irr * 100).toFixed(1)}% IRR) | Remaining-DTA $${normalized.book.price.toFixed(2)} (+${(normalized.book.irr * 100).toFixed(1)}% IRR) | EXCLUDED from weights`);
console.log(`  Distressed Lowball (25%): $${downside.tvUsd.toFixed(2)} (+${(downside.irr * 100).toFixed(1)}% IRR, ${downside.moic.toFixed(2)}x, $0.00 divs, 2031E TBV $${downside.y5TbvUsd.toFixed(2)})`);
console.log(`  Bear (25%): $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}% IRR, ${bear.moic.toFixed(2)}x, +$${bear.cumDivsUsd.toFixed(2)} divs, min cov ${bear.minDivCashCoverage.toFixed(2)}x, CAR ${bear.y5PacfCar.toFixed(1)}%)`);
console.log(`  Base (35%): $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}% IRR, ${base.moic.toFixed(2)}x, +$${base.cumDivsUsd.toFixed(2)} divs, min cov ${base.minDivCashCoverage.toFixed(2)}x, ${base.impliedPe.toFixed(1)}x P/E, CAR ${base.y5PacfCar.toFixed(1)}%)`);
console.log(`  Bull (15%): $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}% IRR, ${bull.moic.toFixed(2)}x, +$${bull.cumDivsUsd.toFixed(2)} divs, min cov ${bull.minDivCashCoverage.toFixed(2)}x, CAR ${bull.y5PacfCar.toFixed(1)}%)`);
console.log(`  4-State (25/25/35/15): +${avgScenIrr.toFixed(1)}% Avg Scen IRR | +${wtdCfIrr.toFixed(1)}% Exp-CF IRR | ${expMoic.toFixed(2)}x Exp MOIC (+${annExpMoic.toFixed(1)}% 5Y ann. MOIC)`);
console.log(`  Strict 5-yr monotonicity + fallback equivalence + Extreme Stress Gate + 20,000 Monte-Carlo samples + 32-entry statutory citation guards + Round 7.1 cross-file sync passed.`);
