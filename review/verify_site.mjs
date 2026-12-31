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

// 1. Core Share Count, Dec 30 Price ($7.22), Dec 30 Spot FX (6.67) & YE26E Bridge
const m = LU.meta;
assert.equal(m.valuationDate, "2026-12-31", "Valuation date must be 2026-12-31");
assert.equal(m.marketPriceDate, "2026-12-30", "Market price date must be 2026-12-30");
assert.equal(m.priceUsd, 7.22, "Market price must be $7.22/ADS");
assert.equal(m.fxUsdCny, 6.67, "Spot FX must be 6.67 CNY/USD");
assert.equal(m.paohCpnWhtRmb, 338.8, "PAOH CPN WHT RMB must be 338.8 ($50.8M at 6.67)");
assert.equal(m.adsRatio, 20, "ADS ratio must be 1:20");
approx(m.adsM, 86.6694, 0.001, "ADS count (M)");
approx(m.mcapUsd, 625.75, 0.05, "Market cap ($M)");
approx(m.q3TbvOwnersRmb - m.estQ4TbvHitRmb, m.ye26TbvOwnersRmb, 0.01, "Q3 -> YE26E TBV bridge");
approx(m.q4DtaWritedownMidRmb, (m.q4DtaWritedownLowRmb + m.q4DtaWritedownHighRmb) / 2, 1e-9, "Q4 DTA write-down midpoint");
approx(m.q3DtaRmb - m.q4DtaWritedownMidRmb, m.ye26RemDtaRmb, 0.001, "Q3 DTA less Q4 midpoint equals estimated residual DTA");
approx((m.q3DtaRmb - m.q4DtaWritedownLowRmb) / m.fxUsdCny, 390.5, 0.1, "Low-end write-down implies ~$391M residual DTA");
approx((m.q3DtaRmb - m.q4DtaWritedownHighRmb) / m.fxUsdCny, 240.6, 0.1, "High-end write-down implies ~$241M residual DTA");
const dtaBridgeTbvPerAds = (m.ye26TbvOwnersRmb - m.ye26RemDtaRmb - m.q3PastDueFvtplRmb) / (m.fxUsdCny * m.adsM);
approx(dtaBridgeTbvPerAds, 95.43, 0.01, "100% residual-DTA stress TBV/ADS");
const q2ConsolidatedEclUsdM = (12006.928 + 5093.690) / m.fxUsdCny;
const q2ImpliedSboEclUsdM = q2ConsolidatedEclUsdM - 500;
const q2SboBookUsdM = LU.periods.find(p => p.p === "Q2 26").sboBal / m.fxUsdCny * 1000;
approx(q2ConsolidatedEclUsdM / 1000, 2.564, 0.002, "Q2 consolidated on-BS + off-BS ECL ~$2.56B");
approx(q2ImpliedSboEclUsdM / 1000, 2.064, 0.001, "Consolidated ECL less assumed $500M PACF allowance ~$2.06B");
approx(q2ImpliedSboEclUsdM / q2SboBookUsdM * 100, 13.5, 0.1, "Jun 30 implied non-PACF/SBO coverage ~13.5%");
const ye26SboReserveUsdM = 0.135 * m.ye26SboLoansRmb / m.fxUsdCny;
approx(ye26SboReserveUsdM / 1000, 1.84, 0.01, "Rolling 13.5% coverage to YE26E SBO implies ~$1.84B ECL");
approx((q2ImpliedSboEclUsdM - ye26SboReserveUsdM) / 1000, 0.225, 0.005, "Jun 30 to YE26E at constant coverage implies ~$225M H2 reserve release");

// 2. Exact Scenario Outputs (6.67 FX + Zero Extra Day-1 DTA Haircut + Zero Day-1 Credit Double-Count + IFRS 9 Runoff-Consistent SBO Losses + Ordinary 10% WHT + Cash Gate)
assert.equal(LU.presets.bull.tbvHaircutB, 3.498, "Bull haircut must equal 100% past-due FVTPL (3.498B RMB)");
assert.equal(LU.presets.base.tbvHaircutB, 3.498, "Base haircut must equal 100% past-due FVTPL (3.498B RMB)");
assert.equal(LU.presets.bear.tbvHaircutB, 3.498, "Bear haircut must equal 100% past-due FVTPL (3.498B RMB)");
assert.equal(LU.presets.downside.tbvHaircutB, 5.236, "Downside haircut must equal 100% L3 FVTPL (5.236B RMB)");

const downside = solveScenario({ ...LU.presets.downside });
const bear = solveScenario({ ...LU.presets.bear });
const base = solveScenario({ ...LU.presets.base });
const bull = solveScenario({ ...LU.presets.bull });
for (const [key, scenario, expectedCumOwnerM] of [
  ["downside", downside, -1519],
  ["bear", bear, -741],
  ["base", base, -199],
  ["bull", bull, 395]
]) {
  const cumOwnerM = (scenario.years[0].niOwners + scenario.years[1].niOwners) / m.fxUsdCny;
  approx(cumOwnerM, expectedCumOwnerM, 2, `${key} cumulative 2027-28 Owner NI ($M)`);
}

approx(downside.tvUsd, 10.64, 0.02, "Distressed Lowball TV");
approx(downside.moic, 1.47, 0.01, "Distressed Lowball MOIC");
approx(downside.irr * 100, 8.1, 0.1, "Distressed Lowball IRR");
approx(downside.cumDivsUsd, 0.00, 0.001, "Distressed Lowball dividends");
approx(downside.y5TbvUsd, 70.93, 0.02, "Distressed Lowball 2031E TBV/ADS");
assert.equal(downside.years.every(y => y.grossDivRmb === 0), true, "Distressed Lowball must pay $0 dividends");
assert.equal(downside.years.every(y => y.sboNi < 0), true, "Distressed Lowball SBO must remain loss-making");
assert.ok(LU.presets.downside.sboLosses[4] > LU.presets.downside.sboLosses[0], "Distressed Lowball losses must rise");

approx(bear.tvUsd, 19.27, 0.01, "Bear TV");
approx(bear.cumDivsUsd, 1.00, 0.01, "Bear Cum Net Divs");
approx(bear.moic, 2.81, 0.01, "Bear MOIC");
approx(bear.irr * 100, 23.1, 0.1, "Bear IRR");
approx(bear.y5TbvUsd, 96.37, 0.02, "Bear 2031E TBV/ADS");
approx(bear.y5NiRmb / m.fxUsdCny, 266, 2, "Bear 2031E NI ($M)");
approx(bear.impliedPe, 6.3, 0.1, "Bear Implied P/E");

