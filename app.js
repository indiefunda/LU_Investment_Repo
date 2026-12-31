/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Interactive Research App
   - Reading Progress Bar & Sticky Nav Highlight
   - 32-Entry China CFC, Loan Facilitation, Guarantee & Collection Regulatory Explorer
   - Competitor Q3 2026 & Licensed CFC Tabs (Full WAI-ARIA Tab Pattern)
   - 8 Chart.js Visualizations (Dual-Engine Crossover, Quarterly P&L, TBV Ladder, IFRS 9, Peer P/TBV, Q3 Funding Divergence, 4-Col Take Rate, Payoffs)
   - Live 2031 Dual-Engine & TBV Stress-Test Valuation Sandbox (7 Sliders incl. terminal SBO C-M3 & CFC 90+ NPL + Exact Preset Vectors + Recurring Cash Dividend Gate)
   - Separate Unweighted Normalized Check (Normalized Credit-Cycle / Full-DTA Sensitivity / Difference tabs; excluded from state weights)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initProgressAndNav();
  initRegExplorer();
  initTabs();
  initCharts();
  initValuationSandbox();
  initTriangulationUI();
  initGlossaryTooltips();
});

/* 1. Reading Progress Bar & Active Section Highlight */
function initProgressAndNav() {
  const bar = document.getElementById("readingProgress");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = Array.from(navLinks)
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && docHeight > 0) {
      bar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
    }

    let current = sections[0]?.id || "";
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 130) current = sec.id;
    }
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 2. 32-Entry China Regulatory Explorer */
function initRegExplorer() {
  const listEl = document.getElementById("regList");
  const countEl = document.getElementById("regCount");
  const searchEl = document.getElementById("regSearch");
  if (!listEl || !window.LU_DATA) return;

  let activeLayer = "all";
  let activeImpact = "all";
  let query = "";

  const layerBtns = document.querySelectorAll("[data-layer]");
  const impactBtns = document.querySelectorAll("[data-impact]");

  layerBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      layerBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeLayer = btn.dataset.layer;
      render();
    });
  });

  impactBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      impactBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeImpact = btn.dataset.impact;
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", e => {
      query = e.target.value.trim().toLowerCase();
      render();
    });
  }

  function badgeClass(impact) {
    if (impact === "high") return "badge-high";
    if (impact === "neg") return "badge-neg";
    if (impact === "pos") return "badge-pos";
    if (impact === "neu") return "badge-neu";
    return "badge-mix";
  }

  function render() {
    const srcMap = window.LU_DATA.layerSources || {};
    const items = window.LU_DATA.regulations.filter(r => {
      if (activeLayer !== "all" && r.layer !== activeLayer) return false;
      if (activeImpact !== "all" && r.impact !== activeImpact) return false;
      if (query) {
        const hay = `${r.id} ${r.layerName} ${r.rule} ${r.summary} ${r.luDetail} ${r.players.join(" ")}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Showing ${items.length} of ${window.LU_DATA.regulations.length} rules & events`;
    }

    if (items.length === 0) {
      listEl.innerHTML = `<div class="reg-item"><p class="reg-impact">No regulatory entries match your current filter. Clear the search box or switch back to "All Layers".</p></div>`;
      return;
    }

    listEl.innerHTML = items.map(r => {
      const layerMeta = srcMap[r.layer] || {};
      const srcType = r.sourceType || layerMeta.sourceType || "";
      const srcUrl = r.sourceUrl || layerMeta.sourceUrl || "";
      const srcLabel = r.sourceLabel || layerMeta.sourceLabel || "Source";
      const srcHtml = srcUrl
        ? `<a href="${srcUrl}" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8; text-decoration:underline; margin-left:0.45rem; font-size:0.74rem;">${srcLabel} &#8599;</a>`
        : "";
      return `
      <article class="reg-item">
        <div class="reg-item-top">
          <div style="min-width:0;">
            <span class="reg-id">${r.id}</span>
            <span class="badge badge-neu" style="margin-left:0.35rem;">${srcType || r.layerName}</span>
            <span style="font-size:0.74rem; color:#475569; margin-left:0.4rem;">${r.status}</span>
            ${srcHtml}
          </div>
          <span class="badge ${badgeClass(r.impact)}">${r.impactLabel}</span>
        </div>
        <h5 class="reg-rule">${r.rule}</h5>
        <p class="reg-impact"><strong>Rule:</strong> ${r.summary}</p>
        <p class="reg-impact" style="margin-top:0.35rem;"><strong>Impact on Lufax / PACF:</strong> ${r.luDetail}</p>
        <div class="reg-players">
          ${r.players.map(p => `<span class="player-chip">${p}</span>`).join("")}
        </div>
      </article>
    `;
    }).join("");

    if (typeof annotateGlossary === "function") {
      annotateGlossary(listEl);
    }
  }

  render();
}

/* 3. Competitor Tabs (Full WAI-ARIA Tab Pattern) */
function initTabs() {
  const btns = Array.from(document.querySelectorAll(".tab-btn"));
  const panels = Array.from(document.querySelectorAll(".tab-panel"));
  if (!btns.length) return;

  function activate(btn) {
    const target = btn.dataset.tab;
    btns.forEach(b => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", isSelected ? "true" : "false");
      b.setAttribute("tabindex", isSelected ? "0" : "-1");
    });
    panels.forEach(p => {
      const isTarget = p.id === target;
      p.classList.toggle("active", isTarget);
      p.hidden = !isTarget;
    });
  }

  btns.forEach((btn, idx) => {
    const target = btn.dataset.tab;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-controls", target);
    const active = btn.classList.contains("active");
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.setAttribute("tabindex", active ? "0" : "-1");

    btn.addEventListener("click", () => activate(btn));
    btn.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = btns[(idx + 1) % btns.length];
        activate(next);
        next.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = btns[(idx - 1 + btns.length) % btns.length];
        activate(prev);
        prev.focus();
      }
    });
  });

  panels.forEach(p => {
    p.setAttribute("role", "tabpanel");
    p.hidden = !p.classList.contains("active");
  });
}

