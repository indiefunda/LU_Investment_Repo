/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Interactive Research App
   - Reading Progress Bar & Sticky Nav Highlight
   - 32-Entry China CFC, Loan Facilitation, Guarantee & Collection Regulatory Explorer
   - Competitor Q3 2026 & Licensed CFC Tabs (Full WAI-ARIA Tab Pattern)
   - 7 Chart.js Visualizations (Dual-Engine Crossover, Quarterly P&L, TBV Ladder, IFRS 9, Q3 Funding Divergence, 4-Col Take Rate, Payoffs)
   - Live 2031 Dual-Engine & TBV Stress-Test Valuation Sandbox (7 Sliders + Exact Preset Vectors + Recurring Cash Dividend Gate)
   - Separate Unweighted Normalized Check (Normalized Credit-Cycle / Full-DTA Sensitivity / Difference tabs; excluded from state weights)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initProgressAndNav();
  initRegExplorer();
  initTabs();
  initCharts();
  initValuationSandbox();
  initTriangulationUI();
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
      countEl.textContent = `Showing ${items.length} of ${window.LU_DATA.regulations.length} entries (10 CFC Measures + 10 Loan Facilitation Doc 9 + 6 Microloan & Guarantee + 6 Collection & 2026 Enforcement)`;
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
        <p class="reg-impact"><strong>Statutory / Market Rule:</strong> ${r.summary}</p>
        <p class="reg-impact" style="margin-top:0.35rem;"><strong>Author Assessment (Lufax / PACF):</strong> ${r.luDetail}</p>
        <div class="reg-players">
          ${r.players.map(p => `<span class="player-chip">${p}</span>`).join("")}
        </div>
      </article>
    `;
    }).join("");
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

/* 4. Dual-Engine 2031 Valuation Solver (Pure, Deterministic — Round 7.1 Operational Pivot) */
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
        Math.min(0.160, sboLossEnd + 0.070),
        Math.min(0.150, sboLossEnd + 0.040),
        Math.min(0.140, sboLossEnd + 0.015),
        sboLossEnd + 0.003,
        sboLossEnd
      ];
  // PACF 100% Standalone Post-Tax ROA path (reflecting Q3 2026 16.4% APR & Day-1 Stage 1 ECL growth drag in 2027E-2028E)
  const pacfRoas = (params.pacfRoas && params.pacfRoas.length === 5)
    ? params.pacfRoas
    : [
        Math.max(0.0100, pacfRoa - 0.0045),
        Math.max(0.0115, pacfRoa - 0.0020),
        pacfRoa,
        pacfRoa,
        pacfRoa
      ];
  // Base corporate/PAOB drag ex-PAOH CPN WHT (m.paohCpnWhtRmb is charged explicitly in 2027E)
  const corpDrags = (params.corpDrags && params.corpDrags.length === 5)
    ? params.corpDrags
    : [-240.0, -210.0, -130.0, -80.0, -40.0];
  // Explicit 2027E cash restructuring/severance cost from Dec 29, 2026 Business Adjustment (100% owner cost, 0% tax shield)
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

  const baseResult = solveScenario({ ...b });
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
    base: {
      price: baseResult.tvUsd, irr: baseResult.irr, moic: baseResult.moic,
      cumDivs: baseResult.cumDivsUsd, niRmb: baseResult.y5NiRmb,
      roePct: baseResult.y5Roe, tbvPerAds: baseResult.y5TbvUsd
    },
    credit, book,
    diff: {
      creditMinusBase: credit.price - baseResult.tvUsd,
      creditVsBasePct: (credit.price / baseResult.tvUsd - 1) * 100,
      bookMinusCredit: book.price - credit.price,
      bookVsCreditPct: (book.price / credit.price - 1) * 100,
      bookMinusBase: book.price - baseResult.tvUsd,
      bookVsBasePct: (book.price / baseResult.tvUsd - 1) * 100,
      creditNiDelta: credit.niRmb - baseResult.y5NiRmb,
      bookNiDelta: book.niRmb - credit.niRmb
    }
  };
}

function initTriangulationUI() {
  const x = computeNormalizedTriangulation();
  const root = document.getElementById("triangulation");
  if (!x || !root) return;
  const txt = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  const usd = n => `$${n.toFixed(2)}`;
  const pct = n => `${n >= 0 ? "+" : ""}${n.toFixed(1)}%`;
  const mult = n => `${n.toFixed(2)}x`;
  const rmb = n => `¥${Math.round(n).toLocaleString("en-US")}M`;
  const signedUsd = n => `${n >= 0 ? "+" : "−"}${usd(Math.abs(n))}`;

  txt("triCreditPrice", usd(x.credit.price));
  txt("triCreditIrr", pct(x.credit.irr * 100));
  txt("triCreditMoic", mult(x.credit.moic));
  txt("triCreditNi", rmb(x.credit.niRmb));
  txt("triCreditRoe", `${x.credit.roePct.toFixed(1)}%`);
  txt("triCreditTbv", usd(x.credit.tbvPerAds));
  txt("triCreditPb", mult(x.credit.fairPtbv));
  txt("triCreditPe", `${x.credit.fairPe.toFixed(1)}x`);
  txt("triCreditDivs", usd(x.credit.cumDivs));
  txt("triCreditStartTbv", usd(x.facts.baseStartTbvPerAds));

  txt("triBookPrice", usd(x.book.price));
  txt("triBookIrr", pct(x.book.irr * 100));
  txt("triBookMoic", mult(x.book.moic));
  txt("triBookNi", rmb(x.book.niRmb));
  txt("triBookRoe", `${x.book.roePct.toFixed(1)}%`);
  txt("triBookTbv", usd(x.book.tbvPerAds));
  txt("triBookPb", mult(x.book.fairPtbv));
  txt("triBookPe", `${x.book.fairPe.toFixed(1)}x`);
  txt("triBookDivs", usd(x.book.cumDivs));
  txt("triBookStartTbv", usd(x.facts.hardTbvPerAds));

  txt("triBasePrice2", usd(x.base.price));
  txt("triCreditPrice2", usd(x.credit.price));
  txt("triBookPrice2", usd(x.book.price));
  txt("triBasePrice2b", usd(x.base.price));
  txt("triCreditPrice2b", usd(x.credit.price));
  txt("triBookPrice2b", usd(x.book.price));
  txt("triBaseIrr2", pct(x.base.irr * 100));
  txt("triCreditIrr2", pct(x.credit.irr * 100));
  txt("triBookIrr2", pct(x.book.irr * 100));
  txt("triBaseNi2", rmb(x.base.niRmb));
  txt("triCreditNi2", rmb(x.credit.niRmb));
  txt("triBookNi2", rmb(x.book.niRmb));
  txt("triBaseRoe2", `${x.base.roePct.toFixed(1)}%`);
  txt("triCreditRoe2", `${x.credit.roePct.toFixed(1)}%`);
  txt("triBookRoe2", `${x.book.roePct.toFixed(1)}%`);
  txt("triBaseTbv2", usd(x.base.tbvPerAds));
  txt("triCreditTbv2", usd(x.credit.tbvPerAds));
  txt("triBookTbv2", usd(x.book.tbvPerAds));
  txt("triCreditVsBasePct", pct(x.diff.creditVsBasePct));
  txt("triBookVsCreditPct", pct(x.diff.bookVsCreditPct));
  txt("triBookVsBasePct", pct(x.diff.bookVsBasePct));
  txt("triCreditMinusBase", signedUsd(x.diff.creditMinusBase));
  txt("triBookMinusCredit", signedUsd(x.diff.bookMinusCredit));
  txt("triTriangulatedRange", `${usd(Math.min(x.credit.price, x.book.price))}–${usd(Math.max(x.credit.price, x.book.price))}`);
  txt("triRangeTab", `${usd(Math.min(x.credit.price, x.book.price))}–${usd(Math.max(x.credit.price, x.book.price))}`);
  txt("triRangeVsBasePct", `${pct(x.diff.bookVsBasePct)} to ${pct(x.diff.creditVsBasePct)}`);
  txt("triSboCredit", `${x.dq.sboCredit.toFixed(2)}%`);
  txt("triPacfCredit", `${x.dq.pacfCredit.toFixed(2)}%`);
  txt("triSboPbt", `${x.dq.sboPbt.toFixed(2)}%`);
  txt("triPacfPbt", `${x.dq.pacfPbt.toFixed(2)}%`);
  txt("triSboNet", `${x.dq.sboNetTake.toFixed(2)}%`);
  txt("triPacfOwner", `${x.dq.pacfOwnerAllIn.toFixed(2)}%`);

  const btns = Array.from(root.querySelectorAll(".tri-tab"));
  const panels = Array.from(root.querySelectorAll(".tri-panel"));
  function activate(name) {
    btns.forEach(b => {
      const on = b.dataset.triTab === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.setAttribute("tabindex", on ? "0" : "-1");
    });
    panels.forEach(p => {
      const on = p.dataset.triPanel === name;
      p.classList.toggle("active", on);
      p.hidden = !on;
    });
  }
  btns.forEach((b, i) => {
    const name = b.dataset.triTab;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", `triPanel-${name}`);
    b.addEventListener("click", () => activate(name));
    b.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next = btns[(i + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length];
      activate(next.dataset.triTab);
      next.focus();
    });
  });
  panels.forEach(p => {
    p.setAttribute("role", "tabpanel");
    p.hidden = !p.classList.contains("active");
  });
  activate("credit");
}

/* 5. Chart.js Visualizations (7 Charts + Graceful Offline Fallback) */
function initCharts() {
  if (!window.LU_DATA) return;
  if (typeof Chart === "undefined") {
    document.querySelectorAll(".chart-canvas-wrap").forEach(wrap => {
      wrap.innerHTML = `<p style="font-size:0.84rem; color:#475569; padding:1rem; text-align:center;">Interactive chart unavailable (Chart.js CDN could not load). All exact data remain visible in the tables.</p>`;
    });
    return;
  }

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = "#475569";

  // Chart A: Dual-Engine Loan Book Crossover (FY23-Q3 26 Actuals + 2027E-2031E Base)
  const mixCtx = document.getElementById("loanMixChart");
  if (mixCtx) {
    const baseProj = solveScenario(window.LU_DATA.presets.base);
    const labels = ["FY23", "FY24", "FY25", "Q3 26", "27E", "28E", "29E", "30E", "31E"];
    const pacfData = [37.1, 50.1, 59.6, 70.5, ...baseProj.years.map(y => +(y.pacfBal / 1000).toFixed(1))];
    const sboData  = [278.3, 166.8, 124.3, 96.6, ...baseProj.years.map(y => +(y.sboBal / 1000).toFixed(1))];
    const shareData = labels.map((_, i) => +((pacfData[i] / (pacfData[i] + sboData[i])) * 100).toFixed(1));

    new Chart(mixCtx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Ping An Consumer Finance (CFC, RMB B)",
            data: pacfData,
            backgroundColor: "#047857",
            borderRadius: 4,
            stack: "book",
            order: 2
          },
          {
            label: "SBO / Rongyi Book (RMB B)",
            data: sboData,
            backgroundColor: "#94A3B8",
            borderRadius: 4,
            stack: "book",
            order: 2
          },
          {
            label: "PACF % of Total Book (Right Axis)",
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
                : `${ctx.dataset.label}: ¥${ctx.parsed.y.toFixed(1)}B`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: { stacked: true, grid: { color: "#E2E8F0" }, ticks: { callback: v => `¥${v}B` } },
          y1: { position: "right", min: 0, max: 100, grid: { display: false }, ticks: { callback: v => `${v}%` } }
        }
      }
    });
  }

  // Chart B: Quarterly P&L & Credit Impairment Squeeze (Q1 25 - Q3 26)
  const qCtx = document.getElementById("quarterlyChart");
  if (qCtx) {
    const qs = window.LU_DATA.quarterlySeries;
    new Chart(qCtx, {
      type: "bar",
      data: {
        labels: qs.map(x => x.q),
        datasets: [
          {
            label: "Total Income (RMB M)",
            data: qs.map(x => x.inc),
            backgroundColor: "#2563EB",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Credit Impairment Losses (RMB M)",
            data: qs.map(x => x.imp),
            backgroundColor: "#DC2626",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Core Opex ex-Impairment (RMB M)",
            data: qs.map(x => x.opex),
            backgroundColor: "#CBD5E1",
            borderRadius: 4,
            order: 2
          },
          {
            label: "Net Profit/(Loss) to Owners (RMB M)",
            data: qs.map(x => x.niOwn),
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
              label: ctx => `${ctx.dataset.label}: ¥${ctx.parsed.y.toLocaleString(undefined, { maximumFractionDigits: 1 })}M`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#E2E8F0" },
            ticks: { callback: v => `${v < 0 ? "-" : ""}¥${Math.abs(v).toLocaleString()}M` }
          }
        }
      }
    });
  }

  // Chart C: Forensic Tangible Book Value Stress-Test Ladder (USD / ADS)
  const tbvCtx = document.getElementById("tbvWaterfallChart");
  if (tbvCtx) {
    const rows = window.LU_DATA.tbvLadder;
    new Chart(tbvCtx, {
      type: "bar",
      data: {
        labels: rows.map(r => r.label.split("\n")),
        datasets: [{
          label: "Value per ADS (USD @ 6.7045 FX)",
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
                return `$${r.usdAds.toFixed(2)}/ADS (¥${r.rmbB.toFixed(2)}B | ${(r.usdAds / window.LU_DATA.meta.priceUsd).toFixed(1)}x stock price)`;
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

  // Chart D: IFRS 9 Coverage Ratio Surge (FY23 - Jun 30, 2026)
  const ifrsCtx = document.getElementById("ifrsChart");
  if (ifrsCtx) {
    const d = window.LU_DATA.ifrsCoverage;
    new Chart(ifrsCtx, {
      type: "line",
      data: {
        labels: d.labels.map(s => s.split("\n")),
        datasets: [
          {
            label: "On-BS Loans Blended ECL Coverage (%)",
            data: d.onBsBlended,
            borderColor: "#1D4ED8",
            backgroundColor: "rgba(29,78,216,0.08)",
            borderWidth: 2.5,
            pointRadius: 4,
            fill: true,
            tension: 0.2
          },
          {
            label: "Off-BS Guarantee Reserve Coverage (%)",
            data: d.offBsGuar,
            borderColor: "#047857",
            borderWidth: 2.5,
            pointRadius: 4,
            tension: 0.2
          },
          {
            label: "On-BS Stage 2 Coverage (Right Axis, %)",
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

  // Chart E: 2031 Scenario Proceeds on $10,000 Invested at Current Price (Dynamically Computed)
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
          ["Distressed Lowball", `(Yr 5, ${Math.round(w.downside * 100)}%)`],
          ["Bear", `(Yr 5, ${Math.round(w.bear * 100)}%)`],
          ["Expected MOIC", "(4-State Wtd)"],
          ["Base", `(Yr 5, ${Math.round(w.base * 100)}%)`],
          ["Bull", `(Yr 5, ${Math.round(w.bull * 100)}%)`]
        ],
        datasets: [{
          label: `Cumulative USD Proceeds on $10,000 Invested at $${m.priceUsd.toFixed(2)}`,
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

  // Chart F: Q3 2026 Liquidity / Cost of Funds Divergence (Q2 vs Q3 + 3.0% China 1Y LPR Benchmark)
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
            label: "China 1-Yr LPR Benchmark (3.00%)",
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

  // Chart G: 4-Column Normalized 2029E-2030E Core Operating Net Take Rate vs Q3 2026 Stress (% of Avg Loan Balance)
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
            label: "Norm. 2029E–30E Net Take Rate (%)",
            data: cols.map(c => c.coreNetTake),
            backgroundColor: ["#1D4ED8", "#047857", "#D97706", "#B91C1C"],
            borderRadius: 5,
            order: 2
          },
          {
            label: "Abandoned QFIN 3.0% Target",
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
}

/* 6. Live Interactive 2031 Dual-Engine & TBV Stress-Test Valuation Sandbox */
function initValuationSandbox() {
  const sl = {
    pacfCagr: document.getElementById("slPacfCagr"),
    pacfRoa: document.getElementById("slPacfRoa"),
    sboLoss: document.getElementById("slSboLoss"),
    tbvHaircutB: document.getElementById("slHaircut"),
    payout: document.getElementById("slPayout"),
    exitPtbv: document.getElementById("slMult"),
    downsideProb: document.getElementById("slDownside")
  };
  if (!sl.pacfCagr || !window.LU_DATA) return;

  let currentPresetKey = "base";
  const scenCards = document.querySelectorAll(".scen-card[data-preset]");
  const resetBtn = document.getElementById("resetSandbox");
  const noteEl = document.getElementById("sandboxPresetNote");

  function closeEq(a, b) {
    return Math.abs(a - b) < 1e-6;
  }

  function applyPreset(key) {
    const p = window.LU_DATA.presets[key];
    if (!p) return;
    currentPresetKey = key;
    sl.pacfCagr.value = p.pacfCagr;
    sl.pacfRoa.value = p.pacfRoa;
    sl.sboLoss.value = p.sboLoss;
    sl.tbvHaircutB.value = p.tbvHaircutB;
    sl.payout.value = p.payout;
    sl.exitPtbv.value = p.exitPtbv;
    sl.downsideProb.value = p.downsideProb;
    if (noteEl) noteEl.textContent = `${p.label}: ${p.note}`;
    scenCards.forEach(c => c.classList.toggle("selected", c.dataset.preset === key));
    recalc();
  }

  function recalc() {
    const pacfCagrVal = parseFloat(sl.pacfCagr.value);
    const pacfRoaVal = parseFloat(sl.pacfRoa.value);
    const sboLossVal = parseFloat(sl.sboLoss.value);
    const haircutVal = parseFloat(sl.tbvHaircutB.value);
    const payoutVal = parseFloat(sl.payout.value);
    const multVal = parseFloat(sl.exitPtbv.value);
    const downVal = parseFloat(sl.downsideProb.value);

    const ref = window.LU_DATA.presets[currentPresetKey];
    const usePacfGs = ref && closeEq(pacfCagrVal, ref.pacfCagr);
    const usePacfRoas = ref && closeEq(pacfRoaVal, ref.pacfRoa);
    const useSboLosses = ref && closeEq(sboLossVal, ref.sboLoss);
    const exactPresetMatch = ref && usePacfGs && usePacfRoas && useSboLosses &&
      closeEq(haircutVal, ref.tbvHaircutB) && closeEq(payoutVal, ref.payout) &&
      closeEq(multVal, ref.exitPtbv) && closeEq(downVal, ref.downsideProb);

    scenCards.forEach(c => c.classList.toggle("selected", exactPresetMatch && c.dataset.preset === currentPresetKey));
    if (noteEl && ref) {
      noteEl.textContent = exactPresetMatch
        ? `${ref.label}: ${ref.note}`
        : `Custom Scenario (retains ${ref.label} SBO balance, take-rate, OpEx, severance & corporate drag paths) — returning sliders to preset values restores exact preset paths.`;
    }

    const shiftedPacfGs = ref && ref.pacfGs
      ? ref.pacfGs.map(v => Math.max(0, v + (pacfCagrVal - ref.pacfCagr) / 100))
      : null;
    const shiftedPacfRoas = ref && ref.pacfRoas
      ? ref.pacfRoas.map(v => Math.max(0.0080, v + (pacfRoaVal - ref.pacfRoa) / 100))
      : null;
    const shiftedSboLosses = ref && ref.sboLosses
      ? ref.sboLosses.map(v => Math.min(0.160, Math.max(0.025, v + (sboLossVal - ref.sboLoss) / 100)))
      : null;

    const params = {
      pacfCagr: pacfCagrVal,
      pacfRoa: pacfRoaVal,
      sboLoss: sboLossVal,
      tbvHaircutB: haircutVal,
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

    document.getElementById("valPacfCagr").textContent = `${params.pacfCagr.toFixed(1)}%`;
    document.getElementById("valPacfRoa").textContent = `${params.pacfRoa.toFixed(2)}%`;
    document.getElementById("valSboLoss").textContent = `${params.sboLoss.toFixed(1)}%`;
    document.getElementById("valHaircut").textContent = `¥${params.tbvHaircutB.toFixed(1)}B`;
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
    document.getElementById("outTbv").textContent = `$${res.y5TbvUsd.toFixed(2)} / ADS (¥${(res.y5TbvRmb / 1000).toFixed(1)}B)`;
    document.getElementById("outNi").textContent = `¥${res.y5NiRmb.toFixed(0)}M (${res.y5Roe.toFixed(1)}% ROE)`;
    document.getElementById("outPe").textContent = Number.isFinite(res.impliedPe) ? `${res.impliedPe.toFixed(1)}x P/E` : "N/M (Loss)";
    document.getElementById("outCar").textContent = `${res.y5PacfCar.toFixed(1)}% (min 10.5%)`;

    const expEl = document.getElementById("outExpIrr");
    expEl.textContent = `${res.expIrr >= 0 ? "+" : ""}${(res.expIrr * 100).toFixed(1)}% (${res.expMoic.toFixed(2)}x)`;
    expEl.style.color = res.expIrr >= 0 ? "#047857" : "#B91C1C";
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