approx(base.tvUsd, 37.02, 0.01, "Base TV");
approx(base.cumDivsUsd, 5.24, 0.01, "Base Cum Net Divs");
approx(base.moic, 5.85, 0.01, "Base MOIC");
approx(base.irr * 100, 44.6, 0.1, "Base IRR");
approx(base.y5TbvUsd, 105.76, 0.02, "Base 2031E TBV/ADS");
approx(base.y5NiRmb / m.fxUsdCny, 492, 2, "Base 2031E NI ($M)");
approx(base.years[0].niOwners / m.fxUsdCny, -439, 2, "Base 2027E NI ($M)");
approx(base.years[1].niOwners / m.fxUsdCny, 240, 2, "Base 2028E NI ($M)");
approx(base.impliedPe, 6.5, 0.1, "Base Implied P/E");
approx(base.y5Roe, 5.4, 0.1, "Base 2031E ROE");
approx(base.y5PacfCar, 13.0, 0.1, "Base 2031E PACF CAR");
assert.equal(base.years[0].netDivUsd, 0, "Base 2027E dividend must be $0");
approx(base.years[1].netDivUsd, 0.65, 0.01, "Base 2028E source-capped dividend");
assert.equal(base.years[1].divGated, true, "Base 2028E dividend must be capped by the source proxy");
assert.ok(base.years.every(y => y.pacfImpliedCar >= 12.63), "Base PACF CAR must stay >= 12.63%");

approx(bull.tvUsd, 56.76, 0.01, "Bull TV");
approx(bull.cumDivsUsd, 10.57, 0.01, "Bull Cum Net Divs");
approx(bull.moic, 9.33, 0.01, "Bull MOIC");
approx(bull.irr * 100, 61.4, 0.1, "Bull IRR");
approx(bull.y5TbvUsd, 113.52, 0.02, "Bull 2031E TBV/ADS");
approx(bull.y5NiRmb / m.fxUsdCny, 712, 2, "Bull 2031E NI ($M)");
approx(bull.impliedPe, 6.9, 0.1, "Bull Implied P/E");

// Strict 5-year monotonicity across Bull < Base < Bear < Downside on both sboLosses and sboOpexs
for (let t = 0; t < 5; t++) {
  assert.ok(
    LU.presets.bull.sboLosses[t] < LU.presets.base.sboLosses[t] &&
    LU.presets.base.sboLosses[t] < LU.presets.bear.sboLosses[t] &&
    LU.presets.bear.sboLosses[t] < LU.presets.downside.sboLosses[t],
    `sboLosses must be strictly monotonic at idx ${t}`
  );
  assert.ok(
    LU.presets.bull.sboOpexs[t] < LU.presets.base.sboOpexs[t] &&
    LU.presets.base.sboOpexs[t] < LU.presets.bear.sboOpexs[t] &&
    LU.presets.bear.sboOpexs[t] < LU.presets.downside.sboOpexs[t],
    `sboOpexs must be strictly monotonic at idx ${t}`
  );
}

// Scenario vectors are mandatory. A missing vector must fail, not silently use a Base-shaped path.
assert.throws(
  () => solveScenario({ ...LU.presets.base, pacfGs: undefined }),
  /five-element pacfGs array/,
  "solveScenario must reject a missing five-year path rather than silently substituting Base vectors"
);

// Ordinary statutory 10% WHT accounting identity
let prevTbv = m.ye26TbvOwnersRmb - LU.presets.base.tbvHaircutB * 1000;
for (const yr of base.years) {
  approx(yr.tbvRmb, prevTbv + yr.niOwners - yr.grossDivRmb, 0.01, `Ordinary WHT TBV roll-forward ${yr.yr}`);
  if (yr.grossDivRmb > 0) {
    const expNetDiv = Math.max(0, ((yr.grossDivRmb * (1 - m.corpDivWht)) / m.fxUsdCny / m.adsM) - m.adrFee);
    approx(yr.netDivUsd, expNetDiv, 0.0005, `Ordinary WHT net dividend ${yr.yr}`);
  }
  prevTbv = yr.tbvRmb;
}

// 3. 4-State Scenario-Weighted Result (25/25/35/15)
const w = LU.stateWeights;
approx(w.downside + w.bear + w.base + w.bull, 1.0, 1e-9, "State weights sum to 100%");
const states = { downside, bear, base, bull };
const weightedMoic = Object.keys(states).reduce((s, k) => s + w[k] * states[k].moic, 0);
const avgScenIrr = Object.keys(states).reduce((s, k) => s + w[k] * states[k].irr, 0) * 100;

approx(weightedMoic, 4.52, 0.01, "4-State Scenario-Weighted MOIC");
approx(avgScenIrr, 32.6, 0.1, "4-State Weighted Average Scenario IRR");

// 3b. Same-Gordon Credit (+60 bps) & 100% Residual-DTA Write-Off Stress Checks (Outside Weights)
const norm = computeNormalizedTriangulation();
assert.ok(norm && LU.normalizedTriangulation.unweighted === true, "Stress checks must be unweighted");
approx(norm.base.price, 35.52, 0.03, "Base Gordon 2031 value");
approx(norm.base.irr * 100, 43.6, 0.1, "Base Gordon IRR");
approx(norm.credit.price, 27.69, 0.02, "+60 bps Credit Stress 2031 value");
approx(norm.credit.irr * 100, 35.7, 0.1, "+60 bps Credit Stress IRR");
approx(norm.credit.niRmb / m.fxUsdCny, 400, 2, "+60 bps Credit Stress NI ($M)");
approx(norm.book.price, 27.64, 0.02, "100% residual-DTA write-off stress 2031 value");
approx(norm.book.irr * 100, 35.5, 0.1, "100% residual-DTA write-off stress IRR");
approx(norm.diff.creditMinusBase, -7.83, 0.02, "Credit Stress vs Gordon Base gap ($)");
approx(norm.diff.creditVsBasePct, -22.0, 0.2, "Credit Stress vs Gordon Base gap (%)");
approx(norm.diff.bookMinusCredit, -0.05, 0.01, "Incremental DTA write-off vs Credit Stress gap");
approx(norm.diff.bookMinusBase, -7.88, 0.02, "Cumulative residual-DTA write-off vs Gordon Base gap");