/* 4. Dual-Engine 2031 Valuation Solver (Pure, Deterministic — 6.67 FX & IFRS 9 Runoff) */
function computeIrr(cfs) {
  if (cfs.slice(1).every(c => c <= 0)) return -1.0;
  let lo = -0.9999;
  let hi = 5.0;
  for (let i = 0; i < 140; i++) {
    const mid = (lo + hi) / 2;
    let npv = 0;
    for (let t = 0; t < cfs.length; t++) {
      npv += cfs[t] / Math.pow(1 + mid, t);
    }
    if (npv > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/* Analyst-visible PACF terminal-NPL -> mature-RoAL curve.
   Anchors are the four existing scenario endpoints; slopes extrapolate at the ends. */
function pacfRoaFromNpl(nplPct) {
  const curve = window.LU_DATA.pacfDqRoaCurve;
  if (!Array.isArray(curve) || curve.length < 2) return null;
  let i = 0;
  while (i < curve.length - 2 && nplPct > curve[i + 1].nplPct) i++;
  const a = curve[i], b = curve[i + 1];
  const roa = a.roaPct + ((nplPct - a.nplPct) * (b.roaPct - a.roaPct)) / (b.nplPct - a.nplPct);
  return Math.max(0.20, roa);
}

/* Hold the 2027 exit-year peak and move a terminal change along the scenario's
   existing recovery path. A flat base path falls back to the supplied smooth
   weights so a change still phases in rather than arriving in one year. */
function blendTerminalPath(baseValues, targetTerminal, weights) {
  if (!Array.isArray(baseValues) || baseValues.length === 0) return baseValues;
  const first = baseValues[0];
  const currentTerminal = baseValues[baseValues.length - 1];
  const span = currentTerminal - first;
  const fallback = Array.isArray(weights) && weights.length === baseValues.length
    ? weights
    : baseValues.map((_, i) => i / Math.max(1, baseValues.length - 1));
  return baseValues.map((v, i) => {
    const progress = Math.abs(span) > 1e-12 ? (v - first) / span : fallback[i];
    return first + (targetTerminal - first) * progress;
  });
}

function solveScenario(params) {
  const m = window.LU_DATA.meta;
  const pacfCagr = params.pacfCagr / 100;
  const pacfRoa = params.pacfRoa / 100;
  const sboLossEnd = params.sboLoss / 100;
  const haircutRmb = params.tbvHaircutB * 1000;
  const payout = params.payout / 100;
  const exitPtbv = params.exitPtbv;
  // Probability that the active survival path is replaced by the modeled Distressed Lowball state.
  const downsideProb = (params.downsideProb || 0) / 100;

  let tbv = m.ye26TbvOwnersRmb - haircutRmb;
  let pacfBal = m.ye26PacfLoansRmb;
  let sboBal = m.ye26SboLoansRmb;
  let pacfEq100 = m.ye26PacfEquityRmb;

  const pacfGs = (params.pacfGs && params.pacfGs.length === 5)
    ? params.pacfGs
    : [pacfCagr, pacfCagr, pacfCagr, pacfCagr, pacfCagr];
  const sboGs = (params.sboGs && params.sboGs.length === 5)
    ? params.sboGs
    : [-0.35, -0.30, -0.20, -0.10, 0.00];
  const sboTakes = (params.sboTakes && params.sboTakes.length === 5)
    ? params.sboTakes
    : [0.138, 0.135, 0.130, 0.125, 0.125];
  const sboOpexs = (params.sboOpexs && params.sboOpexs.length === 5)
    ? params.sboOpexs
    : [0.065, 0.045, 0.038, 0.035, 0.035];
  const sboLosses = (params.sboLosses && params.sboLosses.length === 5)
    ? params.sboLosses
    : [
        Math.min(0.160, sboLossEnd + 0.047),
        Math.min(0.150, sboLossEnd + 0.023),
        Math.min(0.140, sboLossEnd + 0.010),
        sboLossEnd + 0.003,
        sboLossEnd
      ];
  // PACF 100% Standalone Post-Tax ROA path (reflecting Q3/Q4 2026 stress & Day-1 Stage 1 ECL growth drag in 2027E-2028E)
  const pacfRoas = (params.pacfRoas && params.pacfRoas.length === 5)
    ? params.pacfRoas
    : [
        Math.max(0.0100, pacfRoa - 0.0070),
        Math.max(0.0115, pacfRoa - 0.0025),
        pacfRoa,
        pacfRoa,
        pacfRoa
      ];
  // Base corporate/PAOB drag ex-PAOH CPN WHT (m.paohCpnWhtRmb is charged explicitly in 2027E)
  const corpDrags = (params.corpDrags && params.corpDrags.length === 5)
    ? params.corpDrags
    : [-240.0, -210.0, -130.0, -80.0, -40.0];
  // Analyst-estimated 2027E cash restructuring/severance cost related to the Dec 29 Business Adjustment (not a company-disclosed amount; 0% tax shield)
  const severanceRmb = (params.severanceRmb !== undefined && params.severanceRmb !== null)
    ? params.severanceRmb
    : 700.0;

  const reqEqRatio = (m.pacfTargetCar - m.pacfT2Lift) / 100; // 11.2% equity/loans -> 13.0% CAR (250 bps above 10.5% statutory floor)
  const years = [];
  const netDivsUsd = [];

  for (let t = 0; t < 5; t++) {
    const yr = 2027 + t;
    const pacfNext = pacfBal * (1 + pacfGs[t]);
    const sboNext = sboBal * (1 + sboGs[t]);
    const avgPacf = 0.5 * (pacfBal + pacfNext);
    const avgSbo = 0.5 * (sboBal + sboNext);

    // Engine A: PACF (exact 70% Lufax share of PACF standalone profit + conservative 20 bps wholly-owned cost-plus servicing/tech net margin)
    const pacfStandaloneNi100 = avgPacf * pacfRoas[t];
    const pacfOwnerDirect = m.pacfLuShare * pacfStandaloneNi100;
    const pacfServicingNi = avgPacf * m.pacfServicingBp;
    const pacfNi = pacfOwnerDirect + pacfServicingNi;

    // CAR-constrained PACF dividend upstreaming (30% of any PACF dividend cleanly leaks to Ping An NCI)
    const preDivEq100 = pacfEq100 + pacfStandaloneNi100;
    const surplusEq100 = Math.max(0, preDivEq100 - reqEqRatio * pacfNext);
    const pacfDiv100 = (t >= 1) ? Math.min(surplusEq100, Math.max(0, pacfStandaloneNi100) * payout) : 0;
    pacfEq100 = preDivEq100 - pacfDiv100;
    const pacfDivOwner = m.pacfLuShare * pacfDiv100;

    // Engine B: SBO / Rongyi (100% Lufax owned; explicit 2027E severance/exit cash cost; 0% tax shield on losses -> conservative)
    const sboPt = avgSbo * (sboTakes[t] - sboOpexs[t] - sboLosses[t]) - (t === 0 ? severanceRmb : 0);
    const sboNi = sboPt > 0 ? sboPt * 0.75 : sboPt;

    // Engine C: Net treasury yield on unencumbered excess capital (1.8% post-tax)
    const unencTreasury = Math.max(0, tbv - 0.14 * avgPacf * 0.70 - 0.22 * avgSbo) * 0.65;
    const treasuryNi = unencTreasury * 0.018;

    // Corporate / PAOB drag + explicit 2027E PAOH CPN cash redemption WHT (¥340.6M)
    const corpDrag = corpDrags[t] - (t === 0 ? m.paohCpnWhtRmb : 0);

    const niOwners = pacfNi + sboNi + treasuryNi + corpDrag;

    // Group dividends resume in 2028E+ (t >= 1) only if profitable AND funded by recurring distributable owner cash flow
    // (PACF CAR-constrained upstream dividend * 70% + wholly-owned servicing + SBO NI + unencumbered treasury + corp drag).
    // Ordinary statutory withholding convention: TBV decreases by declared gross dividend;
    // 10% PRC WHT is withheld from the gross distribution before shareholders receive net USD cash minus $0.05 ADR fee.
    const distributableOwnerCf = pacfDivOwner + pacfServicingNi + sboNi + treasuryNi + corpDrag;
    const targetGrossDivRmb = (t >= 1) ? Math.max(0, niOwners) * payout : 0;
    const grossDivRmb = Math.min(targetGrossDivRmb, Math.max(0, distributableOwnerCf));
    const divCashCoverage = grossDivRmb > 0 ? distributableOwnerCf / grossDivRmb : null;
    const divGated = targetGrossDivRmb > grossDivRmb + 1e-6;
    const whtRmb = grossDivRmb * m.corpDivWht;
    const netDivRmb = grossDivRmb - whtRmb;

    tbv = tbv + niOwners - grossDivRmb;

    const netDivPreFeeUsd = (netDivRmb / m.fxUsdCny) / m.adsM;
    const netDivUsd = netDivPreFeeUsd > 0 ? Math.max(0, netDivPreFeeUsd - m.adrFee) : 0;
    netDivsUsd.push(netDivUsd);

    const pacfImpliedCar = (pacfEq100 / Math.max(1, pacfNext)) * 100 + m.pacfT2Lift;

    years.push({
      yr,
      pacfBal: pacfNext,
      sboBal: sboNext,
      totBal: pacfNext + sboNext,
      pacfSharePct: (pacfNext / Math.max(1, pacfNext + sboNext)) * 100,
      pacfStandaloneNi100,
      pacfDiv100,
      pacfDivOwner,
      pacfNi,
      sboNi,
      treasuryNi,
      corpDrag,
      niOwners,
      distributableOwnerCf,
      grossDivRmb,
      divCashCoverage,
      divGated,
      netDivUsd,
      tbvRmb: tbv,
      tbvPerAdsUsd: (tbv / m.fxUsdCny) / m.adsM,
      roe: (niOwners / Math.max(1, tbv)) * 100,
      pacfEq100,
      pacfImpliedCar
    });

    pacfBal = pacfNext;
    sboBal = sboNext;
  }

  const y5 = years[4];
  const y5TbvUsd = y5.tbvPerAdsUsd;
  const y5EpsUsd = (y5.niOwners / m.fxUsdCny) / m.adsM;
  const tvUsd = Math.max(0, y5TbvUsd * exitPtbv);
  const impliedPe = y5EpsUsd > 0 ? tvUsd / y5EpsUsd : NaN;

  const cfs = [-m.priceUsd, netDivsUsd[0], netDivsUsd[1], netDivsUsd[2], netDivsUsd[3], netDivsUsd[4] + tvUsd];
  const irr = computeIrr(cfs);
  const totProc = cfs.slice(1).reduce((a, b) => a + b, 0);
  const moic = totProc / m.priceUsd;

  // Live 2-State Downside Blend (active path + the solver-derived Distressed Lowball preset).
  let expIrr = irr;
  let expMoic = moic;
  const downsidePreset = window.LU_DATA.presets && window.LU_DATA.presets.downside;
  if (downsideProb > 0 && downsidePreset) {
    const pDown = solveScenario({ ...downsidePreset, downsideProb: 0 });
    const expCfs = [-m.priceUsd];
    for (let t = 1; t <= 5; t++) {
      expCfs.push(downsideProb * pDown.cfs[t] + (1 - downsideProb) * cfs[t]);
    }
    expIrr = computeIrr(expCfs);
    expMoic = downsideProb * pDown.moic + (1 - downsideProb) * moic;
  }
  const covs = years.map(y => y.divCashCoverage).filter(v => v !== null);
  const minDivCashCoverage = covs.length ? Math.min(...covs) : null;

  return {
    years,
    y5TbvRmb: y5.tbvRmb,
    y5TbvUsd,
    y5NiRmb: y5.niOwners,
    y5EpsUsd,
    y5Roe: y5.roe,
    y5PacfCar: y5.pacfImpliedCar,
    tvUsd,
    impliedPe,
    cumDivsUsd: netDivsUsd.reduce((a, b) => a + b, 0),
    moic,
    irr,
    cfs,
    expIrr,
    expMoic,
    minDivCashCoverage
  };
}

/* 4b. UNWEIGHTED triangulation — Normalized Credit-Cycle and Full Remaining DTA lenses.
      This block never enters stateWeights, expected MOIC or expected-CF IRR. */
function computeNormalizedTriangulation() {
  const tri = window.LU_DATA.normalizedTriangulation;
  if (!tri || !window.LU_DATA.presets.base) return null;

  const m = window.LU_DATA.meta;
  const b = window.LU_DATA.presets.base;
  const ue = window.LU_DATA.unitEconomics4Col.columns;
  const ueSbo = ue.find(c => c.id === "lu_sbo");
  const uePacf = ue.find(c => c.id === "lu_pacf");
  if (!ueSbo || !uePacf) return null;

  const add = tri.creditAddonBps / 100;          // percentage points
  const afterTaxHit = add * (1 - 0.25);           // 25% tax on a profitable lender
  const creditParams = {
    ...b,
    pacfRoa: b.pacfRoa - afterTaxHit,
    pacfRoas: b.pacfRoas.map(v => v - afterTaxHit / 100),
    sboLoss: b.sboLoss + add,
    sboLosses: b.sboLosses.map(v => v + add / 100),
    downsideProb: 0
  };
  // Full remaining DTA write-down on top of Q4's ¥5.5B DTA write-down:
  // strips 100% of remaining ¥2.105B DTA + 100% of ¥3.498B past-due FVTPL -> Hard TBV ($94.94/ADS).
  const fullDtaHaircutB = (m.ye26RemDtaRmb + m.q3PastDueFvtplRmb) / 1000;
  const bookParams = { ...creditParams, tbvHaircutB: fullDtaHaircutB };

  const coe = tri.coePct / 100;
  const g = tri.terminalGrowthPct / 100;
  function valueAtGordon(p) {
    const raw = solveScenario({ ...p, exitPtbv: 0 });
    const roe = raw.y5Roe / 100;
    const fairPtbv = (roe - g) / (coe - g);
    const end = solveScenario({ ...p, exitPtbv: fairPtbv });
    return {
      price: end.tvUsd,
      irr: end.irr,
      moic: end.moic,
      cumDivs: end.cumDivsUsd,
      niRmb: end.y5NiRmb,
      epsUsd: end.y5EpsUsd,
      roePct: end.y5Roe,
      tbvPerAds: end.y5TbvUsd,
      tbvRmb: end.y5TbvRmb,
      fairPtbv,
      fairPe: fairPtbv / roe,
      years: end.years
    };
  }

  const baseGordon = valueAtGordon({ ...b, downsideProb: 0 });
  const credit = valueAtGordon(creditParams);
  const book = valueAtGordon(bookParams);
  const fxAds = m.fxUsdCny * m.adsM;
  const facts = {
    reportedBookPerAds: m.q3EquityOwnersRmb / fxAds,
    ye26ReportedBookPerAds: m.ye26EquityOwnersRmb / fxAds,
    q3StandardTbvPerAds: m.q3TbvOwnersRmb / fxAds,
    standardTbvPerAds: m.ye26TbvOwnersRmb / fxAds,
    goodwillIntangiblesPerAds: (m.q3EquityOwnersRmb - m.q3TbvOwnersRmb) / fxAds,
    q3DtaPerAds: m.q3DtaRmb / fxAds,
    ye26RemDtaPerAds: m.ye26RemDtaRmb / fxAds,
    pastDuePerAds: m.q3PastDueFvtplRmb / fxAds,
    q4TbvHitPerAds: m.estQ4TbvHitRmb / fxAds,
    baseStartTbvPerAds: (m.ye26TbvOwnersRmb - b.tbvHaircutB * 1000) / fxAds,
    hardTbvPerAds: (m.ye26TbvOwnersRmb - m.ye26RemDtaRmb - m.q3PastDueFvtplRmb) / fxAds,
    baseHaircutB: b.tbvHaircutB,
    fullDtaHaircutB
  };
  const taxRate = 0.25;
  const dq = {
    sboBaseCredit: Math.abs(ueSbo.creditLoss),
    pacfBaseCredit: Math.abs(uePacf.creditLoss),
    sboCredit: Math.abs(ueSbo.creditLoss) + add,
    pacfCredit: Math.abs(uePacf.creditLoss) + add,
    sboGrossTake: ueSbo.grossTake,
    pacfGrossTake: uePacf.grossTake,
    sboOpex: Math.abs(ueSbo.opex),
    pacfOpex: Math.abs(uePacf.opex),
    sboPbt: ueSbo.ppop - (Math.abs(ueSbo.creditLoss) + add),
    pacfPbt: uePacf.ppop - (Math.abs(uePacf.creditLoss) + add)
  };
  dq.sboTax = -dq.sboPbt * taxRate;
  dq.pacfTax = -dq.pacfPbt * taxRate;
  dq.sboNetTake = dq.sboPbt + dq.sboTax;
  dq.pacfStandaloneNetTake = dq.pacfPbt + dq.pacfTax;
  dq.pacfOwnerAllIn = 0.70 * dq.pacfStandaloneNetTake + (m.pacfServicingBp * 100);

  return {
    tri, facts, dq,
    base: baseGordon,
    credit, book,
    diff: {
      creditMinusBase: credit.price - baseGordon.price,
      creditVsBasePct: (credit.price / baseGordon.price - 1) * 100,
      bookMinusCredit: book.price - credit.price,
      bookVsCreditPct: (book.price / credit.price - 1) * 100,
      bookMinusBase: book.price - baseGordon.price,
      bookVsBasePct: (book.price / baseGordon.price - 1) * 100,
      creditNiDelta: credit.niRmb - baseGordon.niRmb,
      bookNiDelta: book.niRmb - credit.niRmb
    }
  };
}

function initTriangulationUI() {
  const x = computeNormalizedTriangulation();
  const root = document.getElementById("triangulation");
  if (!x || !root) return;
  const fx = window.LU_DATA.meta.fxUsdCny;
  const txt = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const usd = n => `$${n.toFixed(2)}`;
  const pct = n => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;
  const mult = n => `${n.toFixed(2)}x`;
  const usdM = n => `$${Math.round(n / fx).toLocaleString("en-US")}M`;
  const signedUsd = n => `${n >= 0 ? "+" : "−"}${usd(Math.abs(n))}`;

  txt("triBasePrice", usd(x.base.price));
  txt("triBaseIrr", pct(x.base.irr * 100));
  txt("triBaseNi", usdM(x.base.niRmb));
  txt("triBaseRoe", `${x.base.roePct.toFixed(1)}%`);
  txt("triBaseTbv", usd(x.base.tbvPerAds));
  txt("triBaseDivs", usd(x.base.cumDivs));

  txt("triCreditPrice", usd(x.credit.price));
  txt("triCreditIrr", pct(x.credit.irr * 100));
  txt("triCreditMoic", mult(x.credit.moic));
  txt("triCreditNi", usdM(x.credit.niRmb));
  txt("triCreditRoe", `${x.credit.roePct.toFixed(1)}%`);
  txt("triCreditTbv", usd(x.credit.tbvPerAds));
  txt("triCreditPb", mult(x.credit.fairPtbv));
  txt("triCreditPe", `${x.credit.fairPe.toFixed(1)}x`);
  txt("triCreditDivs", usd(x.credit.cumDivs));
  txt("triCreditDelta", `${signedUsd(x.diff.creditMinusBase)} (${pct(x.diff.creditVsBasePct)})`);

  txt("triBookPrice", usd(x.book.price));
  txt("triBookIrr", pct(x.book.irr * 100));
  txt("triBookMoic", mult(x.book.moic));
  txt("triBookNi", usdM(x.book.niRmb));
  txt("triBookRoe", `${x.book.roePct.toFixed(1)}%`);
  txt("triBookTbv", usd(x.book.tbvPerAds));
  txt("triBookPb", mult(x.book.fairPtbv));
  txt("triBookPe", `${x.book.fairPe.toFixed(1)}x`);
  txt("triBookDivs", usd(x.book.cumDivs));
  txt("triBookDelta", `${signedUsd(x.diff.bookMinusCredit)} (${pct(x.diff.bookVsCreditPct)})`);
  txt("triDiffGap", signedUsd(x.diff.bookMinusCredit));
}

/* 5. Chart.js Visualizations (8 USD Charts + Graceful Offline Fallback) */
function initCharts() {
  if (!window.LU_DATA) return;
  if (typeof Chart === "undefined") {
    document.querySelectorAll(".chart-canvas-wrap").forEach(wrap => {
      wrap.innerHTML = `<p style="font-size:0.84rem; color:#475569; padding:1rem; text-align:center;">Interactive chart unavailable (Chart.js CDN could not load). All exact data remain visible in the tables.</p>`;
    });
    return;
  }

  const fx = window.LU_DATA.meta.fxUsdCny;
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = "#475569";

  // Chart A: Dual-Engine Loan Book Crossover ($B USD)
  const mixCtx = document.getElementById("loanMixChart");
  if (mixCtx) {
    const baseProj = solveScenario(window.LU_DATA.presets.base);
    const labels = ["FY23", "FY24", "FY25", "Q3 26", "27E", "28E", "29E", "30E", "31E"];
    const pacfData = [37.1 / fx, 50.1 / fx, 59.6 / fx, 70.5 / fx, ...baseProj.years.map(y => y.pacfBal / 1000 / fx)].map(v => +v.toFixed(2));
    const sboData  = [278.3 / fx, 166.8 / fx, 124.3 / fx, 96.6 / fx, ...baseProj.years.map(y => y.sboBal / 1000 / fx)].map(v => +v.toFixed(2));
    const shareData = labels.map((_, i) => +((pacfData[i] / (pacfData[i] + sboData[i])) * 100).toFixed(1));

    new Chart(mixCtx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Consumer Finance — PACF ($B)",
            data: pacfData,
            backgroundColor: "#047857",
            borderRadius: 4,
            stack: "book",
            order: 2
          },
          {
            label: "Small Business — SBO ($B)",
            data: sboData,
            backgroundColor: "#94A3B8",
            borderRadius: 4,
            stack: "book",
            order: 2
          },
          {
            label: "PACF Share (Right Axis)",
            data: shareData,
            type: "line",
            yAxisID: "y1",
            borderColor: "#1D4ED8",
            backgroundColor: "transparent",
            borderWidth: 2.5,
            pointRadius: 3.5,
            tension: 0.25,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.yAxisID === "y1"
                ? `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%`
                : `${ctx.dataset.label}: $${ctx.parsed.y.toFixed(1)}B`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: { stacked: true, grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${v}B` } },
          y1: { position: "right", min: 0, max: 100, grid: { display: false }, ticks: { callback: v => `${v}%` } }
        }
      }
    });
  }

  // Chart B: Quarterly P&L & Credit Impairment Squeeze (Q1 25 - Q3 26, $M USD)
  const qCtx = document.getElementById("quarterlyChart");
  if (qCtx) {
    const qs = window.LU_DATA.quarterlySeries;
    new Chart(qCtx, {
      type: "bar",
      data: {
        labels: qs.map(x => x.q),
        datasets: [
          {
            label: "Total Income ($M)",
            data: qs.map(x => +(x.inc / fx).toFixed(1)),
            backgroundColor: "#2563EB",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Credit Impairments ($M)",
            data: qs.map(x => +(x.imp / fx).toFixed(1)),
            backgroundColor: "#DC2626",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Core OpEx ($M)",
            data: qs.map(x => +(x.opex / fx).toFixed(1)),
            backgroundColor: "#CBD5E1",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Owner Net Income ($M)",
            data: qs.map(x => +(x.niOwn / fx).toFixed(1)),
            type: "line",
            borderColor: "#0F172A",
            borderWidth: 2.5,
            pointRadius: 4,
            tension: 0.2,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y < 0 ? "-" : ""}$${Math.abs(ctx.parsed.y).toLocaleString(undefined, { maximumFractionDigits: 0 })}M`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `${v < 0 ? "-" : ""}$${Math.abs(v).toLocaleString()}M` }
          }
        }
      }
    });
  }

  // Chart C: Tangible Book Value Stress Ladder ($ / ADS)
  const tbvCtx = document.getElementById("tbvWaterfallChart");
  if (tbvCtx) {
    const rows = window.LU_DATA.tbvLadder;
    new Chart(tbvCtx, {
      type: "bar",
      data: {
        labels: rows.map(r => r.label.split("\n")),
        datasets: [{
          label: "Value per ADS (USD)",
          data: rows.map(r => r.usdAds),
          backgroundColor: rows.map(r => r.color),
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const r = rows[ctx.dataIndex];
                return `$${r.usdAds.toFixed(2)}/ADS ($${r.usdB.toFixed(2)}B | ${(r.usdAds / window.LU_DATA.meta.priceUsd).toFixed(1)}x stock price)`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${v}` } }
        }
      }
    });
  }

  // Chart D: IFRS 9 Coverage Ratio Progression (%)
  const ifrsCtx = document.getElementById("ifrsChart");
  if (ifrsCtx) {
    const d = window.LU_DATA.ifrsCoverage;
    new Chart(ifrsCtx, {
      type: "line",
      data: {
        labels: d.labels.map(s => s.split("\n")),
        datasets: [
          {
            label: "On-BS Loans ECL Coverage (%)",
            data: d.onBsBlended,
            borderColor: "#1D4ED8",
            backgroundColor: "rgba(29,78,216,0.08)",
            borderWidth: 2.5,
            pointRadius: 4,
            fill: true,
            tension: 0.2
          },
          {
            label: "Off-BS Guarantee Coverage (%)",
            data: d.offBsGuar,
            borderColor: "#047857",
            borderWidth: 2.5,
            pointRadius: 4,
            tension: 0.2
          },
          {
            label: "Stage 2 Coverage (Right Axis, %)",
            data: d.stage2OnBs,
            yAxisID: "y1",
            borderColor: "#D97706",
            borderDash: [5, 4],
            borderWidth: 2.2,
            pointRadius: 4,
            tension: 0.2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)}%` } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { min: 0, max: 14, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v}%` } },
          y1: { position: "right", min: 30, max: 100, grid: { display: false }, ticks: { callback: v => `${v}%` } }
        }
      }
    });
  }

  // Chart E: 2031 Scenario Proceeds on $10,000 Invested
  const pCtx = document.getElementById("payoffChart");
  if (pCtx) {
    const m = window.LU_DATA.meta;
    const pBear = solveScenario(window.LU_DATA.presets.bear);
    const pBase = solveScenario(window.LU_DATA.presets.base);
    const pBull = solveScenario(window.LU_DATA.presets.bull);
    const pDown = solveScenario(window.LU_DATA.presets.downside);
    const w = window.LU_DATA.stateWeights;
    const expMoic4 = w.downside * pDown.moic + w.bear * pBear.moic + w.base * pBase.moic + w.bull * pBull.moic;

    const vals = [
      Math.round(pDown.moic * 10000),
      Math.round(pBear.moic * 10000),
      Math.round(expMoic4 * 10000),
      Math.round(pBase.moic * 10000),
      Math.round(pBull.moic * 10000)
    ];

    new Chart(pCtx, {
      type: "bar",
      data: {
        labels: [
          ["Distressed", `(${Math.round(w.downside * 100)}%)`],
          ["Bear", `(${Math.round(w.bear * 100)}%)`],
          ["Scenario-", "Weighted"],
          ["Base", `(${Math.round(w.base * 100)}%)`],
          ["Bull", `(${Math.round(w.bull * 100)}%)`]
        ],
        datasets: [{
          label: `2031 Proceeds on $10,000 at $${m.priceUsd.toFixed(2)}`,
          data: vals,
          backgroundColor: ["#B91C1C", "#475569", "#4338CA", "#1D4ED8", "#047857"],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => `$${Math.round(ctx.parsed.y).toLocaleString()} (${(ctx.parsed.y / 10000).toFixed(2)}x MOIC)`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: { grid: { color: "#E2E8F0" }, ticks: { callback: v => `$${(v / 1000).toFixed(0)}k` } }
        }
      }
    });
  }

  // Chart F: Q3 2026 Cost of Funds Divergence (%)
  const fCtx = document.getElementById("fundingDivergenceChart");
  if (fCtx && window.LU_DATA.fundingDivergence) {
    const fd = window.LU_DATA.fundingDivergence;
    const rows = fd.entries;
    new Chart(fCtx, {
      type: "bar",
      data: {
        labels: rows.map(r => r.label.split("\n")),
        datasets: [
          {
            label: "Q2 2026 Cost of Funds (%)",
            data: rows.map(r => r.q2Pct),
            backgroundColor: "#CBD5E1",
            borderRadius: 5,
            order: 2
          },
          {
            label: "Q3 2026 Cost of Funds (%)",
            data: rows.map(r => r.q3Pct),
            backgroundColor: rows.map(r => r.color),
            borderRadius: 5,
            order: 2
          },
          {
            label: "China 1-Yr LPR (3.00%)",
            data: rows.map(() => fd.chinaLpr1Y),
            type: "line",
            borderColor: "#0F172A",
            borderDash: [6, 4],
            borderWidth: 2,
            pointRadius: 0,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => {
                if (ctx.datasetIndex === 2) return `China 1-Yr LPR: 3.00%`;
                const r = rows[ctx.dataIndex];
                const bps = r.qoqBps > 0 ? `+${r.qoqBps} bps QoQ` : (r.qoqBps < 0 ? `${r.qoqBps} bps QoQ` : "Stable");
                return ctx.datasetIndex === 1
                  ? `Q3 2026: ${ctx.parsed.y.toFixed(2)}% (${bps})`
                  : `Q2 2026: ${ctx.parsed.y.toFixed(2)}%`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: { min: 0, max: 5.0, grid: { color: "#E2E8F0" }, ticks: { callback: v => `${v.toFixed(1)}%` } }
        }
      }
    });
  }

  // Chart G: Mature 2031E Net Take Rate vs Q3 2026 Stress (%)
  const trCtx = document.getElementById("takeRateChart");
  if (trCtx && window.LU_DATA.unitEconomics4Col) {
    const ue = window.LU_DATA.unitEconomics4Col;
    const cols = ue.columns;
    new Chart(trCtx, {
      type: "bar",
      data: {
        labels: cols.map(c => c.label.split("\n")),
        datasets: [
          {
            label: "Q3 2026 Trough Net Take Rate (%)",
            data: cols.map(c => c.q3StressNetTake),
            backgroundColor: cols.map(c => c.q3StressNetTake < 0 ? "rgba(185,28,28,0.68)" : "rgba(148,163,184,0.85)"),
            borderRadius: 5,
            order: 2
          },
          {
            label: "Mature 2031E Net Take Rate (%)",
            data: cols.map(c => c.coreNetTake),
            backgroundColor: ["#1D4ED8", "#047857", "#D97706", "#B91C1C"],
            borderRadius: 5,
            order: 2
          },
          {
            label: "Former QFIN 3.0% Target",
            data: cols.map(() => ue.abandonedQfinTarget),
            type: "line",
            borderColor: "#475569",
            borderDash: [5, 4],
            borderWidth: 1.8,
            pointRadius: 0,
            order: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 12, padding: 12, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: ctx => {
                const v = ctx.parsed.y;
                return `${ctx.dataset.label}: ${v >= 0 ? "+" : ""}${v.toFixed(2)}%`;
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10.5 } } },
          y: {
            min: -6,
            max: 3.5,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `${v > 0 ? "+" : ""}${v}%` }
          }
        }
      }
    });
  }

  // Chart H: Peer Tangible Book Multiples (P/TBV, Dec 28, 2026 @ 6.67 FX)
  const ptbvCtx = document.getElementById("peerPtbvChart");
  if (ptbvCtx && window.LU_DATA.peerValuation) {
    const pvRows = window.LU_DATA.peerValuation.rows;
    const computed = pvRows.map(r => {
      const mcapUsdM = r.priceUsd * r.adsM;
      const tbvUsdM = (r.eqRmbM - r.gwIntRmbM) / fx;
      return {
        ticker: r.ticker === "LU" ? "LU (YE26E)" : r.ticker,
        mcapUsdM,
        tbvUsdM,
        ptbv: mcapUsdM / tbvUsdM,
        color: r.color
      };
    });
    const luPtbv = computed[0].ptbv;

    new Chart(ptbvCtx, {
      type: "bar",
      data: {
        labels: computed.map(r => r.ticker),
        datasets: [{
          label: "P / Tangible Book Value (x)",
          data: computed.map(r => +r.ptbv.toFixed(3)),
          backgroundColor: computed.map(r => r.color),
          borderRadius: 5,
          barThickness: 22
        }]
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const c = computed[ctx.dataIndex];
                const rel = c.ptbv / luPtbv;
                return `${c.ptbv.toFixed(3)}x TBV (${rel.toFixed(1)}x vs LU) | Mkt Cap $${Math.round(c.mcapUsdM).toLocaleString()}M / TBV $${Math.round(c.tbvUsdM).toLocaleString()}M`;
              }
            }
          }
        },
        scales: {
          x: {
            min: 0,
            max: 0.32,
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `${v.toFixed(2)}x` }
          },
          y: { grid: { display: false }, ticks: { font: { size: 11, weight: "600" } } }
        }
      }
    });
  }
}

/* 6. Live Interactive 2031 USD Valuation Sandbox */
function initValuationSandbox() {
  const sl = {
    sboCm3: document.getElementById("slSboCm3"),
    pacfCagr: document.getElementById("slPacfCagr"),
    pacfNpl: document.getElementById("slPacfNpl"),
    tbvHaircutUsdB: document.getElementById("slHaircut"),
    payout: document.getElementById("slPayout"),
    exitPtbv: document.getElementById("slMult"),
    downsideProb: document.getElementById("slDownside")
  };
  if (!sl.pacfCagr || !sl.sboCm3 || !sl.pacfNpl || !window.LU_DATA) return;

  const fx = window.LU_DATA.meta.fxUsdCny;
  const cm3Mult = window.LU_DATA.meta.cm3ToSboLossMult || 8.125;
  let currentPresetKey = "base";
  const scenCards = document.querySelectorAll(".scen-card[data-preset]");
  const resetBtn = document.getElementById("resetSandbox");
  const noteEl = document.getElementById("sandboxPresetNote");

  function closeEq(a, b, tol = 1e-6) {
    return Math.abs(a - b) <= tol;
  }

  function applyPreset(key) {
    const p = window.LU_DATA.presets[key];
    if (!p) return;
    currentPresetKey = key;
    sl.sboCm3.value = p.sboCm3.toFixed(2);
    sl.pacfCagr.value = p.pacfCagr;
    sl.pacfNpl.value = p.pacfNplPct.toFixed(2);
    sl.tbvHaircutUsdB.value = (p.tbvHaircutB / fx).toFixed(2);
    sl.payout.value = p.payout;
    sl.exitPtbv.value = p.exitPtbv;
    sl.downsideProb.value = p.downsideProb;
    if (noteEl) noteEl.textContent = p.note;
    scenCards.forEach(c => c.classList.toggle("selected", c.dataset.preset === key));
    recalc();
  }

  function recalc() {
    const sboCm3Val = parseFloat(sl.sboCm3.value);
    const pacfCagrVal = parseFloat(sl.pacfCagr.value);
    const pacfNplVal = parseFloat(sl.pacfNpl.value);
    const haircutUsdVal = parseFloat(sl.tbvHaircutUsdB.value);
    const payoutVal = parseFloat(sl.payout.value);
    const multVal = parseFloat(sl.exitPtbv.value);
    const downVal = parseFloat(sl.downsideProb.value);

    const ref = window.LU_DATA.presets[currentPresetKey];
    const smoothingWeights = window.LU_DATA.terminalSmoothingWeights ||
      [0, 0.15625, 0.5, 0.84375, 1];
    const usePacfGs = ref && closeEq(pacfCagrVal, ref.pacfCagr);
    const usePacfRoas = ref && closeEq(pacfNplVal, ref.pacfNplPct);
    const useSboLosses = ref && closeEq(sboCm3Val, ref.sboCm3);
    const deltaLossPct = ref ? (sboCm3Val - ref.sboCm3) * cm3Mult : 0;
    const sboLossVal = useSboLosses
      ? ref.sboLoss
      : Math.min(18.0, Math.max(3.0, (ref ? ref.sboLoss : 6.5) + deltaLossPct));
    const mappedPacfRoaPct = pacfRoaFromNpl(pacfNplVal);
    const pacfRoaVal = Number.isFinite(mappedPacfRoaPct)
      ? mappedPacfRoaPct
      : (ref ? ref.pacfRoas[4] * 100 : 2.0);
    // The preset is shown at 2 decimals, so allow only the resulting rounding gap.
    // A wider tolerance makes adjacent $0.01B slider steps silently snap back to the preset.
    const useExactHaircut = ref && closeEq(haircutUsdVal, ref.tbvHaircutB / fx, 0.005);
    const exactPresetMatch = ref && usePacfGs && usePacfRoas && useSboLosses &&
      useExactHaircut && closeEq(payoutVal, ref.payout) &&
      closeEq(multVal, ref.exitPtbv) && closeEq(downVal, ref.downsideProb);

    scenCards.forEach(c => c.classList.toggle("selected", exactPresetMatch && c.dataset.preset === currentPresetKey));
    if (noteEl && ref) {
      noteEl.textContent = exactPresetMatch
        ? ref.note
        : "Custom scenario — adjust any slider to test sensitivity.";
    }

    const shiftedPacfGs = ref && ref.pacfGs
      ? ref.pacfGs.map(v => Math.max(0, v + (pacfCagrVal - ref.pacfCagr) / 100))
      : null;
    const shiftedPacfRoas = ref && ref.pacfRoas
      ? blendTerminalPath(ref.pacfRoas, pacfRoaVal / 100, smoothingWeights)
        .map(v => Math.max(0.0020, v))
      : null;
    const shiftedSboLosses = ref && ref.sboLosses
      ? blendTerminalPath(ref.sboLosses, (ref.sboLoss + deltaLossPct) / 100, smoothingWeights)
        .map(v => Math.min(0.180, Math.max(0.030, v)))
      : null;

    const params = {
      pacfCagr: pacfCagrVal,
      pacfRoa: pacfRoaVal,
      sboLoss: sboLossVal,
      tbvHaircutB: useExactHaircut ? ref.tbvHaircutB : haircutUsdVal * fx,
      payout: payoutVal,
      exitPtbv: multVal,
      downsideProb: downVal,
      pacfGs: usePacfGs ? ref.pacfGs : shiftedPacfGs,
      pacfRoas: usePacfRoas ? ref.pacfRoas : shiftedPacfRoas,
      sboLosses: useSboLosses ? ref.sboLosses : shiftedSboLosses,
      sboGs: ref ? ref.sboGs : null,
      sboTakes: ref ? ref.sboTakes : null,
      sboOpexs: ref ? ref.sboOpexs : null,
      corpDrags: ref ? ref.corpDrags : null,
      severanceRmb: ref ? ref.severanceRmb : 700.0
    };

    const activeSboLosses = useSboLosses ? ref.sboLosses : shiftedSboLosses;
    const loss27Pct = activeSboLosses ? activeSboLosses[0] * 100 : Math.min(18.0, sboLossVal + 4.7);
    const loss31Pct = activeSboLosses ? activeSboLosses[4] * 100 : sboLossVal;
    const sboPeakCm3 = ref ? ref.sboCm3Start : sboCm3Val;
    document.getElementById("valSboCm3").textContent =
      `${sboCm3Val.toFixed(2)}% (27E peak ${sboPeakCm3.toFixed(2)}% → 31E ${sboCm3Val.toFixed(2)}%; loss ${loss27Pct.toFixed(1)}% → ${loss31Pct.toFixed(1)}%)`;
    document.getElementById("valPacfCagr").textContent = `${params.pacfCagr.toFixed(1)}%`;
    const pacfNplStart = window.LU_DATA.meta.pacfNplStartPct || 1.30;
    const refPacfSpan = ref && Array.isArray(ref.pacfRoas) ? ref.pacfRoas[4] - ref.pacfRoas[0] : 0;
    const pacfNplProgress = ref && Array.isArray(ref.pacfRoas) && Math.abs(refPacfSpan) > 1e-12
      ? ref.pacfRoas.map(v => (v - ref.pacfRoas[0]) / refPacfSpan)
      : smoothingWeights;
    const pacfNplPath = pacfNplProgress.map(g => pacfNplStart + (pacfNplVal - pacfNplStart) * g);
    document.getElementById("valPacfNpl").textContent =
      `${pacfNplVal.toFixed(2)}% (27E ${pacfNplPath[0].toFixed(2)}% → 31E ${pacfNplPath[4].toFixed(2)}%; implied RoAL ${pacfRoaVal.toFixed(2)}%)`;
    document.getElementById("valHaircut").textContent = `$${haircutUsdVal.toFixed(2)}B`;
    document.getElementById("valPayout").textContent = `${params.payout.toFixed(0)}%`;
    document.getElementById("valMult").textContent = `${params.exitPtbv.toFixed(2)}x`;
    document.getElementById("valDownside").textContent = `${params.downsideProb.toFixed(0)}%`;

    const res = solveScenario(params);
    document.getElementById("outPrice").textContent = `$${res.tvUsd.toFixed(2)}`;
    const irrEl = document.getElementById("outIrr");
    irrEl.textContent = `${res.irr >= 0 ? "+" : ""}${(res.irr * 100).toFixed(1)}% / yr`;
    irrEl.style.color = res.irr >= 0 ? "#047857" : "#B91C1C";

    document.getElementById("outDivs").textContent = `+$${res.cumDivsUsd.toFixed(2)} / ADS`;
    document.getElementById("outMoic").textContent = `${res.moic.toFixed(2)}x ($${Math.round(res.moic * 10000).toLocaleString()})`;
    document.getElementById("outTbv").textContent = `$${res.y5TbvUsd.toFixed(2)} / ADS ($${(res.y5TbvRmb / fx / 1000).toFixed(2)}B)`;
    const ni27UsdM = Math.round(res.years[0].niOwners / fx);
    const ni27El = document.getElementById("outNi27");
    if (ni27El) {
      ni27El.textContent = `${ni27UsdM < 0 ? "-" : "+"}$${Math.abs(ni27UsdM).toLocaleString()}M`;
      ni27El.style.color = ni27UsdM >= 0 ? "#047857" : "#B91C1C";
    }
    const niUsdM = Math.round(res.y5NiRmb / fx);
    const niEl = document.getElementById("outNi");
    niEl.textContent = `${niUsdM < 0 ? "-" : "+"}$${Math.abs(niUsdM).toLocaleString()}M (${res.y5Roe.toFixed(1)}% ROTCE)`;
    niEl.style.color = niUsdM >= 0 ? "#047857" : "#B91C1C";
    document.getElementById("outPe").textContent = Number.isFinite(res.impliedPe) ? `${res.impliedPe.toFixed(1)}x P/E` : "N/M (Loss)";
    document.getElementById("outCar").textContent = `${res.y5PacfCar.toFixed(1)}% (min 10.5%)`;

    const expEl = document.getElementById("outExpIrr");
    expEl.textContent = `${res.expMoic.toFixed(2)}x ($${Math.round(res.expMoic * 10000).toLocaleString()})`;
    expEl.style.color = res.expMoic >= 1 ? "#047857" : "#B91C1C";
  }

  Object.values(sl).forEach(el => {
    el.addEventListener("input", () => recalc());
  });

  scenCards.forEach(card => {
    card.addEventListener("click", () => applyPreset(card.dataset.preset));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => applyPreset("base"));
  }

  applyPreset("base");
}

/* 7. Plain-English Glossary Annotator & Hover/Focus/Tap Pop-Up Controller */
let _glossaryIndex = null;

function getGlossaryIndex() {
  if (_glossaryIndex) return _glossaryIndex;
  const entries = (window.LU_DATA && Array.isArray(window.LU_DATA.glossary))
    ? window.LU_DATA.glossary
    : [];
  const byId = new Map();
  const patternToId = new Map();
  const allPatterns = [];

  for (const entry of entries) {
    byId.set(entry.id, entry);
    const pats = Array.isArray(entry.patterns) ? entry.patterns : [entry.term];
    for (const p of pats) {
      if (!p || patternToId.has(p)) continue;
      patternToId.set(p, entry.id);
      allPatterns.push(p);
    }
  }

  // Sort longest-first so compound terms (P/TBV, 90+ DPD, IFRS 9, Rule 2.10) win over shorter tokens
  allPatterns.sort((a, b) => b.length - a.length);

  const escaped = allPatterns.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = escaped.length
    ? new RegExp(`(?<![A-Za-z0-9_])(${escaped.join("|")})(?![A-Za-z0-9_])`, "g")
    : null;

  _glossaryIndex = { byId, patternToId, regex };
  return _glossaryIndex;
}

const GLOSSARY_SKIP_SELECTOR = [
  "script", "style", "canvas", "input", "textarea", "select", "option",
  "a", "button", "summary", "h1", "h2",
  ".brand", ".nav-links", ".person-avatar", ".scen-card",
  ".chart-canvas-wrap", ".glossary-term", ".glossary-popover",
  "#sandboxPresetNote", "#outPrice", "#outIrr", "#outDivs",
  "#outMoic", "#outTbv", "#outNi27", "#outNi", "#outPe", "#outCar", "#outExpIrr", "#valSboCm3", "#valPacfNpl", "#triDiffGap"
].join(",");

function annotateGlossary(rootEl) {
  if (!rootEl || typeof document === "undefined" || !document.createTreeWalker) return 0;
  const { patternToId, regex } = getGlossaryIndex();
  if (!regex) return 0;

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest(GLOSSARY_SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  let current;
  while ((current = walker.nextNode())) {
    nodes.push(current);
  }

  let wrappedCount = 0;
  for (const textNode of nodes) {
    const text = textNode.nodeValue;
    regex.lastIndex = 0;
    if (!regex.test(text)) continue;

    regex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const matched = match[1];
      const id = patternToId.get(matched);
      if (!id) continue;

      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }

      const span = document.createElement("span");
      span.className = "glossary-term";
      span.tabIndex = 0;
      span.setAttribute("role", "button");
      span.setAttribute("aria-haspopup", "true");
      span.setAttribute("aria-expanded", "false");
      span.setAttribute("data-glossary-id", id);
      span.textContent = matched;
      frag.appendChild(span);

      wrappedCount++;
      lastIdx = match.index + matched.length;
    }

    if (lastIdx === 0) continue;
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
    textNode.parentNode.replaceChild(frag, textNode);
  }

  return wrappedCount;
}

function initGlossaryTooltips() {
  if (!window.LU_DATA || !Array.isArray(window.LU_DATA.glossary) || !window.LU_DATA.glossary.length) return;
  const { byId } = getGlossaryIndex();

  let pop = document.getElementById("glossaryPopover");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "glossaryPopover";
    pop.className = "glossary-popover placement-top";
    pop.setAttribute("role", "tooltip");
    pop.setAttribute("aria-hidden", "true");

    const header = document.createElement("div");
    header.className = "gp-header";

    const badges = document.createElement("div");
    badges.className = "gp-badges";
    const catEl = document.createElement("span");
    catEl.className = "gp-cat";
    const termEl = document.createElement("span");
    termEl.className = "gp-term";
    badges.append(catEl, termEl);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "gp-close";
    closeBtn.setAttribute("aria-label", "Close explanation");
    closeBtn.textContent = "\u00D7";

    header.append(badges, closeBtn);

    const titleEl = document.createElement("div");
    titleEl.className = "gp-title";
    const plainEl = document.createElement("p");
    plainEl.className = "gp-plain";

    const arrowEl = document.createElement("div");
    arrowEl.className = "gp-arrow";

    pop.append(header, titleEl, plainEl, arrowEl);
    document.body.appendChild(pop);
  }

  const catEl = pop.querySelector(".gp-cat");
  const termEl = pop.querySelector(".gp-term");
  const titleEl = pop.querySelector(".gp-title");
  const plainEl = pop.querySelector(".gp-plain");
  const closeBtn = pop.querySelector(".gp-close");

  let activeTarget = null;
  let pinned = false;
  let openScrollY = 0;
  let closeTimer = null;

  function clearCloseTimer() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function scheduleClose() {
    if (pinned) return;
    clearCloseTimer();
    closeTimer = setTimeout(() => closePopover(), 160);
  }

  function positionPopover(target) {
    if (!target || !target.isConnected) return;
    const rect = target.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pad = 12;
    const gap = 10;

    // Measure popover size at current viewport width
    const popRect = pop.getBoundingClientRect();
    const popW = popRect.width || Math.min(340, vw - pad * 2);
    const popH = popRect.height || 160;

    const anchorCenterX = rect.left + rect.width / 2;
    let left = anchorCenterX - popW / 2;
    left = Math.max(pad, Math.min(vw - popW - pad, left));

    const spaceAbove = rect.top - 64; // keep clear of sticky masthead
    const placeBottom = spaceAbove < popH + gap && (vh - rect.bottom) >= spaceAbove;

    let top;
    if (placeBottom) {
      top = Math.min(vh - popH - pad, rect.bottom + gap);
      pop.classList.remove("placement-top");
      pop.classList.add("placement-bottom");
    } else {
      top = Math.max(pad, rect.top - popH - gap);
      pop.classList.remove("placement-bottom");
      pop.classList.add("placement-top");
    }

    const arrowLeft = Math.max(18, Math.min(popW - 18, anchorCenterX - left));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
    pop.style.setProperty("--arrow-left", `${Math.round(arrowLeft)}px`);
  }

  function openPopover(target, shouldPin = false) {
    const id = target.getAttribute("data-glossary-id");
    const entry = byId.get(id);
    if (!entry) return;

    clearCloseTimer();
    if (activeTarget && activeTarget !== target) {
      activeTarget.classList.remove("is-active");
      activeTarget.setAttribute("aria-expanded", "false");
      activeTarget.removeAttribute("aria-describedby");
    }

    activeTarget = target;
    pinned = shouldPin;
    openScrollY = window.scrollY;

    catEl.textContent = entry.category;
    termEl.textContent = entry.term;
    titleEl.textContent = entry.title;
    plainEl.textContent = entry.plain;

    target.classList.add("is-active");
    target.setAttribute("aria-expanded", "true");
    target.setAttribute("aria-describedby", "glossaryPopover");

    pop.setAttribute("aria-hidden", "false");
    pop.classList.add("open");
    positionPopover(target);
  }

  function closePopover() {
    clearCloseTimer();
    if (activeTarget) {
      activeTarget.classList.remove("is-active");
      activeTarget.setAttribute("aria-expanded", "false");
      activeTarget.removeAttribute("aria-describedby");
      activeTarget = null;
    }
    pinned = false;
    pop.classList.remove("open");
    pop.setAttribute("aria-hidden", "true");
  }

  // Initial pass over main content (regList was already populated by initRegExplorer)
  const mainEl = document.querySelector("main") || document.body;
  annotateGlossary(mainEl);

  // Desktop hover (delegated so dynamically filtered regList cards work)
  document.addEventListener("mouseover", e => {
    const term = e.target.closest && e.target.closest(".glossary-term");
    if (term) {
      if (pinned && activeTarget !== term) {
        // Hovering another term while not actively locked? Keep pinned until clicked/closed on touch,
        // or switch seamlessly if using a fine pointer.
        if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
          openPopover(term, false);
        }
        return;
      }
      openPopover(term, pinned && activeTarget === term);
    } else if (e.target.closest && e.target.closest("#glossaryPopover")) {
      clearCloseTimer();
    }
  });

  document.addEventListener("mouseout", e => {
    const fromTerm = e.target.closest && e.target.closest(".glossary-term");
    const fromPop = e.target.closest && e.target.closest("#glossaryPopover");
    if (!fromTerm && !fromPop) return;
    const to = e.relatedTarget;
    if (to && to.closest && (to.closest(".glossary-term") === activeTarget || to.closest("#glossaryPopover"))) {
      return;
    }
    scheduleClose();
  });

  // Keyboard accessibility
  document.addEventListener("focusin", e => {
    const term = e.target.closest && e.target.closest(".glossary-term");
    if (term) openPopover(term, false);
  });

  document.addEventListener("focusout", e => {
    const term = e.target.closest && e.target.closest(".glossary-term");
    if (!term) return;
    const to = e.relatedTarget;
    if (to && to.closest && to.closest("#glossaryPopover")) return;
    scheduleClose();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && activeTarget) {
      closePopover();
    } else if ((e.key === "Enter" || e.key === " ") && e.target.closest) {
      const term = e.target.closest(".glossary-term");
      if (term) {
        e.preventDefault();
        if (activeTarget === term && pinned) {
          closePopover();
        } else {
          openPopover(term, true);
        }
      }
    }
  });

  // Click / mobile tap toggle
  document.addEventListener("click", e => {
    if (e.target === closeBtn || closeBtn.contains(e.target)) {
      e.preventDefault();
      closePopover();
      return;
    }
    const term = e.target.closest && e.target.closest(".glossary-term");
    if (term) {
      e.stopPropagation();
      if (activeTarget === term && pinned) {
        closePopover();
      } else {
        openPopover(term, true);
      }
      return;
    }
    if (e.target.closest && e.target.closest("#glossaryPopover")) return;
    if (activeTarget) closePopover();
  });

  // Keep viewport clean on scroll / resize
  window.addEventListener("scroll", () => {
    if (activeTarget && Math.abs(window.scrollY - openScrollY) > 80) {
      closePopover();
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (activeTarget) {
      positionPopover(activeTarget);
    }
  }, { passive: true });
}
