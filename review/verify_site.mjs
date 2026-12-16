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

// 1. Verify Core Share Count, Verified Dec 15 Close ($8.28), ADS Ratio & Starting TBV Bridge
const m = LU.meta;
assert.equal(m.priceUsd, 8.28, "Market price must be verified Dec 15 close $8.28/ADS");
assert.equal(m.adsRatio, 20, "ADS ratio must be 1 ADS = 20 ordinary shares");
approx(m.adsM, 86.6694, 0.001, "ADS count (M)");
approx(m.mcapUsd, 717.62, 0.05, "Market cap ($M)");
approx(m.q3TbvOwnersRmb, 67468.02, 0.05, "Q3 2026 Standard TBV (RMB M)");
approx(m.q3TbvOwnersRmb - m.estQ4OwnerLossRmb, m.ye26TbvOwnersRmb, 0.01, "Q3 -> YE26E TBV bridge");

// 2. Verify Exact Preset Outputs (Round 6 — $8.28 Close + Ordinary Statutory 10% WHT + CAR >= 13.0%)
const bear = solveScenario({ ...LU.presets.bear });
const base = solveScenario({ ...LU.presets.base });
const bull = solveScenario({ ...LU.presets.bull });

approx(bear.tvUsd, 17.98, 0.01, "Bear 2031 TV");
approx(bear.cumDivsUsd, 1.15, 0.01, "Bear Cum Net Divs");
approx(bear.moic, 2.31, 0.01, "Bear MOIC");
approx(bear.irr * 100, 18.5, 0.1, "Bear IRR");
approx(bear.y5TbvUsd, 89.90, 0.02, "Bear 2031E Stressed TBV/ADS");
approx(bear.y5NiRmb, 1647, 2, "Bear 2031E NI (RMB M)");
approx(bear.y5PacfCar, 14.7, 0.1, "Bear 2031E PACF CAR");
assert.ok(bear.years[4].pacfDiv100 > 0, "Bear PACF must actively upstream surplus dividends");

approx(base.tvUsd, 47.20, 0.01, "Base 2031 TV");
approx(base.cumDivsUsd, 7.18, 0.01, "Base Cum Net Divs");
approx(base.moic, 6.57, 0.01, "Base MOIC");
approx(base.irr * 100, 48.8, 0.1, "Base IRR");
approx(base.y5TbvUsd, 118.00, 0.02, "Base 2031E Stressed TBV/ADS");
approx(base.y5NiRmb, 4109, 2, "Base 2031E NI (RMB M)");
approx(base.impliedPe, 6.7, 0.1, "Base Implied 2031E P/E");
approx(base.y5PacfCar, 13.0, 0.1, "Base 2031E PACF CAR");
approx(base.years[0].niOwners, 1000, 2, "Base 2027E owner net income (post CPN WHT)");
assert.ok(base.years[0].niOwners > 0, "Base 2027E must be modestly owner-profitable after the CPN withholding tax");
assert.equal(base.years[0].grossDivRmb, 0, "Base 2027E gross dividend must be $0 despite positive owner profit");
assert.equal(base.years[0].netDivUsd, 0, "Base 2027E net dividend must be $0 despite positive owner profit");
const fallbackBase = solveScenario({ ...LU.presets.base, sboLosses: undefined });
approx(fallbackBase.tvUsd, base.tvUsd, 1e-9, "Fallback sboLosses path must match the Round 6.6 Base when omitted");
approx(fallbackBase.years[0].sboNi, base.years[0].sboNi, 1e-9, "Fallback sboLosses path must reproduce Base 2027E SBO NI");
assert.ok(base.years.every(y => y.pacfImpliedCar >= 12.99), "Base PACF CAR must stay >= 13.0% every year");
assert.ok(base.years[4].pacfDiv100 > 900, "Base PACF must actively upstream surplus dividends with 30% NCI leakage");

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

approx(bull.tvUsd, 91.80, 0.01, "Bull 2031 TV");
approx(bull.cumDivsUsd, 14.55, 0.01, "Bull Cum Net Divs");
approx(bull.moic, 12.85, 0.01, "Bull MOIC");
approx(bull.irr * 100, 72.5, 0.1, "Bull IRR");
approx(bull.y5TbvUsd, 131.15, 0.02, "Bull 2031E Stressed TBV/ADS");
approx(bull.y5NiRmb, 6597, 2, "Bull 2031E NI (RMB M)");
approx(bull.y5PacfCar, 13.0, 0.1, "Bull 2031E PACF CAR");
assert.ok(bull.years.every(y => y.pacfImpliedCar >= 12.99), "Bull PACF CAR must stay >= 13.0% every year");