// Post-pull, consolidated residual DTA, IFRS 9 identity & MOIC-only summary guards
approx(base.blendMoic, 4.76, 0.01, "Active + Distressed two-state blend MOIC must match solver (4.76x)");
assert.ok(html.includes("4.76x ($47,578)"), "Static sandbox two-state blend MOIC must match the solver");
assert.ok(html.includes("$58,525") && !html.includes("$60,083") && !html.includes("$59,200") && !html.includes("$59,161") && !html.includes("$59,115"), "Static Base MOIC proceeds must match the solver ($58,525)");
assert.ok(html.includes("$45,176 per $10,000 invested") && dossier.includes("$45,176 per $10k invested"), "Scenario-weighted MOIC proceeds must be $45,176");
assert.ok(!html.includes("$46,019") && !dossier.includes("$46,019") && !html.includes("$44,290") && !dossier.includes("$44,290") && !html.includes("$45,197") && !dossier.includes("$45,197"), "Stale weighted-proceeds figures must be removed");
assert.ok(html.includes("−$7.83 (-22.0%)") && dossier.includes("−$7.83 (-22.0%)"), "Same-Gordon credit delta must be −$7.83 (-22.0%)");
assert.ok(html.includes("Incremental DTA impact: <span id=\"triDiffGap\">−$0.05</span>"), "Static incremental DTA-write-off impact must match the solver");
assert.ok(html.includes("ROTCE / CAR") && appCode.includes("% ROTCE") && dossier.includes("ROTCE / CAR"), "NI / ending TBV must be labelled ROTCE, not ROE");
assert.ok(html.includes("Plus 100% Residual DTA Write-Off") && dossier.includes("Plus 100% Residual DTA Write-Off"), "Stress row must describe a 100% residual-DTA write-off, not a standard accounting removal");
assert.ok(html.includes("−$7.88 (-22.2%)") && dossier.includes("−$7.88 (-22.2%)"), "DTA stress row's vs-Base column must show cumulative −$7.88, not the incremental −$0.05");
assert.ok(appCode.includes("x.diff.bookMinusBase") && appCode.includes("x.diff.bookVsBasePct"), "Dynamic DTA stress delta must use the cumulative vs-Base difference");
assert.ok(html.includes("consolidated residual DTA") && dossier.includes("consolidated residual DTA"), "Residual DTA must be explicitly labelled consolidated residual DTA");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["README.md", readme], ["app.js", appCode]]) {
  for (const bad of ["Hard TBV", "Zero-DTA", "Zero DTA", "Removes Full $316M Residual DTA"]) {
    assert.ok(!text.includes(bad), `${name} must not carry legacy DTA/stress label "${bad}"`);
  }
}
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  assert.ok(text.includes("implied $241M–$391M range") || text.includes("implied **$241M–$391M** range") || text.includes("implied <strong>$241M–$391M</strong> range"), `${name} must disclose the implied residual-DTA range`);
  assert.ok(text.includes("no SBO/PACF split") || text.includes("no subsidiary split") || text.includes("no SBO/PACF split disclosed"), `${name} must disclose that no SBO/PACF DTA split is available`);
  assert.ok(text.includes("stress only; not standard TBV") || text.includes("stress only") && text.includes("not standard TBV"), `${name} must label the full DTA write-off as stress only`);
}
assert.ok(!html.includes("after-tax operating loss") && !dossier.includes("after-tax operating loss"), "The Dec 29 filing does not call the operating loss after-tax");
assert.ok(dossier.includes("consolidated Group figure and is not split"), "Dossier must disclose consolidated/unsplit Q4 operating loss");
assert.ok(html.includes("guided consolidated operating loss") && dossier.includes("guided operating loss"), "The Q4 operating loss must be described as guided/expected, not reported");
assert.ok(html.includes("$1.84B") && dossier.includes("$1.84B") && html.includes("$225M") && dossier.includes("$225M") && html.includes("$2.06B") && dossier.includes("$2.06B"), "The SBO reserve bridge must show Jun 30 $2.06B ECL, the 13.5% roll-forward, $1.84B YE26E ECL and ~$225M H2 reserve release");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier], ["README.md", readme]]) {
  assert.ok(text.includes("47% of that ECL") || text.includes("47% of it against Stage 2/3") || text.includes("47% of it Stage 2/3"), `${name} must clarify that 47% is the share of ECL, not a coverage ratio`);
  assert.ok(text.includes("13.5%"), `${name} must show the Jun 30 / YE26E SBO coverage roll-forward`);
  assert.ok(!text.includes("181 bps"), `${name} must not present derived off-BS cash payouts as a disclosed number`);
}
assert.ok(!html.includes("Minority Interest (93% PACF)") && !dossier.includes("Minority Interest (93% PACF)") && html.includes("Minority Interest (incl. 30% PACF)") && dossier.includes("Minority Interest (incl. 30% PACF)"), "NCI row must not imply a fixed 93% PACF share across all periods");
assert.ok(html.includes("Peer Closes Dec 28, 2026; LU Dec 30 Unchanged") && dossier.includes("Peer Closes Dec 28, 2026; LU Dec 30 Unchanged") && readme.includes("Peer Closes Dec 28; LU Dec 30 Unchanged"), "Peer table must distinguish peer closes from the LU Dec 30 price date");
assert.ok(html.includes("disclosed ~38% gross on-BS microloan share") && dossier.includes("disclosed ~38% gross on-BS microloan share") && html.includes("simple 35% net blend would be 15.9%"), "QFIN APR footnote must reconcile the 38% gross and 35% net bases");
assert.ok(dataCode.includes("roughly 12.63%–13.0%"), "Regulatory card CAR range must match the current minimum 12.63% path");
assert.ok(html.includes("Search all 32 rules &amp; events below") && dossier.includes("32-entry rules & events database"), "32-item explorer must be labelled as rules and events, not only rules");
assert.ok(html.includes("Analyst-Derived Q3 2026 Stress") && appCode.includes("Analyst-Derived Q3 2026 Stress Net Take Rate"), "Q3 take-rate bars must be labelled analyst-derived, not reported");
assert.ok(html.includes("reported Owner net loss worse than") && dossier.includes("reported Owner net loss worse than") && html.includes("-$1.2B") && dossier.includes("-$1.2B") && !html.includes("cumulative 2027–28 SBO credit P&amp;L charges") && !dossier.includes("cumulative 2027–28 SBO credit P&L charges"), "Credit kill switch must use the filing-observable group Owner NI metric, not an unobservable SBO credit allocation");
assert.ok(html.includes("Distressed Lowball (25%, tail stress)") && html.includes("2031E C-M3 1.60%") && html.includes("2031E C-M3 0.80%"), "Scenario cards must label Distressed as tail stress and date C-M3 as 2031E");
assert.ok(html.includes("Base and Bull 2031E terminal C-M3 of 0.80% and 0.68% sit below the FY23–Q3 26 observed 0.9%–1.2% range") && dossier.includes("Base and Bull 2031E C-M3 of 0.80%/0.68% are below the FY23–Q3 26 observed 0.9%–1.2% range"), "Part 06 must flag that Base/Bull terminal C-M3 is below the observed history");
assert.ok(html.includes("Lufax’s 70% PACF stake was") && dossier.includes("Lufax's 70% PACF stake is"), "PACF equity must be attributed to Lufax's 70% stake, not 100%");
assert.ok(!html.includes("by H2 2027") && !dossier.includes("by H2 2027"), "OpEx must be described as a full-run-rate estimate, not a proved H2 2027 timing");
assert.ok(html.includes("pre-tax PPOP") && html.includes("bottom-line Owner NI breakeven is lower after non-offsettable PRC taxes") && dossier.includes("pre-tax PPOP") && dossier.includes("bottom-line Owner NI breakeven is lower after non-offsettable PRC taxes"), "Breakeven section must distinguish pre-tax PPOP from after-tax Owner NI");
assert.ok(dossier.includes("QFIN Q3 Call") && dossier.includes("Ping An CCT Renewals") && dossier.includes("Ant CF Benchmark"), "Dossier must remain self-contained on the key peer commentary");
assert.ok(!html.includes("94.81%") && !dossier.includes("94.81%"), "Stale EGM vote-percentage filler must be removed from HTML and dossier");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  assert.ok(text.includes("Dec 22 EGM (approved by independent shareholders):") && text.includes("General Services fees PACF pays Lufax"), `${name} must use the final Dec 22 EGM paragraph and identify who pays the General Services fees`);
  assert.ok(text.includes("rises from $0.62B in 2026 to $0.83B in 2027 and $1.05B in 2028"), `${name} must show the General Services cap direction from 2026`);
  assert.ok(text.includes("rises from $4.21B to $4.65B and $5.45B"), `${name} must show the guarantee cap direction from 2026`);
  assert.ok(text.includes("$1.50B") && text.includes("unchanged from 2026"), `${name} must show the shareholder-deposit cap is unchanged`);
  assert.ok(text.includes("cut 66% from $622M to $210M"), `${name} must show the wealth-management cap cut from 2026`);
  assert.ok(text.includes("cut 46% from $129M to $70M"), `${name} must show the 2027-only P&C fee cap cut from 2026`);
  assert.ok(text.includes("falls from $5.48B to $5.19B") && text.includes("cash-management limit, not funding for PACF"), `${name} must show the Ping An Bank deposit cap decline and distinguish it from PACF funding`);
  assert.ok(!text.includes("86.67M ADSs confirmed") && !text.includes("relocating HQ to Zhangjiang"), `${name} must not carry the removed ADS-confirmation/HQ parenthetical`);
  assert.ok(!text.includes("Cap details (2027 / 2028):") && !text.includes("ceilings, not new money") && !text.includes("not evidence of stronger demand") && !text.includes("They add no new cash to Lufax"), `${name} must not retain the removed takeaway/commentary or separate cap-details paragraph`);
  assert.ok((text.includes("General Services fee cap paid by PACF to Lufax") || text.includes("General Services fees PACF pays Lufax")) && !text.includes("wealth-management exposure"), `${name} must state the fee direction and treat the wealth-management cut as a cap, not actual exposure`);
}
assert.ok(!html.includes("all four 2027–2028 Pin An") && !html.includes("all four 2027–2028 Ping An"), "All four resolutions cannot be described as 2027–2028 renewals");
assert.ok(html.includes("latest detailed disclosure: Jun 30, 2026") && dossier.includes("latest detailed disclosure: Jun 30, 2026"), "Past-due FVTPL / Level 3 must state latest detailed Jun 30, 2026 disclosure date");
assert.ok(html.includes("Cost Structure &amp; Illustrative Breakeven Math") && dossier.includes("Cost Structure & Illustrative Breakeven Math"), "OpEx/breakeven headings must present the math as illustrative analyst estimates");
assert.ok(html.includes("16% PACF CAGR, 2.00% mature RoAL, 0.35x exit P/TBV") && dossier.includes("16% PACF CAGR, 2.00% mature RoAL, 0.35x exit P/TBV"), "Part 06 must highlight testable Base Case analyst assumptions");
assert.ok(html.includes("December 31, 2026") && !html.includes("By Achilles &bull; December 30, 2026"), "HTML header/footer publication date must be December 31, 2026");
assert.ok(html.includes("$84M</strong> of combined goodwill and intangibles") && dossier.includes("combined goodwill and intangibles"), "Residual $84M must be labelled combined goodwill and intangibles");
assert.ok(html.includes("preliminary, unaudited and subject to adjustment") && dossier.includes("preliminary, unaudited and subject to adjustment"), "Midpoint-derived residual balances must be labelled preliminary estimates");
assert.ok(!html.includes("dividends resume") && !dossier.includes("dividends resume") && !dataCode.includes("dividends from 2029E"), "Dividend narrative must reflect the restricted 2028 dividend");
assert.ok(html.includes("$58M–$67M/yr") && dossier.includes("$58M–$67M/yr") && !html.includes("$58M–$70M/yr") && !html.includes("$56M–$68M/yr"), "Treasury range must match current Base $58M–$67M");
assert.ok(dataCode.includes("platforms outside the published list") && !dataCode.includes("unlisted platforms"), "Doc 9 Art. 4 must refer to platforms outside the list, not unlisted companies");
assert.ok(dataCode.includes("Gem Alliance") && dataCode.includes("PRC operating subsidiary of Gem Alliance"), "Glossary must not say Lufax acquired Puhui directly");
assert.ok(appCode.includes("closeEq(haircutUsdVal, ref.tbvHaircutB / fx, 0.005)"), "Haircut slider tolerance must not swallow adjacent $0.01B steps");
assert.ok(appCode.includes("27E start ${sboStartCm3.toFixed(2)}% → 31E ${sboCm3Val.toFixed(2)}%; loss ${loss27Pct.toFixed(1)}% → ${loss31Pct.toFixed(1)}%"), "C-M3 slider readout must display the 2027 starting point, terminal C-M3 and both endpoint SBO loss rates");
assert.ok(html.includes("qualitative regional exits and cost-efficiency measures") && dossier.includes("qualitative regional exits and cost-efficiency measures"), "Part 03 must disclose that staff/severance/OpEx/breakeven figures are analyst estimates");
assert.ok(html.includes('"basic_shares_m":86.669') && !html.includes('"diluted_shares_m"'), "Summary JSON share-count key must say basic, not diluted");
assert.ok(html.includes("0.56% YE25 options/PSUs excluded") && dossier.includes("0.56% YE25 options/PSUs excluded"), "Basic-share dilution exclusion must remain disclosed");
assert.ok(html.includes("All three rows apply the same Gordon formula") && dossier.includes("All rows use the same Gordon formula"), "Stress table must disclose same-Gordon apples-to-apples methodology");
assert.ok(html.includes("These stress cases are unweighted") && dossier.includes("These cases are unweighted"), "Stress cases must be labelled outside the four-state weighted result");
assert.ok(html.includes("Terminal (2031E) SBO Delinquency Flow Rate (C-M3)") && html.includes("Holds the 2027 exit-year starting point (the peak in Base/Bull/Bear; Downside stress rises)"), "C-M3 slider must label 2027 as the starting point, with scenario-specific peak behavior");
assert.ok(html.includes('id="slPacfNpl"') && html.includes('id="valPacfNpl"') && html.includes("Terminal (2031E) PACF NPL Ratio (91+)") && !html.includes('id="slPacfRoa"'), "The old PACF ROA slider must be replaced by a PACF NPL (91+) control");
assert.ok(appCode.includes("blendTerminalPath(ref.pacfRoas") && appCode.includes("blendTerminalPath(ref.sboLosses"), "Both terminal controls must use path-shaped smoothing");
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  assert.ok(text.includes("Reported delinquencies: Rongyi SBO vs CFC"), `${name} must include the SBO/CFC historical delinquency context table`);
  assert.ok(text.includes("Rongyi SBO C-M3 covers general-unsecured and secured core-retail loans"), `${name} must scope the C-M3 history to Rongyi/SBO, not CFC`);
  assert.ok(text.includes("QFIN’s good-period 90+ rate was") && text.includes("2.09% (Q4 2024)") && text.includes("2.02% (Q1 2025)"), `${name} must include the QFIN good-period context`);
  assert.ok(text.includes("not a CFC bull input"), `${name} must state that QFIN's different-metric 90+ rate is not a CFC bull calibration`);
  assert.ok(text.includes("not gross origination volume"), `${name} must disclose that the engine projects net balances, not gross originations`);
  assert.ok(text.includes("do not resolve H1 2027"), `${name} must disclose that annual credit paths do not resolve the H1 2027 peak`);
}
const baseGordonPtbv = (base.y5Roe / 100 - 0.01) / (0.14 - 0.01);
const baseGordon = solveScenario({ ...LU.presets.base, exitPtbv: baseGordonPtbv });
approx(baseGordon.tvUsd, 35.52, 0.03, "Same-Gordon Base reference matches solver");
assert.ok(html.includes("570 bps gap") && dossier.includes("570 bps gap"), "Run-off identity must state the 570 bps gap under flat 13.5% coverage");
assert.ok(html.includes("Consolidated IFRS 9 Staging") && dossier.includes("Consolidated IFRS 9 Staging"), "Staging table must be explicitly labelled Consolidated");
assert.ok(html.includes("if all YE25 Stage 2 balances were reclassified back to Stage 1, combined ECL would fall by $613M") && dossier.includes("if all YE25 Stage 2 balances were reclassified back to Stage 1, combined ECL would fall by $613M"), "Stage 2->1 sensitivity wording must match the 20-F");
assert.ok(html.includes("holding 13.5% flat in 2028E too") && dossier.includes("holding 13.5% flat in 2028E too"), "2028E flat-13.5% sensitivity must be disclosed");
assert.ok(html.includes("Scenario-Weighted MOIC: 4.52x") && dossier.includes("Scenario-Weighted MOIC of 4.52x"), "Headline aggregate return must use Scenario-Weighted MOIC");

