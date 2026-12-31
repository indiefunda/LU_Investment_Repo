/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Research Dataset
   - Updated: December 31, 2026 | Reference Price: $7.22/ADS (Dec 30 close; unchanged from Dec 28 peer table)
   - Spot FX: 6.67 CNY/USD (Dec 30, 2026) | ADS Ratio: 1 ADS = 20 ordinary shares
   - Shares: 1,733.388M ordinary (86.6694M ADSs, Dec 22, 2026 EGM 6-K)
   - Internal financial anchors are stored in RMB for exact filing tie-out;
     all reader-facing UI labels, charts, tables, and notes display USD at 6.67.
   ========================================================================== */

window.LU_DATA = {
  meta: {
    valuationDate: "2026-12-31",
    marketPriceDate: "2026-12-30",
    priceUsd: 7.22,
    fxUsdCny: 6.67,
    fxCnyUsd: 1 / 6.67,
    ordSharesM: 1733.388038,
    adsRatio: 20,
    adsM: 1733.388038 / 20, // 86.6694019M ADSs
    mcapUsd: 7.22 * (1733.388038 / 20), // $625.75M

    // Q3 2026 Reported Balance Sheet Anchors (Sep 30, 2026, RMB Millions)
    q3EquityOwnersRmb: 77528.011,
    q3NciRmb: 2453.718,
    q3TotalEquityRmb: 79981.729,
    q3GoodwillRmb: 9156.255,
    q3IntangiblesRmb: 903.738,
    q3DtaRmb: 7604.925,
    q3PastDueFvtplRmb: 3498.0, // last detailed disclosure: Jun 30 H1 2026 (not updated in Q3 6-K)
    q3Lvl3FvtplRmb: 5235.559,  // last detailed disclosure: Jun 30 H1 2026
    q3TbvOwnersRmb: 67468.018,

    // Dec 29, 2026 Form 6-K Profit Warning — Q4 2026 Midpoint Bridge (RMB Millions)
    q4DtaWritedownLowRmb: 5000.0,
    q4DtaWritedownMidRmb: 5500.0,
    q4DtaWritedownHighRmb: 6000.0,
    q4GwIntangImpairMidRmb: 9500.0,
    q4OperatingLossMidRmb: 1150.0,
    q4EstNciProfitRmb: 50.0,
    estQ4OwnerLossRmb: 16200.0,
    estQ4TbvHitRmb: 6700.0,

    // Pro-Forma YE2026E Baseline (Post-Dec-29 Reset)
    ye26EquityOwnersRmb: 61328.011, // $9.19B / $106.09 per ADS
    ye26RemGwIntangRmb: 559.993,    // $84M
    ye26TbvOwnersRmb: 60768.018,    // $9.11B / $105.12 per ADS
    ye26RemDtaRmb: 2104.925,        // $316M / $3.64 per ADS
    ye26PacfLoansRmb: 73700.0,      // $11.05B
    ye26SboLoansRmb: 90800.0,       // $13.61B
    ye26PacfEquityRmb: 8300.0,      // $1.24B (100% basis)

    // Structural & Capital Constants
    pacfLuShare: 0.70,
    pacfServicingBp: 0.0020,
    pacfTargetCar: 13.0,
    pacfT2Lift: 1.8,
    corpDivWht: 0.10,
    adrFee: 0.05,
    paohCpnUsd: 507.988,
    paohCpnWhtRmb: 338.8, // $50.8M (10% of $508.0M CPN at 6.67 FX)
    cm3ToSboLossMult: 8.125, // 12 months * ~67.7% net-of-recovery flow-through (0.80% C-M3 -> 6.50% loss)
    pacfNplStartPct: 1.30 // Q3 2026 PACF reported NPL starting point
  },

  stateWeights: { downside: 0.25, bear: 0.25, base: 0.35, bull: 0.15 },

  /* Fallback smoothing profile when a scenario's own base path is flat. Non-flat
     paths use their existing recovery shape; 2027 holds the exit-year peak. */
  terminalSmoothingWeights: [0, 0.15625, 0.5, 0.84375, 1],

  /* Analyst mapping from terminal PACF 90+ NPL to mature standalone RoAL.
     Anchors match the four existing scenario endpoints; slope extrapolates at the ends.
     This is a judgement curve, not a company-disclosed NPL-to-ROA model. */
  pacfDqRoaCurve: [
    { nplPct: 1.10, roaPct: 2.45 },
    { nplPct: 1.30, roaPct: 2.00 },
    { nplPct: 1.50, roaPct: 1.60 },
    { nplPct: 1.80, roaPct: 1.00 }
  ],

  layerSources: {
    cfc2024: {
      sourceType: "Official NFRA Decree",
      sourceLabel: "NFRA Order [2024] No. 4 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1155386"
    },
    doc9: {
      sourceType: "Official NFRA Notice",
      sourceLabel: "NFRA Loan Facilitation Notice [2025] No. 9 (gov.cn)",
      sourceUrl: "https://www.gov.cn/gongbao/2025/issue_12066/202505/content_7025468.html"
    },
    micro: {
      sourceType: "Official NFRA Rule",
      sourceLabel: "NFRA Microloan Rules [2024] No. 26 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1195616&itemId=861&generaltype=1"
    },
    collect2026: {
      sourceType: "National Standard & 2026 Enforcement",
      sourceLabel: "Collection Standard & Enforcement Reports (2025–2026)",
      sourceUrl: "https://m.bjnews.com.cn/detail/1769846196129310.html"
    }
  },

  /* Historical Annual (FY23-25 20-F) & Quarterly 2026 (Q1 = H1-Q2; Q2 & Q3 6-K) — RMB M internally, converted to USD in UI */
  periods: [
    { p: "FY23",  inc: 34288.7, nii: 13112.1, feeGuar: 19711.1, opex: 19837.1, imp: 12695.7, niOwn: 809.6,   nci: 143.5, sboBal: 278.3, pacfBal: 37.1, cm3: 1.1, dpd30: 6.9, cfNpl: 1.5 },
    { p: "FY24",  inc: 24513.4, nii: 12311.3, feeGuar: 11740.7, opex: 13641.7, imp: 12612.9, niOwn: -3870.6, nci: 267.1, sboBal: 166.8, pacfBal: 50.1, cm3: 0.9, dpd30: 4.8, cfNpl: 1.2 },
    { p: "FY25",  inc: 27127.6, nii: 13194.4, feeGuar: 11083.9, opex: 10786.2, imp: 16558.4, niOwn: -2097.7, nci: 386.1, sboBal: 124.3, pacfBal: 59.6, cm3: 1.1, dpd30: 5.6, cfNpl: 1.2 },
    { p: "Q1 26", inc: 6261.8,  nii: 3471.3,  feeGuar: 2272.3,  opex: 2456.3,  imp: 4513.5,  niOwn: -695.4,  nci: 82.8,  sboBal: 112.0, pacfBal: 59.4, cm3: 1.2, dpd30: 6.1, cfNpl: 1.4 },
    { p: "Q2 26", inc: 6227.4,  nii: 3467.5,  feeGuar: 2208.0,  opex: 1973.8,  imp: 4140.7,  niOwn: -200.5,  nci: 118.9, sboBal: 101.9, pacfBal: 65.4, cm3: 1.0, dpd30: 5.8, cfNpl: 1.3 },
    { p: "Q3 26", inc: 6179.7,  nii: 3676.5,  feeGuar: 2075.1,  opex: 2262.3,  imp: 4511.5,  niOwn: -1535.4, nci: 41.4,  sboBal: 96.6,  pacfBal: 70.5, cm3: 1.2, dpd30: 5.5, cfNpl: 1.3 }
  ],

  quarterlySeries: [
    { q: "Q1 25", inc: 6718.9, nii: 3205.9, opex: 2864.8, imp: 3579.2, niOwn: -55.7,   nci: 130.9 },
    { q: "Q2 25", inc: 7365.4, nii: 3198.8, opex: 2724.0, imp: 4279.0, niOwn: -711.5,  nci: 117.3 },
    { q: "Q3 25", inc: 6479.0, nii: 3333.6, opex: 2612.9, imp: 4089.0, niOwn: -425.4,  nci: 45.9  },
    { q: "Q4 25", inc: 6564.4, nii: 3456.1, opex: 2584.5, imp: 4611.2, niOwn: -905.0,  nci: 91.9  },
    { q: "Q1 26", inc: 6261.8, nii: 3471.3, opex: 2456.3, imp: 4513.5, niOwn: -695.4,  nci: 82.8  },
    { q: "Q2 26", inc: 6227.4, nii: 3467.5, opex: 1973.8, imp: 4140.7, niOwn: -200.5,  nci: 118.9 },
    { q: "Q3 26", inc: 6179.7, nii: 3676.5, opex: 2262.3, imp: 4511.5, niOwn: -1535.4, nci: 41.4  }
  ],

  /* Tangible Book Value Stress Ladder (USD at 6.67 CNY/USD) */
  tbvLadder: [
    { label: "Q3 26 Reported\nOwners' Equity", usdB: 11.62, usdAds: 134.11, color: "#1D4ED8" },
    { label: "YE26E Book\n(Post-Q4 Reset)", usdB: 9.19, usdAds: 106.09, color: "#2563EB" },
    { label: "YE26E Std. TBV\n(ex-Intangibles)", usdB: 9.11, usdAds: 105.12, color: "#0284C7" },
    { label: "Base Start\n(-Past-Due FVTPL)", usdB: 8.59, usdAds: 99.07, color: "#0891B2" },
    { label: "100% Residual DTA\nWrite-Off Stress", usdB: 8.27, usdAds: 95.43, color: "#D97706" },
    { label: "Pre-Tax Stress\n(-10% SBO & Sev.)", usdB: 6.73, usdAds: 77.64, color: "#EA580C" },
    { label: "Severe Stress TBV\n(-10% Tax Overlay)", usdB: 6.06, usdAds: 69.88, color: "#B91C1C" },
    { label: "Stock Price\n(Dec 30 Close)", usdB: 0.63, usdAds: 7.22, color: "#047857" }
  ],

  ifrsCoverage: {
    labels: ["YE 2023", "YE 2024", "YE 2025\n(1+ DPD SICR)", "Jun 30, 2026"],
    onBsBlended: [5.31, 7.12, 9.96, 10.51],
    offBsGuar:   [7.62, 6.20, 8.37, 9.24],
    stage2OnBs:  [40.94, 61.98, 74.31, 80.11],
    stage3OnBs:  [94.46, 80.42, 80.86, 82.24]
  },

  peerValuation: {
    priceDate: "2026-12-28",
    fxUsdCny: 6.67,
    rows: [
      { ticker: "LU",   name: "Lufax (YE26E Post-Reset)", cfc: "Yes (70%)", priceUsd: 7.22, adsM: 86.669402,  eqRmbM: 61328.011, gwIntRmbM: 559.993, origYoy: "+2.5% (PACF +25.2%)", q3NiUsdM: -224, note: "SBO funding 3.6% (-80 bps YoY); Q4 reset already deducted", color: "#047857" },
      { ticker: "LX",   name: "LexinFintech (LX)",        cfc: "No",        priceUsd: 0.95, adsM: 165.489939, eqRmbM: 11428.072, gwIntRmbM: 0,       origYoy: "-76.2%",              q3NiUsdM: -89,  note: "4.9% 90+ DPD; Nasdaq bid notice", color: "#64748B" },
      { ticker: "JFIN", name: "Jiayin Group (JFIN)",      cfc: "No",        priceUsd: 1.08, adsM: 53.005052,  eqRmbM: 3966.627,  gwIntRmbM: 0,       origYoy: "Rev -74.4% (Vol N/D)", q3NiUsdM: -33,  note: "Loan facilitation rev -91%; 2.57% 90+ DPD", color: "#64748B" },
      { ticker: "XYF",  name: "X Financial (XYF)",        cfc: "No",        priceUsd: 5.45, adsM: 36.320589,  eqRmbM: 7525.795,  gwIntRmbM: 37.816,  origYoy: "-87.1%",              q3NiUsdM: -24,  note: "Pulled Q4 guide; Nov 6 bid $6.03 (0.195x)", color: "#D97706" },
      { ticker: "QFIN", name: "Qfin Holdings (QFIN)",     cfc: "No",        priceUsd: 6.65, adsM: 121.679695, eqRmbM: 24735.723, gwIntRmbM: 58.841,  origYoy: "-40.6%",              q3NiUsdM: +57,  note: "Funding +15 bps; Q4 NI guided -67% to -77%", color: "#EA580C" },
      { ticker: "FINV", name: "FinVolution (FINV)",       cfc: "No",        priceUsd: 2.88, adsM: 235.478584, eqRmbM: 16805.565, gwIntRmbM: 272.761, origYoy: "-61.3% (CN -66.8%)",  q3NiUsdM: +31,  note: "CN funding +60 bps to 4.3%; profit -68%", color: "#B91C1C" }
    ]
  },

  fundingDivergence: {
    chinaLpr1Y: 3.00,
    entries: [
      { label: "Lufax PACF\n(CFC Debt Est.)", q2Pct: 2.45, q3Pct: 2.40, qoqBps: -5,  yoyNote: "Estimated 2.4% cost of debt (2.05% of avg loans after equity funding), aligned with 2.50% shareholder-deposit cap.", color: "#047857" },
      { label: "Lufax SBO\n(Ex-CF Book)",    q2Pct: 3.80, q3Pct: 3.60, qoqBps: -20, yoyNote: "Only peer reporting falling funding costs in Q3 2026: -20 bps QoQ, -80 bps YoY.", color: "#1D4ED8" },
      { label: "Qfin (QFIN)\n(Est. Level)",  q2Pct: 3.85, q3Pct: 4.00, qoqBps: +15, yoyNote: "Disclosed +15 bps QoQ on Q3 call; absolute level estimated.", color: "#D97706" },
      { label: "FinVolution\n(FINV China)",  q2Pct: 3.70, q3Pct: 4.30, qoqBps: +60, yoyNote: "Disclosed +60 bps QoQ jump from 3.7% to 4.3%.", color: "#B91C1C" }
    ]
  },

  unitEconomics4Col: {
    abandonedQfinTarget: 3.00,
    columns: [
      {
        id: "lu_sbo",
        label: "Lufax Shrunk SBO\n(Core 2031E Mature)",
        apr: 19.00, vatAndPrepay: -2.05, funding: -3.40, acqAnd3p: -1.05,
        grossTake: 12.50, opex: -3.50, ppop: 9.00, creditLoss: -6.50,
        pbt: 2.50, tax: -0.62, coreNetTake: 1.88, treasuryUplift: 0.00, allInNetTake: 1.88,
        q3StressNetTake: -4.92
      },
      {
        id: "lu_pacf",
        label: "Lufax PACF (CFC)\n(Mature 2031E, 100%)",
        apr: 16.40, vatAndPrepay: -1.35, funding: -2.05, acqAnd3p: -1.40,
        grossTake: 11.60, opex: -2.70, ppop: 8.90, creditLoss: -6.23,
        pbt: 2.67, tax: -0.67, coreNetTake: 2.00, treasuryUplift: 0.20, allInNetTake: 1.60,
        q3StressNetTake: 0.80
      },
      {
        id: "qfin",
        label: "Qfin (QFIN)\n(Post-4x LPR)",
        apr: 15.80, vatAndPrepay: -1.30, funding: -4.05, acqAnd3p: -1.30,
        grossTake: 9.15, opex: -2.65, ppop: 6.50, creditLoss: -4.65,
        pbt: 1.85, tax: -0.43, coreNetTake: 1.42, treasuryUplift: 0.00, allInNetTake: 1.42,
        q3StressNetTake: 1.65
      },
      {
        id: "finv",
        label: "FinVolution China\n(Post-Doc 9)",
        apr: 18.50, vatAndPrepay: -1.50, funding: -4.35, acqAnd3p: -1.75,
        grossTake: 10.90, opex: -3.10, ppop: 7.80, creditLoss: -5.65,
        pbt: 2.15, tax: -0.47, coreNetTake: 1.68, treasuryUplift: 0.00, allInNetTake: 1.68,
        q3StressNetTake: 1.20
      }
    ]
  },

  /* Downside Credit (+60 bps) & 100% Residual-DTA Write-Off Stress Checks (outside state weights) */
  normalizedTriangulation: {
    label: "Downside Credit & 100% Residual-DTA Write-Off Stress Checks",
    unweighted: true,
    creditAddonBps: 60,
    coePct: 14.0,
    terminalGrowthPct: 1.0
  },

  /* 2031 Dual-Engine Presets (IFRS 9 runoff-consistent sboLosses; strictly monotonic Bull < Base < Bear < Downside) */
  presets: {
    downside: {
      label: "Distressed Lowball",
      pacfCagr: 0.0,
      pacfRoa: 1.00,
      pacfNplPct: 1.80,
      pacfNpl: "1.8%+",
      sboCm3Start: 1.35,
      sboCm3: 1.60,
      sboLoss: 16.0,
      tbvHaircutB: 5.236,
      payout: 0,
      exitPtbv: 0.15,
      downsideWeight: 25,
      severanceRmb: 1400.0,
      pacfGs: [0.00, 0.00, 0.00, 0.00, 0.00],
      sboGs: [-0.40, -0.35, -0.25, -0.15, -0.10],
      sboTakes: [0.136, 0.130, 0.125, 0.120, 0.120],
      sboOpexs: [0.072, 0.065, 0.058, 0.052, 0.050],
      sboLosses: [0.145, 0.150, 0.155, 0.158, 0.160],
      pacfRoas: [0.010, 0.010, 0.010, 0.010, 0.010],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "Distressed Lowball (25% wt): $785M asset mark (100% L3 FVTPL), $210M severance, SBO C-M3 1.35%→1.60% (14.5%→16.0% loss), flat PACF at 1.0% RoAL, $0 dividends, 0.15x exit."
    },
    bear: {
      label: "Bear Case",
      pacfCagr: 10.0,
      pacfRoa: 1.60,
      pacfNplPct: 1.50,
      pacfNpl: "1.5%",
      sboCm3Start: 1.28,
      sboCm3: 1.05,
      sboLoss: 8.5,
      tbvHaircutB: 3.498,
      payout: 20,
      exitPtbv: 0.20,
      downsideWeight: 25,
      severanceRmb: 1100.0,
      pacfGs: [0.10, 0.10, 0.10, 0.10, 0.10],
      sboGs: [-0.38, -0.35, -0.30, -0.25, -0.20],
      sboTakes: [0.138, 0.132, 0.128, 0.125, 0.125],
      sboOpexs: [0.068, 0.055, 0.048, 0.044, 0.042],
      sboLosses: [0.125, 0.105, 0.095, 0.090, 0.085],
      pacfRoas: [0.0115, 0.0145, 0.0160, 0.0160, 0.0160],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "Bear Case (25% wt): $524M asset mark (100% past-due FVTPL), $165M severance, SBO C-M3 1.28%→1.05% (12.5%→8.5% loss), 10% PACF growth at 1.6% RoAL, 0.20x exit."
    },
    base: {
      label: "Base Case",
      pacfCagr: 16.0,
      pacfRoa: 2.00,
      pacfNplPct: 1.30,
      pacfNpl: "1.3%",
      sboCm3Start: 1.20,
      sboCm3: 0.80,
      sboLoss: 6.5,
      tbvHaircutB: 3.498,
      payout: 35,
      exitPtbv: 0.35,
      downsideWeight: 25,
      severanceRmb: 700.0,
      pacfGs: [0.17, 0.17, 0.16, 0.15, 0.15],
      sboGs: [-0.35, -0.30, -0.20, -0.10, 0.00],
      sboTakes: [0.138, 0.135, 0.130, 0.125, 0.125],
      sboOpexs: [0.065, 0.045, 0.038, 0.035, 0.035],
      sboLosses: [0.112, 0.088, 0.075, 0.068, 0.065],
      pacfRoas: [0.0130, 0.0175, 0.0200, 0.0200, 0.0200],
      corpDrags: [-240.0, -210.0, -130.0, -80.0, -40.0],
      note: "Base Case (35% wt): $524M asset mark (100% past-due FVTPL), $105M severance, SBO C-M3 1.20%→0.80% (11.2%→6.5% loss), 16% PACF growth at 2.0% RoAL (1.3% NPL), 0.35x exit."
    },
    bull: {
      label: "Bull Case",
      pacfCagr: 19.0,
      pacfRoa: 2.45,
      pacfNplPct: 1.10,
      pacfNpl: "1.1%",
      sboCm3Start: 1.00,
      sboCm3: 0.68,
      sboLoss: 5.5,
      tbvHaircutB: 3.498,
      payout: 45,
      exitPtbv: 0.50,
      downsideWeight: 25,
      severanceRmb: 550.0,
      pacfGs: [0.20, 0.20, 0.19, 0.18, 0.18],
      sboGs: [-0.35, -0.25, -0.10, 0.00, 0.03],
      sboTakes: [0.138, 0.135, 0.130, 0.128, 0.128],
      sboOpexs: [0.060, 0.042, 0.036, 0.033, 0.033],
      sboLosses: [0.085, 0.072, 0.060, 0.055, 0.055],
      pacfRoas: [0.0170, 0.0215, 0.0245, 0.0245, 0.0245],
      corpDrags: [-200.0, -160.0, -90.0, -50.0, -20.0],
      note: "Bull Case (15% wt): $524M asset mark (100% past-due FVTPL), $82M severance, SBO C-M3 1.00%→0.68% (8.5%→5.5% loss), 19% PACF growth at 2.45% RoAL (1.1% NPL), 0.50x exit."
    }
  },

  /* 32-Entry China Regulatory Explorer — Verified Statutory Citations, USD at 6.67 FX */
  regulations: [
    {
      id: "CFC Arts. 6–8", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "pos", impactLabel: "High Entry Barrier",
      rule: "$150M Minimum Capital & 50% Major Shareholder Threshold",
      summary: "Raised minimum paid-in capital for licensed Consumer Finance Companies (CFCs) from $45M to $150M and lifted the major shareholder minimum stake from 30% to 50% (requiring $75B+ sponsor assets for financial institutions).",
      luDetail: "PACF carries $750M paid-in capital (5x minimum) and is owned 70% by Lufax and 30% by Ping An Group—clearing both thresholds while keeping the 31-license club tightly protected.",
      players: ["Lufax / PACF (Licensed CFC)", "Ant CF / Zhaolian / Mashang", "QFIN / FINV / LX / XYF (No License)"]
    },
    {
      id: "CFC Arts. 15–16", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "pos", impactLabel: "Funding Edge",
      rule: "Interbank Borrowing, Bonds, ABS & Shareholder Deposits",
      summary: "Allows licensed CFCs to borrow in China's national interbank market, issue financial bonds and ABS, and accept shareholder-group deposits—channels closed to unlicensed facilitators.",
      luDetail: "In Q3 2026, Lufax SBO funding fell -80 bps YoY to 3.6% and PACF borrowed even cheaper (est. 2.4% debt cost; 2.05% of avg loans), while peers QFIN (+15 bps) and FINV (+60 bps to 4.3%) paid up. Renewed 2027–28 caps allow up to $1.50B in shareholder deposits at PACF (2.5% expected rate).",
      players: ["Lufax / PACF (2.4% Est. Debt)", "QFIN / FINV / LX (Bank-Dependent)"]
    },
    {
      id: "CFC Art. 60(4)", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "mix", impactLabel: "Guardrail",
      rule: "50% Cap on Guaranteed / Credit-Enhanced Loans",
      summary: "Caps loans backed by external guarantees or credit insurance at 50% of a CFC's total book, requiring independent underwriting.",
      luDetail: "Lufax's guarantee unit covered $1.92B of PACF loans in H1 2026 (19.6% of PACF's book; 46% of cap). If fully used, the $5.45B 2028 cap requires $10.9B+ in PACF loans under the 50% rule.",
      players: ["Lufax / PACF (20% vs 50% Cap)", "Conduit CFCs (Constrained)"]
    },
    {
      id: "CFC Art. 60(1)–(3)", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "mix", impactLabel: "Capital Anchor",
      rule: "Basel-Style 10.5% Minimum CAR & 50% Liquidity Ratio",
      summary: "Subjects licensed CFCs to bank-grade capital adequacy (10.5% min CAR), interbank borrowing capped at 100% of net capital, and liquidity ratio ≥50%.",
      luDetail: "PACF held 14.1% CAR at Jun 30, 2026 (360 bps cushion) on $1.22B total equity. Retained earnings keep CAR at roughly 12.63%–13.0% through 2031E (low of 12.63% in 2027E, reaching 13.0% by 2029E) while funding 16% growth; 2028E dividends are restricted by the owner-distributable-sources proxy and payout steps up in 2029E.",
      players: ["Lufax / PACF (14.1% CAR)", "Thinly Capitalized CFCs"]
    },
    {
      id: "CFC Art. 18", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "neu", impactLabel: "Product Scope",
      rule: "$30,000 Single-Borrower Loan Cap",
      summary: "Limits individual consumer finance loans to $30,000 per borrower (ex-mortgages), anchoring CFCs to granular small-ticket consumption credit.",
      luDetail: "PACF's average FY25 drawdown was just $1,330—driving steady 1.2%–1.3% NPL versus much larger legacy SBO tickets ($30k–$67k).",
      players: ["Lufax / PACF ($1,330 Avg Drawdown)", "All 31 Licensed CFCs"]
    },
    {
      id: "CFC Arts. 41 & 44–49", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "pos", impactLabel: "Compliance Edge",
      rule: "Independent Risk Review & Partner Whitelisting",
      summary: "Bars outsourcing core credit approval (Art. 41) and requires strict partner whitelisting, full borrower data capture, and annual audits (Arts. 44–49).",
      luDetail: "PACF combines in-house credit models, a salaried direct-sales channel, and Ping An ecosystem referrals rather than relying on external loan brokers.",
      players: ["Lufax / PACF (In-House Risk)", "Broker-Dependent CFCs"]
    },
    {
      id: "CFC Rating 2024", layer: "cfc2024", layerName: "NFRA Regulatory Rating Measures", status: "Enacted Law (Dec 2024)",
      sourceType: "Official NFRA Decree",
      sourceLabel: "NFRA Rating Measures (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1191147&itemId=861&generaltype=1",
      impact: "pos", impactLabel: "Consolidation Driver",
      rule: "5-Tier Supervisory Rating Restricting Weak CFCs",
      summary: "Grades all 31 CFCs across 7 governance, capital, risk, IT, and consumer-protection pillars. Tier-4/5 firms face balance-sheet and bond-issuance caps.",
      luDetail: "Strong capital (14.1% CAR) and low NPL (1.3%) position PACF well. Shanghai NFRA issued a minor $150k fine on Dec 8, 2026 ($9k personal) for post-loan management and disclosure gaps (0.08% of FY25 profit).",
      players: ["Top-Tier CFCs (Ant, Zhaolian, PACF)", "Bottom-Quartile CFCs"]
    },
    {
      id: "CFC Arts. 51–55", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Apr 18, 2024)",
      impact: "neu", impactLabel: "Consumer Protection",
      rule: "Annualized Rate Disclosure & Ban on Bundled Fees",
      summary: "Chapter 7 (Arts. 51–59) requires board consumer-protection oversight, prominent annualized interest-rate disclosure, complaint handling, and bans forced insurance bundling.",
      luDetail: "PACF APR dropped steadily from 19.7% (FY23) to 17.2% (FY25) and 16.4% (Q3 2026), with zero reliance on 36% grey fees.",
      players: ["Lufax / PACF (16.4% APR)", "High-APR Apps"]
    },
    {
      id: "CFC License Scarcity", layer: "cfc2024", layerName: "Lianhe Credit Rating (2026)", status: "Industry Commentary (2026)",
      sourceType: "Credit Rating Report",
      sourceLabel: "Lianhe Credit Rating 2026 CFC Report (PDF)",
      sourceUrl: "https://www.lhratings.com/uploads/file/20260928/g480c8840a4.pdf",
      impact: "pos", impactLabel: "Scarcity Value",
      rule: "No Recent Greenfield CFC License Approvals",
      summary: "Rating-agency reports note China has approved no new greenfield CFC licenses for years (31 firms; $222B total assets at YE25 per China Banking Association), pushing entrants toward M&A.",
      luDetail: "With no new greenfield CFC approvals in recent years, unlicensed peers (QFIN, FINV, LX, XYF, JFIN) cannot easily replicate PACF's interbank funding model.",
      players: ["Lufax / PACF (Scarce License)", "Unlicensed Listed Fintechs"]
    },
    {
      id: "CFC Fiscal Subsidy", layer: "cfc2024", layerName: "MOF / PBOC / NFRA Policy (2025)", status: "Active Policy (2025–2026)",
      sourceType: "Policy / 36Kr Report",
      sourceLabel: "Consumer Loan Fiscal Subsidy (36Kr)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "mix", impactLabel: "Watch Item",
      rule: "Interest Subsidy Favors State Banks & Top 4 CFCs",
      summary: "Beijing's consumer-loan interest subsidy initially covered state banks, joint-stock banks, WeBank, and the top 4 CFCs (expanded to 3A+ CFCs in 2026)—excluding regional banks and unlicensed platforms.",
      luDetail: "PACF targets near-prime salaried borrowers at 16.4% APR where state banks rarely underwrite, insulating it from direct price wars.",
      players: ["Big 6 Banks & Top 4 CFCs", "Lufax / PACF (Near-Prime)", "Unlicensed Peers (Excluded)"]
    },

    {
      id: "Doc 9 — Arts. 3–4", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "pos", impactLabel: "Major Share Tailwind",
      rule: "Bank HQ Control (Art. 3) & Public Whitelists (Art. 4)",
      summary: "Mandates bank headquarters manage loan-facilitation risk and publish partner whitelists; banks may not work with platforms outside the published list.",
      luDetail: "Triggered sharp volume collapse at unlicensed peers (QFIN -41%, FINV -67%, LX -76%, XYF -87% YoY), while Lufax's 87 partner institutions held quotas steady.",
      players: ["Lufax (87 Partners)", "QFIN / FINV / LX / XYF (Squeezed)"]
    },
    {
      id: "Doc 9 — Art. 5", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "pos", impactLabel: "Risk Alignment",
      rule: "Bank–Partner Risk Sharing & Return Monitoring",
      summary: "Requires commercial banks to structure risk-sharing partnerships, control costs, manage fee timing, and monitor risk-adjusted net returns.",
      luDetail: "Pushes banks away from weak facilitators toward capitalized institutional partners like Lufax.",
      players: ["Lufax (Aligned)", "High-Cost Facilitators"]
    },
    {
      id: "Doc 9 — Art. 6", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "pos", impactLabel: "Fee Tightening",
      rule: "All-In Cost Disclosure & Ban on Disguised Fees",
      summary: "Folds credit-enhancement fees into disclosed all-in borrower cost, bars disguised add-on fees, and cross-refers to SPC financial-trial guidance (referencing the 2017 SPC 24% judicial benchmark).",
      luDetail: "Lufax capped new loans at 24% back in Sept 2020 (SBO 20.3%, PACF 16.4%), so fee compression hit 36% bundled peers far harder.",
      players: ["Lufax (≤24% Since 2020)", "High-APR Peers (Crushed)"]
    },
    {
      id: "Doc 9 — Art. 7", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "mix", impactLabel: "Operational Friction",
      rule: "Independent Bank Approval & No Approval Floors",
      summary: "Requires partner banks to independently underwrite borrowers and bans minimum approval-rate clauses.",
      luDetail: "Adds friction to off-balance-sheet SBO facilitation while reinforcing Lufax's shift to on-balance-sheet PACF lending.",
      players: ["Lufax SBO (Moderate)", "Lufax PACF (Insulated)"]
    },
    {
      id: "Doc 9 — Art. 8", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "pos", impactLabel: "Capital Win",
      rule: "Quarterly Bank Solvency Audits of Guarantors",
      summary: "Requires banks to fold guarantee partners into unified credit limits and verify claim-paying capacity quarterly.",
      luDetail: "Lufax's guarantee unit holds $4.42B net assets across 29 provinces at just 3.2x leverage (vs 15x SME cap), easily passing bank audits.",
      players: ["Lufax Guarantee Sub (3.2x Lev)", "Small Guarantors (Cut Off)"]
    },
    {
      id: "Doc 9 — Art. 9(a)", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "neu", impactLabel: "Transparency",
      rule: "Itemized Upfront APR & Guarantee Fee Disclosure",
      summary: "Mandates clear upfront disclosure of lender, interest rate, guarantee provider, guarantee fee, and all-in annualized cost.",
      luDetail: "Matches Lufax's transparent disclosure standards and ends VIP/membership fee workarounds.",
      players: ["Lufax (Compliant)", "Grey-Market Apps"]
    },
    {
      id: "Doc 9 — Art. 9(b)", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "high", impactLabel: "SBO Drag",
      rule: "Bank Oversight of Post-Loan Collections",
      summary: "Requires banks to monitor partner collection compliance and terminate relationships after severe abuses.",
      luDetail: "Q3 collection tightening lifted SBO C-M3 from 1.0% to 1.2% (even as 30+ DPD improved to 5.5%). Lufax retains 4,056 in-house collection staff.",
      players: ["Lufax (4,056 In-House)", "Outsourced-Collection Peers"]
    },
    {
      id: "Doc 9 — Art. 10", layer: "doc9", layerName: "NFRA Notice [2025] No. 9", status: "Enacted Notice (Oct 1, 2025)",
      impact: "mix", impactLabel: "Sector-Wide Scope",
      rule: "Extends Doc 9 to Trusts, CFCs & Auto Finance",
      summary: "Applies whitelist, disclosure, and guarantee rules to trust companies, CFCs, and auto lenders—closing the >24% trust loophole.",
      luDetail: "Minimal disruption to PACF (16.4% APR) and Lufax trusts (≤24%).",
      players: ["Lufax / PACF (Low Impact)", "High-APR Trust Channels"]
    },
    {
      id: "Doc 9 — Spillover", layer: "doc9", layerName: "Doc 9 Secondary Impact", status: "Active 2026 Shock",
      sourceType: "Q2/Q3 2026 Earnings Calls",
      sourceLabel: "Lufax Q3 2026 Form 6-K (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526434692/d380551dex991.htm",
      impact: "neg", impactLabel: "Credit Contagion",
      rule: "Subprime Refinancing Freeze Hits Multi-Platform Borrowers",
      summary: "Closing >24% lenders drained refinancing liquidity from stressed borrowers, causing temporary delinquency spikes even at compliant lenders.",
      luDetail: "Drove higher legacy SBO defaults during 2026 and accelerated Lufax's Dec 29 decision to exit weak SBO regions.",
      players: ["Lufax SBO (Exiting Weak Regions)", "QFIN / FINV / LX"]
    },
    {
      id: "Doc 9 — Regional Banks", layer: "doc9", layerName: "NFRA Enforcement (2025–2026)", status: "Press-Reported Trend",
      sourceType: "Press Analysis",
      sourceLabel: "36Kr Regional Bank Retreat (Nov 2025)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "pos", impactLabel: "Share Gain",
      rule: "Small Regional Banks Exit External Facilitation",
      summary: "Following compliance fines, dozens of city and rural commercial banks halted third-party facilitation entirely.",
      luDetail: "Starves unlicensed platforms of marginal funding while PACF self-funds in the interbank market.",
      players: ["Lufax / PACF (Winner)", "Small Facilitators"]
    },

    {
      id: "Micro Art. 20", layer: "micro", layerName: "NFRA Microloan Rules [2024] No. 26", status: "Enacted Law (Dec 31, 2024)",
      impact: "neg", impactLabel: "Leverage Cap",
      rule: "5x External Leverage Limit (1x Bank + 4x Bonds/ABS)",
      summary: "Caps online microloan borrowing at 1x net assets in bank/shareholder debt plus 4x net assets in bonds/ABS.",
      luDetail: "Lufax's Heilongjiang Microfinance holds $1.50B paid-in capital, but 5x leverage is structurally weaker than PACF's ~10x CFC funding capacity.",
      players: ["Lufax Micro ($1.50B Capital)", "Microloan-Only Peers"]
    },
    {
      id: "Micro 4x LPR Guide", layer: "micro", layerName: "PBOC / NFRA Guidance (Dec 2025)", status: "Active Guidance",
      sourceType: "FY2025 Form 20-F",
      sourceLabel: "Lufax FY2025 20-F Item 3 p. 35 (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "neg", impactLabel: "Key Watch Item",
      rule: "Guides Microloan Pricing Toward ≤4x 1-Yr LPR (~12%)",
      summary: "Dec 2025 guidelines steer microloan pricing gradually toward 4x 1-year LPR (12% today). Lufax wrote down $4.2M of its microloan intangible in FY25.",
      luDetail: "QFIN's CFO expects its on-BS microloan book (35% net of total balance) to reprice toward 12% by end-2027. PACF operates under the CFC regime, separate from microloan rules.",
      players: ["Lufax PACF (CFC Regime)", "QFIN / Microloan Peers (Squeezed)"]
    },
    {
      id: "Micro Arts. 10 & 21", layer: "micro", layerName: "NFRA Microloan Rules [2024] No. 26", status: "Enacted Law (Dec 31, 2024)",
      impact: "pos", impactLabel: "Kills Shell Rentals",
      rule: "Local Operating Limit & Ban on License Renting",
      summary: "Art. 10 bans unlicensed cross-province lending; Art. 21 bans renting out microloan licenses to unlicensed apps or taking public deposits.",
      luDetail: "Closes pass-through loopholes used by unlicensed online lenders, pushing compliant demand toward national CFCs.",
      players: ["Lufax (Owned Licenses)", "Shell-Renting Apps"]
    },
    {
      id: "Guar Decree 683", layer: "micro", layerName: "State Council Decree No. 683", status: "Enacted Law (Oct 1, 2017)",
      sourceType: "State Council Decree",
      sourceLabel: "Decree No. 683 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=879941&itemId=927&generaltype=0",
      impact: "pos", impactLabel: "Leverage Headroom",
      rule: "10x Guarantee Leverage Cap (15x for SME Focus)",
      summary: "Caps financing guarantee liabilities at 10x net assets (15x for small-business specialists).",
      luDetail: "Lufax's guarantee subsidiary sits at 3.2x leverage ($4.42B net assets)—massive headroom as SBO balances wind down.",
      players: ["Lufax Guarantee Sub (3.2x vs 15x)", "Thinly Capitalized Guarantors"]
    },
    {
      id: "Guar Asset Ratio", layer: "micro", layerName: "2018 Guarantee Asset Ratio Rules", status: "Active Floor (Apr 2018)",
      sourceType: "FY2025 Form 20-F p. 116",
      sourceLabel: "Lufax FY2025 20-F p. 116 (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "high", impactLabel: "Trapped Capital",
      rule: "70% Minimum Level I + II Liquid Assets",
      summary: "Financing guarantee firms must hold at least 70% of adjusted total assets in cash, deposits, government bonds, or AAA debt.",
      luDetail: "Lufax's guarantee unit stood at 72.5% at YE25—just 250 bps above the floor—limiting immediate cash extraction from its $4.42B equity until SBO shrinks.",
      players: ["Lufax Guarantee Sub (72.5% vs 70%)"]
    },
    {
      id: "PRC Statutory Res.", layer: "micro", layerName: "PRC Company Law & Tax Rules", status: "Enacted Law",
      sourceType: "FY2025 Form 20-F Notes 40–41",
      sourceLabel: "Lufax FY2025 20-F Notes 40 & 41 (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "neg", impactLabel: "10% Dividend WHT",
      rule: "10% Statutory Profit Reserve & Dividend Withholding Tax",
      summary: "Mainland units must retain 10% of profits in statutory reserves (until 50% of registered capital) and pay 5%–10% withholding tax on offshore dividends.",
      luDetail: "Lufax paid $95M WHT in FY25 ($157M in FY24). Our model deducts ordinary 10% WHT from all shareholder dividends plus $51M WHT on the Oct 2027 CPN redemption.",
      players: ["Lufax Holding (Cayman)", "All China ADRs"]
    },

    {
      id: "GB/T Collect 2025", layer: "collect2026", layerName: "National Collection Standard", status: "Enacted Standard (Mar 2025)",
      sourceType: "SAC/NIFA Standard",
      sourceLabel: "Collection Standard (huadu.gov.cn)",
      sourceUrl: "https://www.huadu.gov.cn/gzhdjr/gkmlpt/content/10/10246/post_10246238.html",
      impact: "neg", impactLabel: "Recovery Drag",
      rule: "National Limits on Collection Calls & Timing",
      summary: "Caps contact frequency, bars late-night calls, mandates call recording, and prohibits third-party contact disclosure.",
      luDetail: "Pushes the entire industry toward judicial recovery, AI reminders, and stricter upfront underwriting.",
      players: ["All China Lenders", "Third-Party Collectors"]
    },
    {
      id: "CBA 8 Red Lines", layer: "collect2026", layerName: "China Banking Association (Jan 2026)", status: "Active Enforcement",
      sourceType: "Press Report",
      sourceLabel: "Beijing News — CBA 8 Red Lines",
      sourceUrl: "https://m.bjnews.com.cn/detail/1769846196129310.html",
      impact: "neg", impactLabel: "Tighter Collections",
      rule: "Zero Tolerance for Third-Party Harassment",
      summary: "Bans contacting borrowers' family, employers, or phone-book contacts and holds lenders liable for outsourced agencies.",
      luDetail: "Lufax's 4,056 in-house staff and judicial channels fare better than peers reliant on outsourced call centers.",
      players: ["Lufax (In-House)", "QFIN / FINV / LX"]
    },
    {
      id: "Juzi Shock (Jun 26)", layer: "collect2026", layerName: "Yingkou Police Investigation", status: "Enforcement Event (Jun 29, 2026)",
      sourceType: "Police Notice / Press",
      sourceLabel: "Sina Finance — Juzi Digital Probe",
      sourceUrl: "https://cj.sina.cn/articles/view/1761031235/68f73443001018ah4",
      impact: "high", impactLabel: "Q3 2026 Catalyst",
      rule: "Juzi Digital Probe ($19.5B Hist. Vol.) Freezes Collectors",
      summary: "A June 29 criminal probe into Juzi Digital (>36% APRs, abusive collections; $4.5B+ active balance per press) triggered a nationwide July–Sept freeze by third-party collectors. Reports note PACF dropped Juzi in April 2026.",
      luDetail: "Main driver of Q3's SBO C-M3 spike (1.0%→1.2%) and $676M quarterly credit impairments, while permanently eliminating rogue competitors.",
      players: ["Juzi Digital (Collapsed)", "QFIN / FINV / LX", "Lufax (In-House Recovery)"]
    },
    {
      id: "Mar 2026 NFRA Talks", layer: "collect2026", layerName: "NFRA Interviews (Mar 2026)", status: "Press-Reported Event",
      sourceType: "Press Report",
      sourceLabel: "Sina Finance Compliance Report",
      sourceUrl: "https://cj.sina.cn/articles/view/1761031235/68f73443001018ah4",
      impact: "pos", impactLabel: "Peer Warning",
      rule: "NFRA Summons Major High-APR Platforms",
      summary: "Press reported NFRA interviewed Fenqile (Lexin), Xinyongfei, Niwodai, and Yixianghua over fee bundling and pricing compliance.",
      luDetail: "Lufax was not summoned and proactively exited risky third-party traffic partners.",
      players: ["Lexin & Peers (Summoned)", "Lufax / PACF (Cleaner)"]
    },
    {
      id: "8-Min Marketing Rule", layer: "collect2026", layerName: "8-Ministry Notice [2026] No. 9", status: "Enacted Law (Sep 30, 2026)",
      sourceType: "Official 8-Ministry Law",
      sourceLabel: "Online Financial Marketing Measures (gov.cn)",
      sourceUrl: "https://www.gov.cn/zhengce/zhengceku/202604/content_7066927.htm",
      impact: "pos", impactLabel: "Marketing Moat",
      rule: "Bans Unlicensed Loan Ads & Checkout Prompts",
      summary: "Bars unlicensed credit marketing, KOL loan pitches, teaser rates (Art. 10), and payment-wallet checkout prompts (Art. 12).",
      luDetail: "Benefits PACF's licensed brand and direct-sales ecosystem while hurting unlicensed lead-gen brokers.",
      players: ["Lufax / PACF", "Unlicensed Lead-Gen", "Super-App Checkouts"]
    },
    {
      id: "Anti-Illegal Debt Crime", layer: "collect2026", layerName: "PRC Criminal Law Amend. XI", status: "Active Law",
      sourceType: "Criminal Law / 36Kr",
      sourceLabel: "36Kr Legal Analysis",
      sourceUrl: "https://m.36kr.com/p/3073736913842816",
      impact: "pos", impactLabel: "Contract Protection",
      rule: "Criminalizes Coercive Collection of Illegal Usurious Debt",
      summary: "Carries up to 3 years prison for intimidating borrowers over unlawful >24%–36% debts, blocking court recovery for grey lenders.",
      luDetail: "Because Lufax's loans sit under 24%, delinquent accounts remain legally enforceable via PRC courts and arbitration.",
      players: ["Lufax (Enforceable)", "36% Grey Lenders"]
    }
  ],

  glossary: [
    // --- Lufax Entities & Engines ---
    {
      id: "sbo",
      term: "SBO",
      patterns: ["SBO"],
      category: "Lufax Engine",
      title: "Small Business Owner Lending",
      plain: "Lufax's lending business that makes business loans to small business owners in China (operating under Ping An Rongyi)."
    },
    {
      id: "pacf",
      term: "PACF",
      patterns: ["PACF"],
      category: "Lufax Engine",
      title: "Ping An Consumer Finance",
      plain: "Lufax's 70%-owned consumer lending subsidiary (30% owned by Ping An Group) that holds a national Consumer Finance Company license to issue personal consumer loans."
    },
    {
      id: "cfc",
      term: "CFC",
      patterns: ["CFCs", "CFC"],
      category: "Lufax Engine",
      title: "Consumer Finance Company (Licensed)",
      plain: "A nationally licensed non-bank consumer lender regulated by China's financial regulator, allowed to issue personal loans nationwide and borrow in China's interbank market."
    },
    {
      id: "paoh",
      term: "PAOH",
      patterns: ["PAOH"],
      category: "Lufax Engine",
      title: "Ping An Overseas Holdings",
      plain: "A Hong Kong subsidiary of Ping An Group, Lufax's controlling shareholder."
    },
    {
      id: "paob",
      term: "PAOB",
      patterns: ["PAOB", "PAObank"],
      category: "Lufax Engine",
      title: "Ping An OneConnect Bank (Hong Kong)",
      plain: "A licensed digital bank in Hong Kong owned by Lufax that serves small and medium businesses."
    },
    {
      id: "puhui",
      term: "Puhui",
      patterns: ["Puhui"],
      category: "Lufax Engine",
      title: "Ping An Puhui",
      plain: "The PRC operating subsidiary of Gem Alliance, the Cayman holding company Lufax acquired in 2016; it runs the legacy small-business lending business."
    },

    // --- Shares, Valuation & Returns ---
    {
      id: "ads",
      term: "ADS",
      patterns: ["ADSs", "ADS"],
      category: "Valuation",
      title: "American Depositary Share",
      plain: "A U.S.-listed share certificate that lets investors buy stock in a foreign company in U.S. dollars. Each ADS bundles a fixed number of underlying home-market shares."
    },
    {
      id: "adr",
      term: "ADR",
      patterns: ["ADRs", "ADR"],
      category: "Valuation",
      title: "American Depositary Receipt",
      plain: "Another name for an ADS — the U.S. bank program that holds a foreign company's home-market shares and handles currency conversion and dividend payouts for U.S. investors."
    },
    {
      id: "tbv",
      term: "TBV",
      patterns: ["TBV"],
      category: "Valuation",
      title: "Tangible Book Value",
      plain: "Shareholders' equity minus goodwill and other intangible assets. It normally still includes deferred tax assets; the site's separate full write-off case is a stress, not standard tangible book."
    },
    {
      id: "ptbv",
      term: "P/TBV",
      patterns: ["P/TBV", "P / TBV"],
      category: "Valuation",
      title: "Price-to-Tangible-Book Ratio",
      plain: "A company's share price divided by its tangible book value per share. A ratio below 1.0x means the market values the company below its net tangible assets."
    },
    {
      id: "pb",
      term: "P/B",
      patterns: ["P/B"],
      category: "Valuation",
      title: "Price-to-Book Ratio",
      plain: "A company's share price divided by its total reported shareholders' equity per share, including goodwill and intangible assets."
    },
    {
      id: "pe",
      term: "P/E",
      patterns: ["P/E"],
      category: "Valuation",
      title: "Price-to-Earnings Ratio",
      plain: "How many dollars investors pay for each dollar of a company's annual net profit (share price divided by earnings per share)."
    },
    {
      id: "irr",
      term: "IRR",
      patterns: ["IRR"],
      category: "Valuation",
      title: "Internal Rate of Return",
      plain: "The average yearly compounded percentage return on an investment, counting both cash dividends received and the final sale price."
    },
    {
      id: "moic",
      term: "MOIC",
      patterns: ["MOIC"],
      category: "Valuation",
      title: "Multiple on Invested Capital",
      plain: "Total cash returned (dividends plus final value) divided by the cash invested. For example, 2.0x means doubling the original investment."
    },
    {
      id: "roe",
      term: "ROE",
      patterns: ["ROE"],
      category: "Valuation",
      title: "Return on Equity",
      plain: "Annual net profit divided by shareholders' equity — measuring how much profit a business earns for every dollar of owners' capital."
    },
    {
      id: "rotce",
      term: "ROTCE",
      patterns: ["ROTCE"],
      category: "Valuation",
      title: "Return on Tangible Common Equity",
      plain: "Annual net profit divided by tangible common equity (shareholders' equity minus goodwill and intangible assets)."
    },
    {
      id: "roal",
      term: "RoAL",
      patterns: ["RoAL"],
      category: "Valuation",
      title: "Return on Average Loans",
      plain: "Annual net profit divided by the average size of a lender's loan portfolio — showing how much net profit is earned per dollar of loans."
    },
    {
      id: "cagr",
      term: "CAGR",
      patterns: ["CAGR"],
      category: "Valuation",
      title: "Compound Annual Growth Rate",
      plain: "The steady yearly growth rate that moves a number from its starting value to its ending value over a multi-year period."
    },
    {
      id: "coe",
      term: "CoE",
      patterns: ["CoE"],
      category: "Valuation",
      title: "Cost of Equity",
      plain: "The minimum annual return investors expect for taking on the risk of owning a company's shares."
    },
    {
      id: "bps",
      term: "bps",
      patterns: ["bps"],
      category: "Valuation",
      title: "Basis Points",
      plain: "One hundredth of a percentage point (0.01%). For example, 100 bps equals 1.00%, and 60 bps equals 0.60%."
    },

    // --- Financials, Cash Flow & Taxes ---
    {
      id: "pl",
      term: "P&L",
      patterns: ["P&L"],
      category: "Accounting & Tax",
      title: "Profit & Loss Statement (Income Statement)",
      plain: "A financial statement showing revenue earned, costs and expenses deducted, and the resulting profit or loss over a period."
    },
    {
      id: "opex",
      term: "OpEx",
      patterns: ["OpEx"],
      category: "Accounting & Tax",
      title: "Operating Expenses",
      plain: "Day-to-day costs of running the business — such as salaries, rent, technology, and servicing — excluding bad-loan charges and interest expense."
    },
    {
      id: "sm",
      term: "S&M",
      patterns: ["S&M"],
      category: "Accounting & Tax",
      title: "Sales & Marketing Expenses",
      plain: "Costs spent finding and signing up customers, including sales-team pay, commissions, and advertising."
    },
    {
      id: "ppop",
      term: "PPOP",
      patterns: ["PPOP"],
      category: "Accounting & Tax",
      title: "Pre-Provision Operating Profit",
      plain: "A lender's operating profit before subtracting bad-loan loss provisions and income taxes."
    },
    {
      id: "ni",
      term: "NI",
      patterns: ["NI"],
      category: "Accounting & Tax",
      title: "Net Income",
      plain: "Bottom-line profit left after all expenses, credit losses, interest costs, and income taxes are subtracted from revenue."
    },
    {
      id: "nci",
      term: "NCI",
      patterns: ["NCI"],
      category: "Accounting & Tax",
      title: "Non-Controlling Interest (Minority Interest)",
      plain: "The share of a subsidiary's profit and equity owned by outside partners rather than the parent company's shareholders."
    },
    {
      id: "dta",
      term: "DTA",
      patterns: ["DTA"],
      category: "Accounting & Tax",
      title: "Deferred Tax Asset",
      plain: "An IAS 12 balance-sheet asset for future tax savings from deductible temporary differences or tax losses, recognized only when it is probable that future taxable profit will be available to use it. Standard tangible book includes DTA; the site's full write-off case is a separate stress."
    },
    {
      id: "ias12",
      term: "IAS 12",
      patterns: ["IAS 12"],
      category: "Accounting & Tax",
      title: "International Accounting Standard 12 (Income Taxes)",
      plain: "The global accounting rule for income taxes. It requires companies to reduce deferred tax assets if future taxable profit is not sufficient to use them."
    },
    {
      id: "wht",
      term: "WHT",
      patterns: ["WHT"],
      category: "Accounting & Tax",
      title: "Withholding Tax",
      plain: "A tax deducted at the source when dividends or certain payments are sent across borders — for example, from a mainland Chinese subsidiary to an offshore parent."
    },
    {
      id: "vat",
      term: "VAT",
      patterns: ["VAT"],
      category: "Accounting & Tax",
      title: "Value-Added Tax",
      plain: "A consumption-style tax charged on goods and services, including financial interest and loan service fees in China."
    },
    {
      id: "cac",
      term: "CAC",
      patterns: ["CAC"],
      category: "Accounting & Tax",
      title: "Customer Acquisition Cost",
      plain: "The fee or marketing cost paid to bring in a new customer or borrower."
    },
    {
      id: "gaap",
      term: "GAAP",
      patterns: ["GAAP"],
      category: "Accounting & Tax",
      title: "Generally Accepted Accounting Principles",
      plain: "Standard official accounting rules used to prepare headline financial statements, as opposed to adjusted or cash-only figures."
    },
    {
      id: "fx",
      term: "FX",
      patterns: ["FX"],
      category: "Accounting & Tax",
      title: "Foreign Exchange Rate",
      plain: "The rate used to convert one currency into another (such as Chinese yuan into U.S. dollars)."
    },
    {
      id: "yoy",
      term: "YoY",
      patterns: ["YoY"],
      category: "Accounting & Tax",
      title: "Year-over-Year",
      plain: "A comparison between one period and the same period one year earlier (for example, Q3 2026 versus Q3 2025)."
    },
    {
      id: "qoq",
      term: "QoQ",
      patterns: ["QoQ"],
      category: "Accounting & Tax",
      title: "Quarter-over-Quarter",
      plain: "A comparison between one quarter and the quarter immediately before it (for example, Q3 2026 versus Q2 2026)."
    },
    {
      id: "gw",
      term: "GW",
      patterns: ["GW"],
      category: "Accounting & Tax",
      title: "Goodwill",
      plain: "An intangible balance-sheet item recorded when a company buys another business for more than the value of its net tangible assets."
    },
    {
      id: "fi",
      term: "FI",
      patterns: ["FI"],
      category: "Accounting & Tax",
      title: "Financial Institutions (Reporting Group)",
      plain: "Short for 'financial institutions' — in financial reporting, a label for regulated lending entities grouped together in segment disclosures."
    },

    // --- Lending, Credit & IFRS 9 ---
    {
      id: "ifrs9",
      term: "IFRS 9",
      patterns: ["IFRS 9"],
      category: "Credit & IFRS 9",
      title: "International Financial Reporting Standard 9",
      plain: "The international accounting standard for loans and financial instruments. It requires lenders to book reserves for expected future loan losses upfront rather than waiting for defaults."
    },
    {
      id: "ecl",
      term: "ECL",
      patterns: ["ECL"],
      category: "Credit & IFRS 9",
      title: "Expected Credit Loss (Loan-Loss Reserve)",
      plain: "A reserve set aside on the balance sheet to cover the estimated future losses on loans and guarantees that may go unpaid."
    },
    {
      id: "stage1",
      term: "Stage 1",
      patterns: ["Stage 1"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 1 (Performing Loans)",
      plain: "Loans that are up to date with no major jump in default risk. Lenders reserve for possible defaults over the next 12 months."
    },
    {
      id: "stage2",
      term: "Stage 2",
      patterns: ["Stage 2"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 2 (Elevated-Risk Loans)",
      plain: "Loans showing early signs of higher credit risk (not yet formally defaulted). Lenders must reserve expected losses over the entire remaining life of the loan."
    },
    {
      id: "stage3",
      term: "Stage 3",
      patterns: ["Stage 3"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 3 (Credit-Impaired / Defaulted)",
      plain: "Loans that are seriously overdue (typically 90+ days past due) or considered defaulted, with lifetime expected losses reserved."
    },
    {
      id: "sicr",
      term: "SICR",
      patterns: ["SICR"],
      category: "Credit & IFRS 9",
      title: "Significant Increase in Credit Risk",
      plain: "The IFRS 9 threshold that moves a loan from Stage 1 (12-month loss reserve) to Stage 2 (full lifetime loss reserve)."
    },
    {
      id: "dpd",
      term: "DPD",
      patterns: ["90+ DPD", "30+ DPD", "80 DPD", "1+ DPD", "1–89 DPD", "1–79 DPD", "0 DPD", "DPD"],
      category: "Credit & IFRS 9",
      title: "Days Past Due",
      plain: "The number of calendar days a scheduled loan payment is overdue. '0 DPD' means on time; '90+ DPD' means more than three months late."
    },
    {
      id: "cm3",
      term: "C-M3",
      patterns: ["C-M3"],
      category: "Credit & IFRS 9",
      title: "Current-to-Month-3 Roll Rate",
      plain: "A monthly tracking measure showing what percentage of on-time loans slip past due and eventually become three months (90 days) overdue."
    },
    {
      id: "npl",
      term: "NPL",
      patterns: ["NPL"],
      category: "Credit & IFRS 9",
      title: "Non-Performing Loan Ratio",
      plain: "The share of active loans that are seriously overdue (typically 91+ days late) or restructured and have not yet been written off."
    },
    {
      id: "netco",
      term: "Net CO",
      patterns: ["Net CO"],
      category: "Credit & IFRS 9",
      title: "Net Charge-Offs",
      plain: "Loans written off as uncollectible minus any cash later recovered from overdue borrowers. It reflects actual realized loan losses."
    },
    {
      id: "onbs",
      term: "On-BS",
      patterns: ["On-BS", "on-BS"],
      category: "Credit & IFRS 9",
      title: "On-Balance-Sheet Loans",
      plain: "Loans funded with the lender's own money or borrowed debt that sit directly as assets on its balance sheet."
    },
    {
      id: "offbs",
      term: "Off-BS",
      patterns: ["Off-BS", "off-BS"],
      category: "Credit & IFRS 9",
      title: "Off-Balance-Sheet Loans",
      plain: "Loans funded by a partner bank rather than sitting directly on the platform's balance sheet, though the platform may still service or guarantee them."
    },
    {
      id: "apr",
      term: "APR",
      patterns: ["APRs", "APR"],
      category: "Credit & IFRS 9",
      title: "Annual Percentage Rate",
      plain: "The total yearly borrowing cost expressed as a percentage, combining interest with mandatory loan fees."
    },
    {
      id: "lpr",
      term: "LPR",
      patterns: ["LPR"],
      category: "Credit & IFRS 9",
      title: "China Loan Prime Rate",
      plain: "China's main benchmark bank lending rate, set monthly. Regulators often reference multiples of the 1-year LPR (such as '4x LPR') for interest-rate rules."
    },
    {
      id: "car",
      term: "CAR",
      patterns: ["CAR"],
      category: "Credit & IFRS 9",
      title: "Capital Adequacy Ratio",
      plain: "A regulatory safety measure comparing a licensed lender's capital cushion to its risk-weighted loans and assets."
    },
    {
      id: "tier2",
      term: "Tier-2",
      patterns: ["Tier-2"],
      category: "Credit & IFRS 9",
      title: "Tier-2 Supplementary Capital",
      plain: "Secondary loss-absorbing capital (such as subordinated bonds or eligible excess loan-loss reserves) that counts toward regulatory capital ratios."
    },
    {
      id: "abs",
      term: "ABS",
      patterns: ["ABS"],
      category: "Credit & IFRS 9",
      title: "Asset-Backed Securities",
      plain: "Bonds backed by a pool of loans. Lenders sell them to institutional investors to raise funding cash."
    },
    {
      id: "fvtpl",
      term: "FVTPL",
      patterns: ["FVTPL"],
      category: "Credit & IFRS 9",
      title: "Fair Value Through Profit or Loss",
      plain: "An accounting category for investments re-valued each reporting period, with value gains or losses flowing directly through the income statement."
    },
    {
      id: "level3",
      term: "Level 3",
      patterns: ["Level 3"],
      category: "Credit & IFRS 9",
      title: "Level 3 Assets",
      plain: "Illiquid investments with no active market price, meaning their balance-sheet value is estimated using internal valuation models and assumptions."
    },
    {
      id: "repo",
      term: "Repo",
      patterns: ["Repo", "repo"],
      category: "Credit & IFRS 9",
      title: "Repurchase Agreement",
      plain: "A short-term collateralized loan where a firm borrows cash by pledging bonds or investments, agreeing to buy them back later."
    },

    // --- Governance, Filings & China Rules ---
    {
      id: "6k",
      term: "6-K",
      patterns: ["6-Ks", "6-K"],
      category: "Regulation & Governance",
      title: "Form 6-K",
      plain: "The SEC filing foreign companies listed in the U.S. use to announce earnings, shareholder votes, and major updates between annual reports."
    },
    {
      id: "20f",
      term: "20-F",
      patterns: ["20-F"],
      category: "Regulation & Governance",
      title: "Form 20-F",
      plain: "The annual SEC report for foreign companies listed in the U.S. — equivalent to a U.S. company's Form 10-K — with audited financial statements and footnotes."
    },
    {
      id: "13da",
      term: "13D/A",
      patterns: ["13D/A"],
      category: "Regulation & Governance",
      title: "Schedule 13D Amendment",
      plain: "A U.S. filing update required when a shareholder owning more than 5% of a company changes its stake or related agreements."
    },
    {
      id: "egm",
      term: "EGM",
      patterns: ["EGM"],
      category: "Regulation & Governance",
      title: "Extraordinary General Meeting",
      plain: "A special shareholder vote held outside the regular annual meeting to decide on major proposals or contracts."
    },
    {
      id: "cct",
      term: "CCT",
      patterns: ["CCT"],
      category: "Regulation & Governance",
      title: "Continuing Connected Transaction",
      plain: "Ongoing business agreements between a listed company and its controlling shareholder or affiliates, which often require independent shareholder approval under Hong Kong rules."
    },
    {
      id: "cpn",
      term: "CPN",
      patterns: ["CPN"],
      category: "Regulation & Governance",
      title: "Convertible Promissory Note",
      plain: "A debt note that is repaid in cash at maturity or can be converted into company shares at a preset price."
    },
    {
      id: "icfr",
      term: "ICFR",
      patterns: ["ICFR"],
      category: "Regulation & Governance",
      title: "Internal Control over Financial Reporting",
      plain: "The internal checks and procedures a company uses to prevent errors or unauthorized activity in its financial statements."
    },
    {
      id: "ineds",
      term: "INEDs",
      patterns: ["INEDs", "INED"],
      category: "Regulation & Governance",
      title: "Independent Non-Executive Directors",
      plain: "Outside board members who are not company executives and have no material conflicts, meant to oversee management independently."
    },
    {
      id: "cro",
      term: "CRO",
      patterns: ["CRO"],
      category: "Regulation & Governance",
      title: "Chief Risk Officer",
      plain: "The senior executive responsible for overseeing lending standards, underwriting models, and credit risk management."
    },
    {
      id: "psus",
      term: "PSUs",
      patterns: ["PSUs", "PSU"],
      category: "Regulation & Governance",
      title: "Performance Share Units",
      plain: "Shares awarded to employees that vest only if specific performance or service conditions are met."
    },
    {
      id: "nfra",
      term: "NFRA",
      patterns: ["NFRA"],
      category: "Regulation & Governance",
      title: "National Financial Regulatory Administration",
      plain: "China's main federal banking, insurance, and non-bank lending regulator."
    },
    {
      id: "pboc",
      term: "PBOC",
      patterns: ["PBOC"],
      category: "Regulation & Governance",
      title: "People's Bank of China",
      plain: "China's central bank — equivalent to the U.S. Federal Reserve — responsible for monetary policy and benchmark interest rates."
    },
    {
      id: "sfc",
      term: "SFC",
      patterns: ["SFC"],
      category: "Regulation & Governance",
      title: "Securities and Futures Commission (Hong Kong)",
      plain: "Hong Kong's main securities market regulator, which oversees trading conduct and corporate takeovers."
    },
    {
      id: "rule210",
      term: "Rule 2.10",
      patterns: ["Rule 2.10"],
      category: "Regulation & Governance",
      title: "Hong Kong Takeovers Code Rule 2.10",
      plain: "A takeover protection rule for schemes of arrangement: no more than 10% of independent (disinterested) shares may vote against the privatization."
    },
    {
      id: "doc9",
      term: "Doc 9",
      patterns: ["Doc 9"],
      category: "Regulation & Governance",
      title: "NFRA Loan Facilitation Notice [2025] No. 9",
      plain: "China's 2025 regulation governing how banks partner with online loan-facilitation platforms, requiring bank whitelists, risk controls, and clear fee disclosure."
    },
    {
      id: "kol",
      term: "KOL",
      patterns: ["KOL"],
      category: "Regulation & Governance",
      title: "Key Opinion Leader",
      plain: "A social-media influencer or well-known commentator paid to promote products or services online."
    }
  ]
};