// 3. Verify the solver-derived Distressed Lowball and 4-State Probability-Weighted Returns
const downside = solveScenario({ ...LU.presets.downside });
approx(downside.tvUsd, 8.99, 0.02, "Distressed Lowball TV");
approx(downside.moic, 1.09, 0.01, "Distressed Lowball MOIC");
approx(downside.irr * 100, 1.7, 0.1, "Distressed Lowball 5Y IRR");
approx(downside.cumDivsUsd, 0.00, 0.001, "Distressed Lowball cumulative dividends");
approx(downside.y5TbvUsd, 59.95, 0.02, "Distressed Lowball 2031E TBV/ADS");
approx(downside.y5NiRmb, -3372, 2, "Distressed Lowball 2031E NI");
assert.equal(downside.years.every(y => y.grossDivRmb === 0), true, "Distressed Lowball must pay $0 dividends");
assert.equal(downside.years.every(y => y.sboNi < 0), true, "Distressed Lowball SBO must remain loss-making");
assert.ok(LU.presets.downside.sboLosses[4] > LU.presets.downside.sboLosses[0], "Distressed Lowball credit losses must rise over the path");
assert.ok(downside.tvUsd > m.priceUsd, "Distressed Lowball should be dead money (above entry) rather than an arbitrary wipeout");

const w = LU.stateWeights;
approx(w.downside, 0.20, 1e-9, "Downside state weight");
approx(w.bear, 0.25, 1e-9, "Bear state weight");
approx(w.base, 0.40, 1e-9, "Base state weight");
approx(w.bull, 0.15, 1e-9, "Bull state weight");
approx(w.downside + w.bear + w.base + w.bull, 1.0, 1e-9, "State weights must sum to 100%");
// Year-by-year severity ordering: Bull < Base < Bear <= Downside (lower credit loss = better case).
for (let i = 0; i < 5; i++) {
  assert.ok(
    LU.presets.bull.sboLosses[i] < LU.presets.base.sboLosses[i] &&
    LU.presets.base.sboLosses[i] < LU.presets.bear.sboLosses[i] &&
    LU.presets.bear.sboLosses[i] <= LU.presets.downside.sboLosses[i],
    `SBO credit-loss ordering must satisfy Bull < Base < Bear <= Downside in ${2027 + i}E`
  );
}
const states = { downside, bear, base, bull };
const wtdCfs = [0, 1, 2, 3, 4, 5].map(i => Object.keys(states).reduce((s, k) => s + w[k] * states[k].cfs[i], 0));
const wtdCfIrr = computeIrr(wtdCfs) * 100;
const expMoic = Object.keys(states).reduce((s, k) => s + w[k] * states[k].moic, 0);
const avgScenIrr = Object.keys(states).reduce((s, k) => s + w[k] * states[k].irr, 0) * 100;
const annExpMoic = (Math.pow(expMoic, 1 / 5) - 1) * 100;

approx(wtdCfIrr, 42.1, 0.1, "4-State Expected-CF IRR");
approx(expMoic, 5.35, 0.01, "4-State Exp MOIC");
approx(avgScenIrr, 35.4, 0.1, "4-State Avg Scen IRR");
approx(annExpMoic, 39.8, 0.1, "4-State Ann Exp MOIC");
const cfsDown10 = [0, 1, 2, 3, 4, 5].map(i => 0.10 * downside.cfs[i] + 0.25 * bear.cfs[i] + 0.50 * base.cfs[i] + 0.15 * bull.cfs[i]);
const cfsDown30 = [0, 1, 2, 3, 4, 5].map(i => 0.30 * downside.cfs[i] + 0.25 * bear.cfs[i] + 0.30 * base.cfs[i] + 0.15 * bull.cfs[i]);
approx(computeIrr(cfsDown10) * 100, 45.1, 0.1, "Downside 10% / Base 50% Expected-CF IRR");
approx(computeIrr(cfsDown30) * 100, 38.7, 0.1, "Downside 30% / Base 30% Expected-CF IRR");

// 2-State Sandbox default
approx(base.expIrr * 100, 42.9, 0.1, "2-State Sandbox Default IRR");
approx(base.expMoic, 5.47, 0.01, "2-State Sandbox Default MOIC");