// 4. Exit Multiple Matrix
const expectedGrid = {
  bear: { 0.00: [0.00, -35.6], 0.07: [6.75, 1.4], 0.20: [19.27, 23.1], 0.35: [33.73, 37.1], 0.50: [48.18, 47.0] },
  base: { 0.00: [0.00, -7.9],  0.07: [7.40, 13.4], 0.20: [21.15, 31.8], 0.35: [37.02, 44.6], 0.50: [52.88, 54.0] },
  bull: { 0.00: [0.00, 11.0],  0.07: [7.95, 25.6], 0.20: [22.70, 41.1], 0.35: [39.73, 52.7], 0.50: [56.76, 61.4] }
};
for (const [k, cols] of Object.entries(expectedGrid)) {
  for (const [multStr, [expTv, expIrr]] of Object.entries(cols)) {
    const r = solveScenario({ ...LU.presets[k], exitPtbv: Number(multStr) });
    approx(r.tvUsd, expTv, 0.01, `Grid ${k} @ ${multStr}x TV`);
    approx(r.irr * 100, expIrr, 0.1, `Grid ${k} @ ${multStr}x IRR`);
  }
}

// 5. Extreme Cash-Gate Stress & 20,000 Monte-Carlo Samples
assert.ok(bear.minDivSourceCoverage >= 0.999, "Bear source-proxy coverage >= 1.00x");
assert.ok(base.minDivSourceCoverage >= 0.999, "Base source-proxy coverage >= 1.00x");
assert.ok(bull.minDivSourceCoverage >= 0.999, "Bull source-proxy coverage >= 1.00x");
for (const stressPayout of [50, 60]) {
  const stress = solveScenario({
    ...LU.presets.base,
    pacfCagr: 28,
    pacfGs: LU.presets.base.pacfGs.map(v => Math.max(0, v + (28 - LU.presets.base.pacfCagr) / 100)),
    sboLoss: 12,
    sboLosses: LU.presets.base.sboLosses.map(v => Math.min(0.160, v + (12 - LU.presets.base.sboLoss) / 100)),
    payout: stressPayout
  });
  for (const yr of stress.years) {
    assert.ok(yr.grossDivRmb <= Math.max(0, yr.distributableOwnerSources) + 1e-6, `Source cap failed yr=${yr.yr}`);
  }
  assert.equal(stress.cumDivsUsd, 0, `Extreme stress payout=${stressPayout} must gate dividends to $0`);
}

let seed = 1337;
const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
for (let i = 0; i < 20000; i++) {
  const pacfCagr = i === 0 ? 0 : rand() * 28;
  const pacfRoa = i === 0 ? 1.0 : 1.0 + rand() * 2.2;
  const sboLoss = i === 0 ? 16.0 : 3.5 + rand() * 12.5;
  const r = solveScenario({
    ...LU.presets.base,
    pacfCagr,
    pacfGs: LU.presets.base.pacfGs.map(v => Math.max(0, v + (pacfCagr - LU.presets.base.pacfCagr) / 100)),
    pacfRoa,
    pacfRoas: LU.presets.base.pacfRoas.map(v => Math.max(0.002, v + (pacfRoa - LU.presets.base.pacfRoa) / 100)),
    sboLoss,
    sboLosses: LU.presets.base.sboLosses.map(v => Math.min(0.180, Math.max(0.030, v + (sboLoss - LU.presets.base.sboLoss) / 100))),
    tbvHaircutB: i === 0 ? 20.0 : rand() * 20.0,
    payout: Math.round(rand() * 12) * 5,
    exitPtbv: i < 100 ? 0.0 : rand() * 1.2,
    downsideWeight: Math.floor(rand() * 66),
    severanceRmb: i === 0 ? 1400 : 700
  });
  assert.ok(Number.isFinite(r.tvUsd) && Number.isFinite(r.irr) && Number.isFinite(r.blendMoic), `Non-finite at ${i}`);
}