// 3b. Unweighted normalized credit-cycle / tangible-book triangulation (never enters state weights)
const normalized = computeNormalizedTriangulation();
assert.ok(normalized, "Unweighted normalized triangulation must compute");
assert.equal(LU.normalizedTriangulation.unweighted, true, "Triangulation must be marked unweighted");
assert.equal(LU.normalizedTriangulation.creditAddonBps, 60, "Normalized credit add-on must be 60 bps");
assert.equal(LU.normalizedTriangulation.coePct, 14.0, "Normalized CoE must be 14%");
assert.equal(LU.normalizedTriangulation.terminalGrowthPct, 1.0, "Normalized terminal growth must be 1%");
assert.equal(LU.normalizedTriangulation.label, "Unweighted Normalized Credit-Cycle & Full-DTA Sensitivity", "Normalized-check label must be current");
approx(LU.normalizedTriangulation.dqAnchors.sbo.m3FlowPct, 0.9, 1e-9, "Normalized SBO C-M3 anchor must be post-runoff 0.9%");
approx(LU.normalizedTriangulation.dqAnchors.sbo.dpd30Pct, 5.0, 1e-9, "Normalized SBO DPD30+ anchor must be 5.0%");
approx(LU.normalizedTriangulation.dqAnchors.sbo.dpd90Pct, 3.0, 1e-9, "Normalized SBO DPD90+ anchor must be 3.0%");
assert.ok(!("normalized" in LU.stateWeights), "Normalized triangulation must not be a probability-weighted state");
approx(normalized.facts.reportedBookPerAds, 133.42, 0.01, "Reported Q3 owners' book / ADS");
approx(normalized.facts.standardTbvPerAds, 116.11, 0.01, "Standard Q3 TBV / ADS");
approx(normalized.facts.baseStartTbvPerAds, 101.05, 0.01, "Base-start stressed TBV / ADS");
approx(normalized.facts.hardTbvPerAds, 94.51, 0.01, "Full-DTA normalized tangible book / ADS");
approx(normalized.dq.sboCredit, 7.00, 0.001, "Normalized SBO credit cost");
approx(normalized.dq.pacfCredit, 6.57, 0.001, "Normalized PACF credit cost");
approx(normalized.dq.sboPbt, 1.80, 0.001, "Normalized SBO pre-tax take");
approx(normalized.dq.pacfPbt, 2.33, 0.001, "Normalized PACF pre-tax take");
approx(normalized.credit.price, 35.24, 0.02, "Credit-Cycle normalized 2031 value");
approx(normalized.credit.irr * 100, 40.0, 0.1, "Credit-Cycle normalized IRR");
approx(normalized.credit.moic, 4.94, 0.01, "Credit-Cycle normalized MOIC");
approx(normalized.credit.niRmb, 3322, 2, "Credit-Cycle normalized 2031 NI");
approx(normalized.credit.roePct, 5.03, 0.02, "Credit-Cycle normalized ROTCE");
approx(normalized.credit.tbvPerAds, 113.59, 0.02, "Credit-Cycle normalized ending TBV/ADS");
approx(normalized.credit.fairPtbv, 0.31, 0.001, "Credit-Cycle justified P/TBV");
approx(normalized.credit.fairPe, 6.16, 0.05, "Credit-Cycle implied P/E");
approx(normalized.book.price, 35.15, 0.02, "Tangible-book normalized 2031 value");
approx(normalized.book.irr * 100, 39.8, 0.1, "Tangible-book normalized IRR");
approx(normalized.book.niRmb, 3276, 2, "Tangible-book normalized 2031 NI");
approx(normalized.book.roePct, 5.28, 0.02, "Tangible-book normalized ROTCE");
approx(normalized.book.tbvPerAds, 106.77, 0.02, "Tangible-book normalized ending TBV/ADS");
approx(normalized.book.fairPtbv, 0.33, 0.001, "Tangible-book justified P/TBV");
approx(normalized.diff.creditMinusBase, -11.96, 0.02, "Credit-Cycle minus Base");
approx(normalized.diff.bookMinusCredit, -0.08, 0.02, "Tangible-book minus Credit-Cycle");
assert.ok(normalized.credit.price < normalized.base.price && normalized.book.price < normalized.base.price, "Both normalized lenses must be below Base but above spot");
assert.ok(normalized.book.price > m.priceUsd && normalized.credit.price > m.priceUsd, "Normalized lenses remain above the $8.28 spot");

// 4. Verify All 12 Cells of 4x3 Exit Matrix + 0.00x Dividend-Only Check
const expectedGrid = {
  bear: { 0.07: [6.29, -2.2], 0.20: [17.98, 18.5], 0.40: [35.96, 35.3], 0.70: [62.93, 50.8] },
  base: { 0.07: [8.26, 15.5], 0.20: [23.60, 33.1], 0.40: [47.20, 48.8], 0.70: [82.60, 64.1] },
  bull: { 0.07: [9.18, 29.6], 0.20: [26.23, 44.0], 0.40: [52.46, 58.2], 0.70: [91.80, 72.5] }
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
approx(baseZero.moic, 0.87, 0.01, "Base @ 0.00x MOIC (Div-Only)");
approx(baseZero.irr * 100, -3.7, 0.1, "Base @ 0.00x IRR (Div-Only)");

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
    downsideProb: Math.floor(rand() * 66)
  };
  const r = solveScenario(params);
  assert.ok(Number.isFinite(r.tvUsd) && Number.isFinite(r.irr) && Number.isFinite(r.expIrr), `Non-finite at sample ${i}`);
}