// 6. 32-Entry Regulatory Dataset & Statutory Citation Guards
assert.equal(LU.regulations.length, 32, "Regulatory dataset must have 32 entries");
const counts = { cfc2024: 0, doc9: 0, micro: 0, collect2026: 0 };
const regIds = new Set();
for (const reg of LU.regulations) {
  counts[reg.layer] = (counts[reg.layer] || 0) + 1;
  regIds.add(reg.id);
  const srcUrl = reg.sourceUrl || (LU.layerSources[reg.layer] || {}).sourceUrl;
  assert.ok(srcUrl && srcUrl.startsWith("https://"), `Missing/invalid sourceUrl on ${reg.id}`);
  assert.ok(!/RMB|¥/.test(reg.summary + reg.luDetail + reg.rule), `Regulatory card ${reg.id} must be USD-only`);
}
assert.deepEqual(counts, { cfc2024: 10, doc9: 10, micro: 6, collect2026: 6 }, "Layer counts must be 10/10/6/6");
for (const reqId of [
  "CFC Arts. 6–8", "CFC Arts. 15–16", "CFC Art. 60(4)", "CFC Art. 60(1)–(3)", "CFC Art. 18",
  "CFC Arts. 41 & 44–49", "CFC Arts. 51–55", "CFC License Scarcity", "Doc 9 — Arts. 3–4",
  "Doc 9 — Art. 5", "Doc 9 — Art. 6", "Micro Art. 20", "Micro Arts. 10 & 21", "Guar Asset Ratio"
]) {
  assert.ok(regIds.has(reqId), `Missing verified ID: ${reqId}`);
}

// 7. Strict USD-Only, Zero-Clutter & Word-Count Ceiling Guards
assert.ok(gitattributes.includes("eol=lf"), ".gitattributes must enforce LF");
assert.ok(html.includes('integrity="sha384-JUh163oCRItcbPme8pYnROHQMC6fNKTBWtRG3I3I0erJkzNgL7uxKlNwcrcFKeqF"'), "Chart.js SRI required");
assert.ok(html.includes("0cff25d78a764c1798922cf1e3013d28"), "Dedicated Lufax Cloudflare token required");
assert.ok(!html.includes("e15e107ba81c4c93921c1ec0ed02f362"), "Yuanbao token must not be reused");
assert.ok(html.includes("styles.css?v=8.5") && html.includes("data.js?v=9.3") && html.includes("app.js?v=9.1"), "Changed scripts must be cache-busted to data.js?v=9.3 and app.js?v=9.1");
assert.ok(css.includes("margin-block: 1.5rem;") && css.includes(".wide-wrap.three-col"), "styles.css must preserve horizontal auto-centering on multi-column .wide-wrap grids");
assert.ok(html.includes('id="slHaircut"') && html.includes('max="3.00"'), "Haircut slider must be in USD Billions ($0-$3B)");
for (const sel of [
  'id="regList"', 'class="pill-btn', 'class="tab-bar"', 'class="scenario-grid"',
  'class="sandbox-box"', 'class="sandbox-output"', 'id="pingan"', 'id="qfin"',
  'id="finv"', 'id="lx"', 'id="ant"', 'id="peerPtbvChart"',
  'id="slSboCm3"', 'id="valSboCm3"', 'id="slPacfNpl"', 'id="valPacfNpl"', 'id="outNi27"'
]) {
  assert.ok(html.includes(sel), `index.html must include styles.css/app.js selector: ${sel}`);
}

// 7a. Peer Tangible P/B Comparison & C-M3 Delinquency Sensitivity Guards
assert.ok(LU.peerValuation && Array.isArray(LU.peerValuation.rows) && LU.peerValuation.rows.length === 6, "peerValuation must have 6 rows");
assert.equal(LU.peerValuation.priceDate, "2026-12-28", "peerValuation priceDate must be 2026-12-28");
assert.equal(LU.peerValuation.fxUsdCny, 6.67, "peerValuation fxUsdCny must be 6.67");
const expectedPeerPtbv = { LU: 0.069, LX: 0.092, JFIN: 0.096, XYF: 0.176, QFIN: 0.219, FINV: 0.274 };
const computedPeerPtbv = {};
for (const r of LU.peerValuation.rows) {
  const mcapM = r.priceUsd * r.adsM;
  const tbvM = (r.eqRmbM - r.gwIntRmbM) / LU.peerValuation.fxUsdCny;
  const ptbv = mcapM / tbvM;
  computedPeerPtbv[r.ticker] = ptbv;
  assert.ok(r.ticker in expectedPeerPtbv, `Unexpected peer ticker: ${r.ticker}`);
  approx(ptbv, expectedPeerPtbv[r.ticker], 0.002, `Peer ${r.ticker} P/TBV`);
}
for (const t of ["LX", "JFIN", "XYF", "QFIN", "FINV"]) {
  assert.ok(computedPeerPtbv.LU < computedPeerPtbv[t], `LU P/TBV must be strictly below ${t}`);
}