// 6. Verify 32-Entry Regulatory Dataset Integrity & Corrected Statutory Pinpoint Citations (H2, H3, M9)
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

// Ensure corrected statutory IDs are present and mis-cited IDs are removed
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
assert.ok(gitattributes.includes("eol=lf"), ".gitattributes must enforce LF line endings for cross-platform reproducibility");
assert.ok(css.includes("tr.row-highlight") && css.includes("td.pos") && css.includes("td.neg") && css.includes("td.blue"), "CSS must style row-highlight and td color classes");
assert.ok(css.includes(".timeline.timeline-4") && css.includes(".matrix-pair {\n  display: grid;"), "CSS must define responsive .timeline-4 and display:grid on .matrix-pair");
assert.ok(!html.includes("grid-template-columns:repeat(4"), "index.html must not use inline 4-col grid style on .timeline");
assert.ok(!html.includes("`QFIN`"), "index.html must not contain raw markdown backticks");
assert.ok(!html.includes("**"), "index.html must not contain raw Markdown emphasis asterisks");
assert.ok(html.includes('id="readingProgress"'), "index.html must include id=readingProgress");
assert.ok(html.includes('integrity="sha384-JUh163oCRItcbPme8pYnROHQMC6fNKTBWtRG3I3I0erJkzNgL7uxKlNwcrcFKeqF"'), "Chart.js SRI hash must be present");
assert.ok(html.includes('role="tab"') && html.includes('role="tabpanel"'), "WAI-ARIA tab roles must be present");
assert.ok(html.includes('id="slMult" min="0.00"'), "Exit multiple slider must allow 0.00x");
assert.ok(html.includes('id="slSboLoss"') && html.includes('max="16.0"'), "SBO credit-cost slider must expose the Distressed Lowball 16% ending rate");
assert.equal(LU.presets.downside.sboLoss, 16.0, "Downside sboLoss slider default must equal its ending 16% path value");
assert.ok(html.includes('id="triangulation"') && (html.match(/class="tri-tab(?: active)?"/g) || []).length === 3, "Triangulation must have a 3-tab UI");
assert.ok((html.match(/class="tri-panel(?: active)?"/g) || []).length === 3, "Triangulation must have 3 switchable panels");
assert.ok(html.includes('data-tri-tab="credit"') && html.includes('data-tri-tab="book"') && html.includes('data-tri-tab="diff"'), "Triangulation tabs must expose credit-cycle, tangible-book and difference views");
assert.ok(html.includes('id="triCreditPrice"') && html.includes('id="triBookPrice"') && html.includes('id="triTriangulatedRange"'), "Triangulation must display both prices and the difference/range");
assert.ok((html.match(/<details class="tri-details"/g) || []).length === 2, "Each normalized lens needs an expandable logic area");
assert.ok(css.includes(".triangulation") && css.includes(".tri-panel[hidden]") && css.includes(".tri-tab.active"), "Triangulation stylesheet must provide tab and panel states");
assert.ok(html.includes("UNWEIGHTED NORMALIZED CHECK") && html.includes("EXCLUDED FROM THE 4-STATE PROBABILITY WEIGHTS"), "Normalized check must be clearly labelled unweighted");
assert.ok(html.includes("$35.24") && html.includes("$35.15") && html.includes("5.0%") && html.includes("3.0%") && html.includes("NPL 1.5%"), "Normalized-check values and DQ anchors must appear in index.html");
assert.ok(!html.includes("$3,276M") && !dossier.includes("$3,276M"), "Owner net income amounts must use RMB (¥), not dollars");
assert.ok(html.includes("¥3,276M") && html.includes("¥3,322M") && dossier.includes("¥3,276M"), "Normalized owner net income must be shown in RMB");
assert.ok(html.includes("0.31× P/TBV ÷ 5.03% ROTCE = 6.2×") && !html.includes("5.03% ROTCE / 0.31×"), "P/E cross-check must use P/TBV divided by ROTCE");
assert.ok(LU.normalizedTriangulation.dqAnchors.sbo.observedRange.includes("1.1%, 0.9%, 1.1%") && !LU.normalizedTriangulation.dqAnchors.sbo.observedRange.includes("1.0%–1.3%"), "C-M3 historical range must match the periods series");
assert.ok(html.includes("monthly cohort entering a three-month roll to NPL") && dossier.includes("monthly cohort entering a three-month roll to NPL"), "C-M3 must be explained as the monthly cohort entering a three-month roll to NPL");
assert.ok(html.includes("14.4% annualized gross NPL inflow") && dossier.includes("14.4% annualized gross NPL inflow"), "C-M3 sustained 1.2% must imply about 14.4% annualized gross NPL inflow before recoveries");
assert.ok(html.includes("Normalized post-runoff anchors") && dossier.includes("Normalized post-runoff anchors"), "Lens 01 DQ anchors must be labelled normalized post-runoff");
assert.ok(!html.includes("not a monthly default rate") && !dossier.includes("not a monthly default rate") && !readme.includes("four quarters"), "The erroneous monthly-flow rebuttal must be removed from public files");
assert.ok(!dossier.includes("not14.4") && !dossier.includes("Stage2/3") && !dossier.includes("IFRS9") && !html.includes("*normalized post-runoff*"), "Copy/spacing typos must be fixed");
assert.ok(!html.includes("Tangible-Book starting point") && html.includes("Full-DTA sensitivity starting point"), "Factstrip label must use the renamed Full-DTA sensitivity");
assert.ok(html.indexOf("2031 normalized value / ADS &bull; unweighted") < html.indexOf("2031 value / ADS &bull; same-model DTA sensitivity"), "Lens 01 and Lens 02 eyebrow labels must not be swapped");
assert.ok(!dossier.includes("PACF funds at analyst-est. ~2.05%"), "Dossier Part 4 CFC Arts. 15–16 row must be synchronized to the debt-cost basis");
assert.ok(html.includes("not independent valuation models") && html.includes("DTA write-down sensitivity") && dossier.includes("not independent confirmation"), "Full-DTA lens must be framed as a linked sensitivity, not independent triangulation");
assert.ok(!html.includes("separately derived from the flow statement") && !dossier.includes("two lenses converge"), "Old independent-triangulation wording must be removed");
assert.ok(html.includes("app.js?v=6.6.1") && html.includes("data.js?v=6.6.1"), "Scripts must be cache-busted for the Round 6.6 copy-edit build");
assert.ok(!dossier.includes("Rounds 5–6.2") && dossier.includes("Rounds 5–6.6"), "Dossier QA-log reference must be synced to Round 6.6");
assert.ok(dossier.includes("Unweighted Normalized Credit-Cycle & DTA Sensitivity (Round 6.3–6.6)"), "Dossier Executive Snapshot row must carry the current round range");
assert.ok(dossier.includes("Round 6.2 Downside replacement, and the Round 6.3–6.6 normalized-check corrections and earlier-profitability reset"), "Dossier QA-log sentence must read grammatically");
const cfcFunding = LU.regulations.find(r => r.id === "CFC Arts. 15–16");
assert.ok(cfcFunding && cfcFunding.luDetail.includes("~2.40%–2.50%") && cfcFunding.luDetail.includes("2.20%–3.08%") && cfcFunding.luDetail.includes("directional only"), "CFC interbank funding entry must include the Round 6.3 debt-cost basis and circular cross-check");
assert.ok(html.includes("$8.28") && html.includes("$47.20") && html.includes("+42.1%") && html.includes("+35.4%") && html.includes("$8.99") && html.includes("Distressed Lowball"), "Round 6.6 valuation metrics must appear in index.html");
assert.ok(dossier.includes("$8.28") && dossier.includes("$47.20") && dossier.includes("+42.1%") && dossier.includes("+35.4%") && dossier.includes("$8.99") && dossier.includes("Distressed Lowball") && dossier.includes("$72.00"), "Dossier must be synced with Round 6.6 website");
assert.ok(dossier.includes("Unweighted Normalized Credit-Cycle and Full-DTA Write-down Sensitivity") && dossier.includes("$35.24") && dossier.includes("$35.15") && dossier.includes("+60 bps"), "Dossier must document the unweighted normalized credit-cycle and DTA sensitivity");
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
assert.equal(summaryJson.current_price_usd, 8.28, "summary JSON current_price_usd");
assert.equal(summaryJson.base_price_usd, 47.20, "summary JSON base_price_usd");
assert.equal(summaryJson.bear_price_usd, 17.98, "summary JSON bear_price_usd");
assert.equal(summaryJson.bull_price_usd, 91.80, "summary JSON bull_price_usd");
assert.equal(summaryJson.downside_price_usd, 8.99, "summary JSON downside_price_usd");
assert.equal(summaryJson.wtd_cf_irr_pct, 42.1, "summary JSON wtd_cf_irr_pct");
assert.equal(summaryJson.avg_scenario_irr_pct, 35.4, "summary JSON avg_scenario_irr_pct");
assert.equal(summaryJson.prob_downside_pct, 20.0, "summary JSON prob_downside_pct");
assert.equal(summaryJson.prob_capital_loss_pct, 0.0, "summary JSON prob_capital_loss_pct");
assert.equal(summaryJson.expected_moic, 5.35, "summary JSON expected_moic");
assert.equal(summaryJson.normalized_unweighted, true, "summary JSON must mark triangulation unweighted");
assert.equal(summaryJson.normalized_credit_price_usd, 35.24, "summary JSON normalized credit-cycle price");
assert.equal(summaryJson.normalized_tangible_book_price_usd, 35.15, "summary JSON normalized tangible-book price");
assert.equal(LU.meta.valuationDate, summaryJson.valuation_date, "data.js valuationDate must match summary JSON");
assert.equal(LU.meta.marketPriceDate, summaryJson.market_price_date, "data.js marketPriceDate must match summary JSON");