for (const k of ["bull", "base", "bear", "downside"]) {
  const p = LU.presets[k];
  assert.equal(typeof p.sboCm3Start, "number", `${k} must define numeric sboCm3Start`);
  assert.equal(typeof p.sboCm3, "number", `${k} must define numeric sboCm3`);
  assert.equal(typeof p.pacfNplPct, "number", `${k} must define numeric pacfNplPct`);
  assert.equal(typeof p.pacfNpl, "string", `${k} must define pacfNpl`);
}
assert.equal(LU.presets.base.pacfNplPct, 1.30, "Base terminal CFC NPL must be 1.30%");
assert.equal(LU.presets.bull.pacfNplPct, 1.10, "Bull terminal CFC NPL must be 1.10%");
assert.equal("pacfNplStartPct" in LU.meta, false, "PACF NPL must not carry a fabricated universal 2027 starting point");
assert.equal(LU.terminalSmoothingWeights.join(","), "0,0.15625,0.5,0.84375,1", "Terminal smoothing weights must hold 2027 and reach terminal in 2031");
assert.equal(typeof sandbox.pacfRoaFromNpl, "function", "pacfRoaFromNpl must be defined");
assert.equal(typeof sandbox.blendTerminalPath, "function", "blendTerminalPath must be defined");
assert.ok(html.includes("1.30% terminal NPL (27E RoAL 1.30% &rarr; 31E 2.00%)"), "Base PACF control must show the modeled RoAL endpoints, not a fabricated NPL path");
assert.ok(appCode.includes("27E RoAL ${roal27Pct.toFixed(2)}% → 31E ${roal31Pct.toFixed(2)}%"), "PACF readout must use the actual active pacfRoas endpoints");
for (const anchor of LU.pacfDqRoaCurve) {
  approx(sandbox.pacfRoaFromNpl(anchor.nplPct), anchor.roaPct, 1e-9, `PACF NPL->RoAL anchor ${anchor.nplPct}`);
}
approx(sandbox.pacfRoaFromNpl(1.80), 1.00, 1e-9, "PACF NPL mapping at 1.80%");
assert.ok(sandbox.pacfRoaFromNpl(1.10) > sandbox.pacfRoaFromNpl(1.30) && sandbox.pacfRoaFromNpl(1.30) > sandbox.pacfRoaFromNpl(1.50) && sandbox.pacfRoaFromNpl(1.50) > sandbox.pacfRoaFromNpl(1.80), "PACF RoAL must fall as terminal NPL rises");
const smoothTest = sandbox.blendTerminalPath([0.10, 0.10, 0.10, 0.10, 0.10], 0.05, LU.terminalSmoothingWeights);
approx(smoothTest[0], 0.10, 1e-12, "Smooth terminal path must hold 2027 unchanged");
approx(smoothTest[4], 0.05, 1e-12, "Smooth terminal path must reach the new terminal in 2031");
assert.ok(smoothTest[4] < smoothTest[3] && smoothTest[3] < smoothTest[2] && smoothTest[2] < smoothTest[1] && smoothTest[1] < smoothTest[0], "Terminal changes must phase in monotonically over 2028-31");
const defaultShapeRestored = sandbox.blendTerminalPath(LU.presets.base.sboLosses, LU.presets.base.sboLosses[4], LU.terminalSmoothingWeights);
for (let i = 0; i < defaultShapeRestored.length; i++) {
  approx(defaultShapeRestored[i], LU.presets.base.sboLosses[i], 1e-12, `Default SBO path shape must be preserved at year ${i}`);
}
const worseSboPath = sandbox.blendTerminalPath(
  LU.presets.base.sboLosses,
  (LU.presets.base.sboLoss + (1.20 - LU.presets.base.sboCm3) * LU.meta.cm3ToSboLossMult) / 100,
  LU.terminalSmoothingWeights
);
approx(worseSboPath[0], LU.presets.base.sboLosses[0], 1e-12, "A worse terminal SBO path must hold 2027 unchanged");
approx(worseSboPath[4], 0.0975, 1e-12, "A 1.20% Base terminal C-M3 must map to a 9.75% terminal SBO loss");
assert.ok(worseSboPath[0] > worseSboPath[1] && worseSboPath[1] > worseSboPath[2] && worseSboPath[2] > worseSboPath[3] && worseSboPath[3] > worseSboPath[4], "A worse SBO terminal must not produce a temporary improvement before deteriorating");
const worseCfcPath = sandbox.blendTerminalPath(LU.presets.base.pacfRoas, sandbox.pacfRoaFromNpl(1.50) / 100, LU.terminalSmoothingWeights);
approx(worseCfcPath[0], LU.presets.base.pacfRoas[0], 1e-12, "A worse terminal CFC path must hold 2027 unchanged");
approx(worseCfcPath[4], 0.016, 1e-12, "A 1.50% terminal CFC NPL must map to a 1.60% mature PACF RoAL");
assert.ok(worseCfcPath[0] < worseCfcPath[1] && worseCfcPath[1] < worseCfcPath[2] && worseCfcPath[2] <= worseCfcPath[3] && worseCfcPath[3] <= worseCfcPath[4], "A worse CFC terminal must not produce a temporary improvement before deteriorating");
assert.ok(
  LU.presets.bull.sboCm3 < LU.presets.base.sboCm3 &&
  LU.presets.base.sboCm3 < LU.presets.bear.sboCm3 &&
  LU.presets.bear.sboCm3 < LU.presets.downside.sboCm3,
  "Mature sboCm3 must be strictly monotonic Bull < Base < Bear < Downside"
);
const cm3Mult = m.cm3ToSboLossMult;
assert.equal(cm3Mult, 8.125, "cm3ToSboLossMult must be 8.125");
const runAtCm3 = (targetCm3) => {
  const b = LU.presets.base;
  const delta = (targetCm3 - b.sboCm3) * cm3Mult;
  return solveScenario({
    ...b,
    sboLoss: Math.min(18.0, Math.max(3.0, b.sboLoss + delta)),
    sboLosses: b.sboLosses.map(v => Math.min(0.180, Math.max(0.030, v + delta / 100)))
  });
};
const cm3High = runAtCm3(1.20);
const cm3Low = runAtCm3(0.60);
assert.ok(cm3High.years[0].niOwners < base.years[0].niOwners, "Higher C-M3 (1.20%) must lower 2027E Owner NI");
assert.ok(cm3High.y5NiRmb < base.y5NiRmb && cm3High.tvUsd < base.tvUsd, "Higher C-M3 (1.20%) must lower 2031E NI & TV");
assert.ok(cm3Low.years[0].niOwners > base.years[0].niOwners, "Lower C-M3 (0.60%) must raise 2027E Owner NI");
assert.ok(cm3Low.y5NiRmb > base.y5NiRmb && cm3Low.tvUsd > base.tvUsd, "Lower C-M3 (0.60%) must raise 2031E NI & TV");

// 7b. Plain-English Glossary Integrity Guards
assert.ok(Array.isArray(LU.glossary) && LU.glossary.length >= 55, `Glossary must have >=55 entries, got ${LU.glossary && LU.glossary.length}`);
const glossIds = new Set();
const forbiddenGlossaryRe = /\b(2027E|2028E|2029E|2030E|2031E|Base Case|Bear Case|Bull Case|our model|assumes|projected|rockets|RMB)\b|¥/i;
for (const g of LU.glossary) {
  assert.ok(g.id && !glossIds.has(g.id), `Duplicate or empty glossary id: ${g.id}`);
  glossIds.add(g.id);
  assert.ok(g.term && g.category && g.title && g.plain, `Missing required glossary fields on ${g.id}`);
  assert.equal(g.context, undefined, `Glossary entry ${g.id} must NOT contain a context field`);
  assert.ok(Array.isArray(g.patterns) && g.patterns.length > 0, `Glossary entry ${g.id} must define non-empty patterns`);
  assert.ok(!forbiddenGlossaryRe.test(`${g.term} ${g.title} ${g.plain}`), `Glossary entry ${g.id} must be pure plain-English (no forecasts/assumptions/RMB)`);
}
assert.ok(css.includes(".glossary-term") && css.includes(".glossary-popover"), "styles.css must define glossary classes");
assert.ok(appCode.includes("initGlossaryTooltips") && appCode.includes("annotateGlossary"), "app.js must define glossary functions");
assert.ok(appCode.includes('"#outNi27"') && appCode.includes('"#valSboCm3"') && appCode.includes('"#valPacfNpl"'), "GLOSSARY_SKIP_SELECTOR must exclude #outNi27, #valSboCm3 and #valPacfNpl");
assert.ok(!appCode.includes("In Lufax:"), "app.js must NOT render 'In Lufax:' commentary in glossary pop-ups");

const visibleHtml = html
  .replace(/<!--[\s\S]*?-->/g, " ")
  .replace(/<script[\s\S]*?<\/script>/g, " ")
  .replace(/<style[\s\S]*?<\/style>/g, " ")
  .replace(/<[^>]+>/g, " ");