// 8. Verify Q3 2026 Liquidity Divergence & 4-Column Normalized Unit Economics Waterfall
assert.ok(LU.fundingDivergence && LU.fundingDivergence.entries.length === 4, "fundingDivergence must have 4 entries");
assert.equal(LU.fundingDivergence.chinaLpr1Y, 3.00, "China 1Y LPR benchmark must be 3.00%");
const [fdPacf, fdSbo, fdQfin, fdFinv] = LU.fundingDivergence.entries;
assert.ok(fdPacf.q3Pct < LU.fundingDivergence.chinaLpr1Y, "PACF funding estimate must be below 3.00% 1Y LPR");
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
approx(uePacf.coreNetTake, LU.presets.base.pacfRoa, 0.01, "4-col PACF coreNetTake matches Base mature RoAL");
approx(uePacf.coreNetTake * 0.70 + 0.20, uePacf.allInNetTake, 0.001, "4-col PACF allInNetTake = 70% + 20 bps servicing");
assert.ok(uePacf.coreNetTake > ueFinv.coreNetTake && ueFinv.coreNetTake > ueQfin.coreNetTake, "PACF normalized net take rate must lead peers");

assert.ok(html.includes('id="fundingDivergenceChart"') && html.includes('id="takeRateChart"'), "HTML must include Charts F & G canvases");
assert.ok(html.includes("impossible to maintain a 3% take rate") && html.includes("4x LPR"), "HTML must include verbatim QFIN 3% abandonment & 4x LPR quotes");
assert.ok(dossier.includes("impossible to maintain a 3% take rate") && dossier.includes("4-Column Normalized 2029E–2030E Unit Economics"), "Dossier must sync Q3 liquidity & 4-column take-rate sections");

// 9. Round 6 External Review Merge & Internal QA Regression Guards
const qaLog = readLf("review/qa_and_external_review_log.md");
assert.ok(qaLog.length > 2000, "Round 6 QA & External Review Merge Log must exist and be populated");
assert.ok(!fs.existsSync(path.join(ROOT, "review/institutional_audit_r5.md")), "Superseded Round 5 self-audit file must be removed");

// Stale Round 1–6.0 error strings must be eradicated
assert.ok(!html.includes("$8.03"), "index.html must not contain stale Dec 14 price $8.03");
assert.ok(!readme.includes("$8.03"), "README.md must not contain stale Dec 14 price $8.03");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["README.md", readme], ["data.js", dataCode]]) {
  for (const forbidden of [
    "HKEX Rule 2.10",
    "PwC withdrew",
    "Nuclear TBV Floor",
    "nuclear TBV floor",
    "NFRA Cuts CFC Ceiling From 24%",
    "Independent Institutional Audit Log",
    "3.3% interbank funding",
    "10+ consecutive quarters",
    "30%–40% dividend",
    "30–40%",
    "former GM",
    "includes RMB 1.37B already 100%-impaired",
    "$113.62",
    "$66,282",
    "17 straight months",
    "was the ONLY",
    "institutional_audit_r5.md",
    "Note 20's filed",
    "Chapter 5 (Articles 51–55)",
    "Chapter 5 (Arts. 51–55)",
    "Simple probability-weighted",
    "or charging hidden fees",
    "compounded over four quarters",
    "4.7% annual new NPL",
    "not a monthly default rate",
    "2024–26 SBO tax losses expire 2029–31",
    "~2.05% est. interbank/ABS funding",
    "RMB 130B volume",
    "Dec 22 EGM Notice (Nov 6, 2026)",
    "Catastrophe",
    "catastrophe",
    "20% Cat",
    "$2.50/ADS Yr 3",
    "30.30x",
    "5.09x",
    "38.5% Ann",
    "+27.9%",
    "+40.9%",
    "$50,900"
  ]) {
    assert.ok(!text.includes(forbidden), `${name} must not retain superseded/inaccurate phrasing: ${forbidden}`);
  }
}