const htmlWords = visibleHtml.trim().split(/\s+/).filter(Boolean).length;
const dossierWords = dossier.trim().split(/\s+/).filter(Boolean).length;
const readmeWords = readme.trim().split(/\s+/).filter(Boolean).length;
assert.ok(htmlWords < 7000, `index.html visible words must stay lean (<7,000), got ${htmlWords}`);
assert.ok(dossierWords < 5500, `dossier.md words must stay within the revised 5,500-word ceiling, got ${dossierWords}`);
assert.ok(readmeWords < 500, `README.md words must stay lean (<500), got ${readmeWords}`);

const regText = LU.regulations.map(r => `${r.rule} ${r.summary} ${r.luDetail}`).join(" ");
const forbiddenMeta = [
  "Round 7", "Round 6", "Round 5", "QA log", "qa_and_external_review_log",
  "External static", "Fact-Checking Static", "Zero-Hallucination", "stylized",
  "HKEX Rule 2.10", "PwC withdrew", "Nuclear TBV Floor", "confirms legacy SBO cash burn",
  "not guaranteed 2027 cash burn", "Charging 13.5%", "No Windfall Release Assumed",
  "unsplit between SBO and PACF", "Market commentary rather than",
  "Outside Probability Weights", "Outside Weights", "now lets you",
  "Author Assessment", "(Pure USD)", "not a guaranteed liquidation",
  "not an enforceable liquidation", "not inside Doc 9 itself", "4-Column",
  "adding ~$613M", "vs. 11.8% in H1 2026", "Weighted Cash-Flow IRR", "690 bps gap",
  "PACF Mature Return on Loans", "Shifts every year's SBO P&L loss rate",
  "Hard TBV", "Zero-DTA", "Zero DTA", "Removes Full $316M Residual DTA",
  "2-State Weighted MOIC", "Distressed Lowball Probability", "CFC 90+ NPL",
  "H2 2027 Breakeven", "funded strictly from recurring cash flow",
  "recurring cash flow limits", "only major peer", "93% PACF",
  "half Ant CF", "all adjustable", "outExpIrr", "Modeled Cost Structure"
];
for (const [name, text] of [["index.html", visibleHtml], ["dossier.md", dossier], ["README.md", readme], ["regulations", regText], ["app.js", appCode]]) {
  for (const bad of forbiddenMeta) {
    assert.ok(!text.includes(bad), `${name} must NOT contain clutter/meta-chatter token: "${bad}"`);
  }
}
for (const [name, text] of [["index.html", visibleHtml], ["dossier.md", dossier], ["README.md", readme], ["regulations", regText]]) {
  for (const bad of ["¥", "RMB "]) {
    assert.ok(!text.includes(bad), `${name} must NOT contain non-USD token: "${bad}"`);
  }
}

// 8. Required USD-Only & IFRS 9 Identity Anchors + Summary JSON Sync
for (const [name, text] of [["index.html", html], ["dossier.md", dossier]]) {
  for (const needle of [
    "6.67 CNY/USD", "$7.22", "$105.12", "$106.09", "$69.88", "$854M",
    "$37.02", "$19.27", "$56.76", "$10.64", "+44.6%", "4.52x",
    "$35.52", "$27.69", "$27.64", "$1,838", "$643", "16.9%", "11.2%", "$105", "$44M", "$5.19B",
    "4–5 month payback", "$565M/qtr",
    "0.092x", "0.096x", "0.176x", "0.219x", "0.274x", "JFIN", "1.20%"
  ]) {
    assert.ok(text.includes(needle), `${name} must contain verified USD anchor: ${needle}`);
  }
}

const jsonMatch = html.match(/<!-- valuation-summary-json (\{.*?\}) -->/);
assert.ok(jsonMatch, "valuation-summary-json comment required");
const sj = JSON.parse(jsonMatch[1]);
assert.equal(sj.fx_usd_cny, 6.67);
assert.equal(sj.valuation_date, "2026-12-31");
assert.equal(sj.market_price_date, "2026-12-30");
assert.equal(sj.base_price_usd, 37.02);
assert.equal(sj.bear_price_usd, 19.27);
assert.equal(sj.bull_price_usd, 56.76);
assert.equal(sj.downside_price_usd, 10.64);
assert.equal(sj.scenario_weighted_moic, 4.52);
assert.equal(sj.weighted_avg_scenario_irr_pct, 32.6);
assert.equal("avg_scenario_irr_pct" in sj, false, "valuation-summary-json must use the weighted-average label");
assert.equal("prob_downside_pct" in sj, false, "valuation-summary-json must use weight_* keys, not probability keys");
assert.equal("wtd_cf_irr_pct" in sj, false, "valuation-summary-json must omit wtd_cf_irr_pct");
assert.equal("ann_expected_moic_pct" in sj, false, "valuation-summary-json must omit ann_expected_moic_pct");
assert.equal(sj.normalized_base_gordon_price_usd, 35.52);
assert.equal(sj.normalized_credit_price_usd, 27.69);
assert.equal(sj.normalized_dta_writeoff_price_usd, 27.64);
assert.equal("normalized_tangible_book_price_usd" in sj, false, "normalized JSON key must identify the residual-DTA write-off stress, not a standalone tangible-book lens");

console.log("ALL LUFAX USD-ONLY & IFRS 9 IDENTITY QA CHECKS PASSED:");
console.log(`  FX: 6.67 CNY/USD | Price: $7.22 (Dec 30) | YE26E TBV: $105.12 ($9.11B) | Word counts: HTML=${htmlWords}, Dossier=${dossierWords}, README=${readmeWords}`);
console.log(`  Distressed (25%): $${downside.tvUsd.toFixed(2)} (+${(downside.irr * 100).toFixed(1)}%, ${downside.moic.toFixed(2)}x)`);
console.log(`  Bear (25%): $${bear.tvUsd.toFixed(2)} (+${(bear.irr * 100).toFixed(1)}%, ${bear.moic.toFixed(2)}x, +$${bear.cumDivsUsd.toFixed(2)} divs)`);
console.log(`  Base (35%): $${base.tvUsd.toFixed(2)} (+${(base.irr * 100).toFixed(1)}%, ${base.moic.toFixed(2)}x, +$${base.cumDivsUsd.toFixed(2)} divs, 2027E -$439M, 2031E +$492M)`);
console.log(`  Bull (15%): $${bull.tvUsd.toFixed(2)} (+${(bull.irr * 100).toFixed(1)}%, ${bull.moic.toFixed(2)}x, +$${bull.cumDivsUsd.toFixed(2)} divs)`);
console.log(`  Scenario-Weighted (25/25/35/15): ${weightedMoic.toFixed(2)}x MOIC ($${Math.round(weightedMoic * 10000).toLocaleString()} / $10k) | Weighted Avg Scenario IRR: +${avgScenIrr.toFixed(1)}%`);
console.log(`  Same-Gordon Sensitivity (outside weights): Base $${norm.base.price.toFixed(2)} | +60 bps $${norm.credit.price.toFixed(2)} | 100% DTA write-off $${norm.book.price.toFixed(2)}`);