// Required Round 6 / 6.1 verified facts must be present across HTML & dossier
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  for (const needle of [
    "1.89%", "¥9.79B", "20%–40%", "RMB 32.63B", "RMB 6.60B", "35.0%",
    "18 consecutive monthly fixings", "19.0%", "¥56.5B", "¥12.1B",
    "SFC Takeovers Code Rule 2.10", "1.48", "Dec 8, 2026", "qa_and_external_review_log.md",
    "$7.18", "$118.00", "5.35x", "35.4%", "42.1%", "$8.99", "Distressed Lowball",
    "distributable owner cash flow", "0.15×", "RMB 18.0B"
  ]) {
    assert.ok(text.includes(needle), `${name} must include verified Round 6/6.1 fact: ${needle}`);
  }
}
assert.ok(html.includes("Q4 2026 transition/cleanup loss") && html.includes("Q1–Q2 2027 quarterly operating breakeven") && html.includes("modest full-year 2027 owner GAAP profit"), "Website must state the Q4 2026 cleanup-loss → Q1-Q2 2027 breakeven → 2027 owner-profit sequence");
assert.ok(html.includes("2027E dividends are $0 even with positive owner profit") && dossier.includes("2027E dividends remain") && dossier.includes("Oct 8, 2027 US$508M PAOH CPN redemption"), "Both files must explain why 2027E dividends stay zero despite positive owner profit");
assert.ok(html.includes("RMB 80.0B 9M 2026 gross attrition identity") && dossier.includes("RMB 80.0B 9M 2026 gross attrition identity"), "SBO runoff narrative must be anchored to the RMB 80.0B 9M gross attrition identity");
assert.ok(!html.includes("H1 2028") && !dossier.includes("H1 2028"), "Superseded H1 2028 vintage-runoff assumption must be removed");
assert.ok(!/late\s*2026\s*breakeven/i.test(html) && !html.includes("2027E remains loss-making") && !html.includes("loss-making in 2027"), "Timeline must not suggest a late-2026 breakeven or a 2027 loss year");
assert.ok(html.includes("Q1–Q2 2027 — Operating Breakeven &amp; Credit-Cost Step-Down") && !html.includes("H2 2027 — SBO Vintage Runoff Inflection"), "Part 7 catalyst must use the Q1–Q2 2027 operating-breakeven timeline");
assert.equal((html.match(/¥378–426M\/yr/g) || []).length, 2, "Both treasury-yield mentions must show the Round 6.6 ¥378–426M range");
assert.ok(!html.includes("¥378–404M/yr"), "Stale treasury-yield range must be removed");
assert.ok(html.includes("unrounded −$0.0846") && dossier.includes("unrounded −$0.0846"), "Rounded normalized price difference must carry the unrounded clarification in HTML and dossier");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["QA log", qaLog]]) {
  for (const droppedSpace of ["from11.2%", "by22–23%", "total99.9", "at1.0%", "resumes2028E", "with2028E7.5%", "RMB70–75B+", "RMB50B", "NI¥3,322M", "or0.07×", "the70–75B", "an80B", "P/E6.7x", "ROE6.0%"]) {
    assert.ok(!text.includes(droppedSpace), `${name} still contains dropped-space typo: ${droppedSpace}`);
  }
}
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["README.md", readme]]) {
  for (const superseded of ["$45.77", "+47.7%", "$90.82", "+72.2%", "$8.88", "+1.4%", "$17.83", "2.29x", "5.34x", "$53,414"]) {
    assert.ok(!text.includes(superseded), `${name} still contains superseded Round 6.5 value: ${superseded}`);
  }
}
assert.ok(html.includes("91.64%") && html.includes("61.98%") && html.includes("80.42%"), "HTML IFRS 9 table must use 2-decimal YE24 coverage");
assert.ok(fdPacf.q3Pct === 2.40 && fdPacf.q2Pct === 2.45, "Chart F PACF debt-rate estimate must be 2.45% -> 2.40% (apples-to-apples with peer debt funding rates)");
assert.ok(fdPacf.yoyNote.includes("2.20%–3.08%") && fdPacf.yoyNote.includes("2.50%"), "PACF funding tooltip must show the circular deposit-rate cross-check");
assert.ok(dossier.includes("2.20%–3.08%") && dossier.includes("2.50%") && dossier.includes("Nov 27"), "Dossier must include the circular evidence and corrected filing dates");
assert.ok(html.includes("Nov 27, 2026") && dossier.includes("Nov 27"), "Both files must cite the Nov 27 EGM materials date");
assert.ok(html.includes("cumulative historical transaction volume") && dossier.includes("cumulative historical transaction volume"), "Juzi scale must be described as cumulative historical volume");
assert.ok(html.includes("9:00 p.m. ET / Oct 28, 9:00 a.m. HKT") && dossier.includes("9:00 p.m. ET"), "Q3 call timing must show both ET and HKT");

// 10. Round 6.1 PACF Recurring Cash Dividend Gate & Coverage Assertions
assert.ok(bear.minDivCashCoverage >= 1.15, `Bear recurring dividend cash coverage must be >= 1.15x (got ${bear.minDivCashCoverage})`);
assert.ok(base.minDivCashCoverage >= 1.50, `Base recurring dividend cash coverage must be >= 1.50x (got ${base.minDivCashCoverage})`);
assert.ok(bull.minDivCashCoverage >= 1.25, `Bull recurring dividend cash coverage must be >= 1.25x (got ${bull.minDivCashCoverage})`);

// Exact extreme-stress test: pacfCagr = 28, sboLoss = 12, payout = 50 and 60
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
      assert.equal(yr.grossDivRmb, 0, `Unfunded dividend paid at payout=${stressPayout} yr=${yr.yr} while PACF upstreamed 0 and SBO lost money`);
    }
  }
  assert.equal(stress.cumDivsUsd, 0, `Extreme stress (pacfCagr=28, sboLoss=12, payout=${stressPayout}) must gate total dividends to $0`);
}

// Verify Bear/Base/Bull 1-tick slider continuity (ROA, SBO Loss, AND shiftedPacfGs CAGR!)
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
assert.ok(baseCagrTick.tvUsd > base.tvUsd && (baseCagrTick.tvUsd - base.tvUsd) < 0.5, `Base +50 bps PACF CAGR tick (shiftedPacfGs) must move smoothly (got ${base.tvUsd.toFixed(2)} -> ${baseCagrTick.tvUsd.toFixed(2)})`);

const bullTick = solveScenario({
  ...LU.presets.bull,
  sboLoss: LU.presets.bull.sboLoss + 0.1,
  pacfRoas: LU.presets.bull.pacfRoas,
  sboLosses: LU.presets.bull.sboLosses.map(v => Math.max(0.01, v + 0.001))
});
assert.ok(bullTick.tvUsd < bull.tvUsd && (bull.tvUsd - bullTick.tvUsd) < 2.0, `Bull +10 bps SBO loss tick must move smoothly downward (got ${bull.tvUsd.toFixed(2)} -> ${bullTick.tvUsd.toFixed(2)})`);

console.log("ALL LUFAX ROUND 6.6 QA & MODEL REGRESSION CHECKS PASSED:");
console.log(`  Entry Price: $${m.priceUsd.toFixed(2)}/ADS (Dec 15 Close) | MCap $${m.mcapUsd.toFixed(2)}M | Ordinary 10% WHT + Recurring Cash Dividend Gate`);
console.log(`  Unweighted normalized check: Credit-Cycle $${normalized.credit.price.toFixed(2)} (+${(normalized.credit.irr * 100).toFixed(1)}% IRR) | Full-DTA sensitivity $${normalized.book.price.toFixed(2)} (+${(normalized.book.irr * 100).toFixed(1)}% IRR) | range $35.15–$35.24, EXCLUDED from weights`);
console.log(`  Distressed Lowball: $${downside.tvUsd.toFixed(2)} (+${(downside.irr * 100).toFixed(1)}% IRR, ${downside.moic.toFixed(2)}x, $${downside.cumDivsUsd.toFixed(2)} divs, 2031E TBV $${downside.y5TbvUsd.toFixed(2)})`);
console.log(`  Bear: $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}% IRR, ${bear.moic.toFixed(2)}x, +$${bear.cumDivsUsd.toFixed(2)} net divs, min cash cov ${bear.minDivCashCoverage.toFixed(2)}x, CAR ${bear.y5PacfCar.toFixed(1)}%)`);
console.log(`  Base: $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}% IRR, ${base.moic.toFixed(2)}x, +$${base.cumDivsUsd.toFixed(2)} net divs, min cash cov ${base.minDivCashCoverage.toFixed(2)}x, ${base.impliedPe.toFixed(1)}x P/E, CAR ${base.y5PacfCar.toFixed(1)}%)`);
console.log(`  Bull: $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}% IRR, ${bull.moic.toFixed(2)}x, +$${bull.cumDivsUsd.toFixed(2)} net divs, min cash cov ${bull.minDivCashCoverage.toFixed(2)}x, CAR ${bull.y5PacfCar.toFixed(1)}%)`);
console.log(`  4-State: +${avgScenIrr.toFixed(1)}% Avg Scen IRR | +${wtdCfIrr.toFixed(1)}% Exp-CF IRR | ${expMoic.toFixed(2)}x Exp MOIC (+${annExpMoic.toFixed(1)}% 5Y ann. MOIC)`);
console.log(`  Extreme Stress Gate (pacfCagr=28%, sboLoss=12%, payout=50%/60%): $0.00 unfunded dividends verified.`);
console.log(`  20,000 Monte-Carlo samples + Ordinary WHT + Cash Gate + shiftedPacfGs + unweighted normalized check + factual cleanup guards passed.`);
