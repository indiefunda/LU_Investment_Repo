/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Research Dataset
   - Updated: December 30, 2026 | Reference Price: $7.22/ADS (Dec 28 close)
   - Spot FX: 6.67 CNY/USD (Dec 30, 2026) | ADS Ratio: 1 ADS = 20 ordinary shares
   - Shares: 1,733.388M ordinary (86.6694M ADSs, Dec 22, 2026 EGM 6-K)
   - Internal financial anchors are stored in RMB for exact filing tie-out;
     all reader-facing UI labels, charts, tables, and notes display USD at 6.67.
   ========================================================================== */

window.LU_DATA = {
  meta: {
    valuationDate: "2026-12-30",
    marketPriceDate: "2026-12-28",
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
    q3PastDueFvtplRmb: 3498.0,
    q3Lvl3FvtplRmb: 5235.559,
    q3TbvOwnersRmb: 67468.018,

    // Dec 29, 2026 Form 6-K Profit Warning — Q4 2026 Midpoint Bridge (RMB Millions)
    q4DtaWritedownMidRmb: 5500.0,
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
    paohCpnWhtRmb: 338.8 // $50.8M (10% of $508.0M CPN at 6.67 FX)
  },

  stateWeights: { downside: 0.25, bear: 0.25, base: 0.35, bull: 0.15 },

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
    { label: "Base Start\n(-PD FVTPL -Half DTA)", usdB: 8.44, usdAds: 97.34, color: "#0891B2" },
    { label: "Hard TBV\n(Zero DTA)", usdB: 8.27, usdAds: 95.43, color: "#D97706" },
    { label: "Pre-Tax Stress\n(-10% SBO & Sev.)", usdB: 6.73, usdAds: 77.64, color: "#EA580C" },
    { label: "Severe Stress TBV\n(-10% Tax Overlay)", usdB: 6.06, usdAds: 69.88, color: "#B91C1C" },
    { label: "Stock Price\n(Dec 28 Close)", usdB: 0.63, usdAds: 7.22, color: "#047857" }
  ],

  ifrsCoverage: {
    labels: ["YE 2023", "YE 2024", "YE 2025\n(1+ DPD SICR)", "Jun 30, 2026"],
    onBsBlended: [5.31, 7.12, 9.96, 10.51],
    offBsGuar:   [7.62, 6.20, 8.37, 9.24],
    stage2OnBs:  [40.94, 61.98, 74.31, 80.11],
    stage3OnBs:  [94.46, 80.42, 80.86, 82.24]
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

  /* Downside Credit (+60 bps) & Zero-DTA Stress Check Config (outside state weights) */
  normalizedTriangulation: {
    label: "Downside Credit & Zero-DTA Stress Checks",
    unweighted: true,
    creditAddonBps: 60,
    coePct: 14.0,
    terminalGrowthPct: 1.0,
    dqAnchors: {
      sbo: { dpd30Pct: 5.0, dpd90Pct: 3.0, m3FlowPct: 0.9 },
      pacf: { nplPct: 1.5 }
    }
  },

  /* 2031 Dual-Engine Presets (IFRS 9 runoff-consistent sboLosses; strictly monotonic Bull < Base < Bear < Downside) */
  presets: {
    downside: {
      label: "Distressed Lowball",
      pacfCagr: 0.0,
      pacfRoa: 1.00,
      sboLoss: 16.0,
      tbvHaircutB: 12.5,
      payout: 0,
      exitPtbv: 0.15,
      downsideProb: 25,
      severanceRmb: 1400.0,
      pacfGs: [0.00, 0.00, 0.00, 0.00, 0.00],
      sboGs: [-0.40, -0.35, -0.25, -0.15, -0.10],
      sboTakes: [0.136, 0.130, 0.125, 0.120, 0.120],
      sboOpexs: [0.072, 0.065, 0.058, 0.052, 0.050],
      sboLosses: [0.145, 0.150, 0.155, 0.158, 0.160],
      pacfRoas: [0.010, 0.010, 0.010, 0.010, 0.010],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "25% weight. Extra $1.87B Day-1 mark + $210M severance; SBO losses worsen 14.5%→16.0%; PACF flat at 1.0% RoAL; $0 dividends; 0.15x exit."
    },
    bear: {
      label: "Bear Case",
      pacfCagr: 10.0,
      pacfRoa: 1.60,
      sboLoss: 8.5,
      tbvHaircutB: 9.1,
      payout: 20,
      exitPtbv: 0.20,
      downsideProb: 25,
      severanceRmb: 1100.0,
      pacfGs: [0.10, 0.10, 0.10, 0.10, 0.10],
      sboGs: [-0.38, -0.35, -0.30, -0.25, -0.20],
      sboTakes: [0.138, 0.132, 0.128, 0.125, 0.125],
      sboOpexs: [0.068, 0.055, 0.048, 0.044, 0.042],
      sboLosses: [0.115, 0.105, 0.095, 0.090, 0.085],
      pacfRoas: [0.0125, 0.0145, 0.0160, 0.0160, 0.0160],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "25% weight. Extra $1.36B mark + $165M severance; SBO shrinks to $2.3B (P&L losses 11.5%→8.5%); PACF grows 10% at 1.6% RoAL; 0.20x exit."
    },
    base: {
      label: "Base Case",
      pacfCagr: 16.0,
      pacfRoa: 2.00,
      sboLoss: 6.5,
      tbvHaircutB: 4.5,
      payout: 35,
      exitPtbv: 0.35,
      downsideProb: 25,
      severanceRmb: 700.0,
      pacfGs: [0.17, 0.17, 0.16, 0.15, 0.15],
      sboGs: [-0.35, -0.30, -0.20, -0.10, 0.00],
      sboTakes: [0.138, 0.135, 0.130, 0.125, 0.125],
      sboOpexs: [0.065, 0.045, 0.038, 0.035, 0.035],
      sboLosses: [0.095, 0.085, 0.075, 0.068, 0.065],
      pacfRoas: [0.0155, 0.0180, 0.0200, 0.0200, 0.0200],
      corpDrags: [-240.0, -210.0, -130.0, -80.0, -40.0],
      note: "35% weight. $675M Day-1 mark + $105M severance; SBO shrinks -35% in 2027E with 9.5% P&L loss (absorbing $776M existing ECL); lean 3.5% SBO OpEx & $23.2B PACF (84% mix, 2.0% RoAL) by 2031E; 0.35x exit."
    },
    bull: {
      label: "Bull Case",
      pacfCagr: 19.0,
      pacfRoa: 2.45,
      sboLoss: 5.5,
      tbvHaircutB: 3.5,
      payout: 45,
      exitPtbv: 0.50,
      downsideProb: 25,
      severanceRmb: 550.0,
      pacfGs: [0.20, 0.20, 0.19, 0.18, 0.18],
      sboGs: [-0.35, -0.25, -0.10, 0.00, 0.03],
      sboTakes: [0.138, 0.135, 0.130, 0.128, 0.128],
      sboOpexs: [0.060, 0.042, 0.036, 0.033, 0.033],
      sboLosses: [0.075, 0.070, 0.060, 0.055, 0.055],
      pacfRoas: [0.0190, 0.0220, 0.0245, 0.0245, 0.0245],
      corpDrags: [-200.0, -160.0, -90.0, -50.0, -20.0],
      note: "15% weight. $525M Day-1 mark + $82M severance; clean SBO exit to $6.2B core at 5.5% loss; PACF scales to $26.4B at 2.45% RoAL; 0.50x exit."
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
      luDetail: "PACF held 14.1% CAR at Jun 30, 2026 (360 bps cushion) on $1.22B total equity. Retained earnings keep CAR at 12.9%–13.0% through 2031E while funding 16% growth and dividends from 2029E.",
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
      luDetail: "Market commentary rather than a statutory ban, but underscores why peers QFIN, FINV, LX, and XYF cannot easily copy PACF's interbank balance-sheet model.",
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
      summary: "Mandates bank headquarters manage loan-facilitation risk and publish partner whitelists; banks may not work with unlisted platforms.",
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
      summary: "Folds credit-enhancement fees into disclosed all-in borrower cost, bars disguised add-on fees, and cross-refers to SPC financial-trial guidance (the 24% judicial reference sits in the 2017 SPC opinion, not inside Doc 9 itself).",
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
      plain: "Lufax's older, shrinking business that makes larger loans to small business owners — often through offline sales teams across China.",
      context: "Lufax is exiting unprofitable SBO regions and shrinking this book from $14.48B (Q3 2026) toward $4.46B by 2031E."
    },
    {
      id: "pacf",
      term: "PACF",
      patterns: ["PACF"],
      category: "Lufax Engine",
      title: "Ping An Consumer Finance",
      plain: "Lufax's fast-growing, profitable consumer lending unit that makes small personal loans online across China using a scarce national banking-style license.",
      context: "Lufax owns 70% (Ping An owns 30%). PACF already drives 68% of new loans, and its $854M book value exceeds Lufax's entire $626M market cap."
    },
    {
      id: "cfc",
      term: "CFC",
      patterns: ["CFCs", "CFC"],
      category: "Lufax Engine",
      title: "Consumer Finance Company (Licensed)",
      plain: "A special national lending license issued by China's banking regulator. Only 31 exist nationwide, letting holders borrow cheaply from big banks like a regulated financial institution.",
      context: "Unlicensed online loan apps lack a CFC license, which is why they saw funding costs jump while PACF borrows at an estimated ~2.4% debt cost."
    },
    {
      id: "paoh",
      term: "PAOH",
      patterns: ["PAOH"],
      category: "Lufax Engine",
      title: "Ping An Overseas Holdings",
      plain: "A Hong Kong subsidiary of Ping An Group (China's insurance giant and Lufax's controlling shareholder) that holds Lufax shares and convertible bonds.",
      context: "PAOH holds Lufax's last $508M convertible note maturing Oct 8, 2027 (convertible only if the stock hits $46.40/ADS)."
    },
    {
      id: "paob",
      term: "PAOB",
      patterns: ["PAOB", "PAObank"],
      category: "Lufax Engine",
      title: "Ping An OneConnect Bank (Hong Kong)",
      plain: "A licensed digital bank in Hong Kong owned by Lufax that focuses on serving small and medium businesses.",
      context: "Small relative to Lufax's mainland lending books; corporate/PAOB drag eases from -$87M in 2027E to -$6M by 2031E in the Base Case."
    },
    {
      id: "puhui",
      term: "Puhui",
      patterns: ["Puhui"],
      category: "Lufax Engine",
      title: "Ping An Puhui (Legacy SBO Brand)",
      plain: "The operating subsidiary acquired by Lufax in 2016 that runs its traditional small-business loan business (also called Ping An Rongyi).",
      context: "Most of the $1.42B non-cash goodwill and trademark write-down announced on Dec 29, 2026 came from scaling down Puhui."
    },

    // --- Shares, Valuation & Returns ---
    {
      id: "ads",
      term: "ADS",
      patterns: ["ADSs", "ADS"],
      category: "Valuation",
      title: "American Depositary Share",
      plain: "A U.S.-listed stock certificate that lets investors buy shares of a foreign company in dollars on the NYSE. One certificate bundles multiple underlying ordinary shares.",
      context: "For Lufax (ticker LU), 1 ADS represents 20 ordinary shares traded in Hong Kong (6623.HK), with 86.67M ADSs outstanding."
    },
    {
      id: "adr",
      term: "ADR",
      patterns: ["ADRs", "ADR"],
      category: "Valuation",
      title: "American Depositary Receipt",
      plain: "Another name for an ADS — the U.S. bank program that holds a foreign company's home-market shares and handles currency conversion and dividend payouts for U.S. investors.",
      context: "The depositary bank charges a small annual fee ($0.05/ADS) deducted directly from cash dividends paid to LU shareholders."
    },
    {
      id: "tbv",
      term: "TBV",
      patterns: ["TBV"],
      category: "Valuation",
      title: "Tangible Book Value",
      plain: "What a company's owners would theoretically have left after paying all debts and throwing away 'non-physical' accounting items like goodwill and trademarks.",
      context: "After the Dec 29 reset, Lufax's YE26E TBV is $9.11B ($105.12/ADS) — roughly 14.6x its $7.22 stock price."
    },
    {
      id: "ptbv",
      term: "P/TBV",
      patterns: ["P/TBV", "P / TBV"],
      category: "Valuation",
      title: "Price-to-Tangible-Book Ratio",
      plain: "Stock price divided by tangible book value per share. Below 1.0x means you are buying the company's hard net assets for less than 100 cents on the dollar.",
      context: "Lufax trades at just 0.069x TBV (~7 cents on the dollar); our 2031 Base Case assumes it re-rates to a still-modest 0.35x."
    },
    {
      id: "pb",
      term: "P/B",
      patterns: ["P/B"],
      category: "Valuation",
      title: "Price-to-Book Ratio",
      plain: "Stock price divided by total reported shareholders' equity per share (including goodwill and intangible assets).",
      context: "Post-reset, Lufax's reported book value is $106.09/ADS — putting the $7.22 stock at 0.068x P/B."
    },
    {
      id: "pe",
      term: "P/E",
      patterns: ["P/E"],
      category: "Valuation",
      title: "Price-to-Earnings Ratio",
      plain: "How many dollars investors pay for every $1 of annual net profit. Lower numbers generally mean a cheaper stock relative to its earnings.",
      context: "Our 2031 Base target of $37.28/ADS equals just 6.6x projected 2031 earnings ($493M)."
    },
    {
      id: "irr",
      term: "IRR",
      patterns: ["IRR"],
      category: "Valuation",
      title: "Internal Rate of Return",
      plain: "Your average yearly compounded return (like an annual interest rate) including both stock price changes and cash dividends received along the way.",
      context: "The Base Case projects a +45.2% annual IRR from $7.22; the 4-state probability-weighted expected IRR is +36.3%."
    },
    {
      id: "moic",
      term: "MOIC",
      patterns: ["MOIC"],
      category: "Valuation",
      title: "Multiple on Invested Capital",
      plain: "Total cash you get back (final share value plus all dividends) divided by the cash you put in. 2.0x means you doubled your money; 5.0x means five times back.",
      context: "Base Case delivers 5.92x ($59,200 per $10,000 invested); the probability-weighted average across all 4 states is 4.43x."
    },
    {
      id: "roe",
      term: "ROE",
      patterns: ["ROE"],
      category: "Valuation",
      title: "Return on Equity",
      plain: "Annual net profit divided by shareholders' equity — showing how much profit a lender earns on every $100 of its own capital.",
      context: "PACF earned a strong 17.8% standalone ROE in FY25; consolidated Lufax recovers to 5.3% ROE by 2031E in the Base Case."
    },
    {
      id: "rotce",
      term: "ROTCE",
      patterns: ["ROTCE"],
      category: "Valuation",
      title: "Return on Tangible Common Equity",
      plain: "Same as ROE, but strips out goodwill and intangible assets from equity so you measure profit against hard capital only.",
      context: "In our downside stress checks (+60 bps credit / zero DTA), Lufax's 2031E ROTCE lands near 4.5%–4.6%."
    },
    {
      id: "roal",
      term: "RoAL",
      patterns: ["RoAL"],
      category: "Valuation",
      title: "Return on Average Loans",
      plain: "Annual net profit divided by the average size of the loan book — showing how many pennies a lender keeps per $1 of loans after paying funding, costs, losses, and tax.",
      context: "PACF earned 2.18% RoAL in FY25 (~$2.18 profit per $100 lent); our model conservatively uses 2.00% long-term."
    },
    {
      id: "cagr",
      term: "CAGR",
      patterns: ["CAGR"],
      category: "Valuation",
      title: "Compound Annual Growth Rate",
      plain: "The steady year-over-year growth rate that would take a number from its starting size to its ending size over several years.",
      context: "Our Base Case assumes PACF's loan book grows at a 16.0% CAGR from 2026 to 2031 ($10.57B Q3 2026 to $23.2B)."
    },
    {
      id: "coe",
      term: "CoE",
      patterns: ["CoE"],
      category: "Valuation",
      title: "Cost of Equity",
      plain: "The minimum yearly return stock investors demand to take on the risk of owning a company — used to decide what price/book multiple a bank deserves.",
      context: "We use a conservative 14% CoE for our downside stress checks (far above typical U.S. banks, reflecting China/governance risk)."
    },
    {
      id: "bps",
      term: "bps",
      patterns: ["bps"],
      category: "Valuation",
      title: "Basis Points (0.01% Each)",
      plain: "Finance shorthand for hundredths of a percent. 100 bps equals 1.00%, so +60 bps means +0.60% and -80 bps means -0.80%.",
      context: "Used for rate moves — for example, FINV China's funding cost jumped +60 bps (+0.60%) in Q3 2026 while Lufax SBO dropped -80 bps YoY."
    },

    // --- Financials, Cash Flow & Taxes ---
    {
      id: "pl",
      term: "P&L",
      patterns: ["P&L"],
      category: "Accounting & Tax",
      title: "Profit & Loss Statement (Income Statement)",
      plain: "The report card showing revenue coming in, expenses and bad-loan charges going out, and the resulting profit or loss over a quarter or year.",
      context: "Crucial for Lufax because large non-cash write-downs can push the P&L deeply negative even when tangible cash equity is barely changed."
    },
    {
      id: "opex",
      term: "OpEx",
      patterns: ["OpEx"],
      category: "Accounting & Tax",
      title: "Operating Expenses",
      plain: "Day-to-day running costs such as staff salaries, office rent, tech systems, and customer servicing — excluding bad-loan losses and interest paid on debt.",
      context: "Payroll was 60% of Lufax's FY25 OpEx ($970M). Exiting SBO regions cuts SBO OpEx from $730M (2027E) to $156M (2031E)."
    },
    {
      id: "sm",
      term: "S&M",
      patterns: ["S&M"],
      category: "Accounting & Tax",
      title: "Sales & Marketing Expenses",
      plain: "Costs spent finding new borrowers — offline sales-team pay, commissions, and marketing campaigns.",
      context: "Lufax's H1 2026 S&M line already included severance paid to dismissed low-productivity sales staff."
    },
    {
      id: "ppop",
      term: "PPOP",
      patterns: ["PPOP"],
      category: "Accounting & Tax",
      title: "Pre-Provision Operating Profit",
      plain: "Core profit earned before subtracting bad-loan losses and income taxes. It measures how much earnings power a lender has to absorb loan defaults.",
      context: "In our Base Case, clean OpEx pulls PPOP near ~$565M/qtr by H2 2027 — comfortably covering impairments below ~$485M/qtr."
    },
    {
      id: "ni",
      term: "NI",
      patterns: ["NI"],
      category: "Accounting & Tax",
      title: "Net Income (Bottom-Line Profit)",
      plain: "What's left after every expense, bad-loan charge, interest bill, and income tax is subtracted from revenue.",
      context: "Tables separate 'Owner NI' (the portion belonging to LU shareholders) from PACF's 30% minority-partner share."
    },
    {
      id: "nci",
      term: "NCI",
      patterns: ["NCI"],
      category: "Accounting & Tax",
      title: "Non-Controlling Interest (Minority Interest)",
      plain: "The slice of a subsidiary's profit and equity owned by outside partners rather than the parent company's shareholders.",
      context: "Ping An owns 30% of PACF, so 30% of PACF's profit appears as Minority Interest / NCI (~93% of Lufax's total NCI in FY25)."
    },
    {
      id: "dta",
      term: "DTA",
      patterns: ["DTA"],
      category: "Accounting & Tax",
      title: "Deferred Tax Asset",
      plain: "A future tax credit on the balance sheet — created when accounting losses or bad-loan reserves haven't yet been deducted on the company's actual tax return.",
      context: "Lufax wrote down $825M of DTA on Dec 29 because a smaller SBO business may not earn enough profit to use it. Zero cash left the bank."
    },
    {
      id: "ias12",
      term: "IAS 12",
      patterns: ["IAS 12"],
      category: "Accounting & Tax",
      title: "International Accounting Standard 12 (Income Taxes)",
      plain: "The global accounting rule requiring companies to write down future tax credits (DTAs) if they can no longer prove they'll make enough future profit to use them.",
      context: "Explains the Dec 29 DTA write-down: shrinking SBO reduces future taxable profit — it does not automatically mean ongoing cash burn."
    },
    {
      id: "wht",
      term: "WHT",
      patterns: ["WHT"],
      category: "Accounting & Tax",
      title: "Dividend Withholding Tax",
      plain: "A tax China charges whenever cash profits are sent from a mainland Chinese subsidiary up to an offshore holding company (like Cayman Islands / Hong Kong).",
      context: "Our model deducts the full 10% ordinary WHT from shareholder dividends and models $50.8M WHT on the Oct 2027 CPN repayment."
    },
    {
      id: "vat",
      term: "VAT",
      patterns: ["VAT"],
      category: "Accounting & Tax",
      title: "Value-Added Tax (China's 6% Financial Tax)",
      plain: "A sales-style tax China charges directly on interest and loan service fees before the lender counts its net revenue.",
      context: "China's 6% VAT trims roughly 0.9%–1.2% off every lender's headline borrower APR right off the top."
    },
    {
      id: "cac",
      term: "CAC",
      patterns: ["CAC"],
      category: "Accounting & Tax",
      title: "Customer Acquisition Cost",
      plain: "Fees paid to online platforms, apps, or brokers to bring in a new borrower.",
      context: "Under IFRS 9, PACF subtracts online traffic fees straight out of interest income instead of putting them in S&M OpEx."
    },
    {
      id: "gaap",
      term: "GAAP",
      patterns: ["GAAP"],
      category: "Accounting & Tax",
      title: "Generally Accepted Accounting Principles",
      plain: "Official standardized accounting profit (reported headline earnings), as opposed to adjusted or 'cash-only' metrics.",
      context: "Used loosely in the memo for standard headline earnings breakeven (alongside IFRS, the formal rulebook Lufax files under)."
    },
    {
      id: "fx",
      term: "FX",
      patterns: ["FX"],
      category: "Accounting & Tax",
      title: "Foreign Exchange Rate",
      plain: "The conversion rate between two currencies — here, how many Chinese yuan (CNY) equal one U.S. dollar (USD).",
      context: "Every number in this report is converted at 6.67 CNY per USD (Dec 30, 2026 spot) so U.S. readers see one consistent currency."
    },
    {
      id: "yoy",
      term: "YoY",
      patterns: ["YoY"],
      category: "Accounting & Tax",
      title: "Year-over-Year",
      plain: "Comparing a period to the exact same period one year earlier (e.g., Q3 2026 vs. Q3 2025) to strip out seasonal swings.",
      context: "In Q3 2026, PACF's new loan volume jumped +25.2% YoY while unlicensed peers plunged -41% to -87% YoY."
    },
    {
      id: "qoq",
      term: "QoQ",
      patterns: ["QoQ"],
      category: "Accounting & Tax",
      title: "Quarter-over-Quarter",
      plain: "Comparing one quarter directly against the quarter right before it (e.g., Q3 2026 vs. Q2 2026) to spot sudden trends.",
      context: "Shows the immediate mid-2026 funding squeeze: FINV China's funding cost spiked +60 bps QoQ from Q2 to Q3 2026."
    },
    {
      id: "gw",
      term: "GW",
      patterns: ["GW"],
      category: "Accounting & Tax",
      title: "Goodwill",
      plain: "The extra price paid above net hard assets when buying another company in the past. It sits on the balance sheet but isn't cash or a real asset you can sell separately.",
      context: "Lufax is wiping out almost all its legacy Puhui goodwill on Dec 29 (~$1.42B with trademarks), with zero impact on tangible book value."
    },
    {
      id: "fi",
      term: "FI",
      patterns: ["FI"],
      category: "Accounting & Tax",
      title: "Financial Institutions (Reporting Group)",
      plain: "Lufax's 20-F bucket for loans originated directly by its regulated financial entities (PACF, microloan units, and digital bank).",
      context: "FY25 interest expense divided by average FI loans was 1.89% — a group proxy showing PACF's funding is much cheaper than peers'."
    },

    // --- Lending, Credit & IFRS 9 ---
    {
      id: "ifrs9",
      term: "IFRS 9",
      patterns: ["IFRS 9"],
      category: "Credit & IFRS 9",
      title: "International Financial Reporting Standard 9",
      plain: "The accounting rule that forces lenders to set aside money for expected future bad loans upfront (Day 1) rather than waiting for borrowers to actually default.",
      context: "Because Lufax already holds ~$1.84B in SBO reserves, shrinking SBO by 35% in 2027 mechanically absorbs $776M of existing cushion."
    },
    {
      id: "ecl",
      term: "ECL",
      patterns: ["ECL"],
      category: "Credit & IFRS 9",
      title: "Expected Credit Loss (Loan-Loss Reserve)",
      plain: "The rainy-day piggy bank deducted from a lender's loan book to cover loans expected to go unpaid in the future.",
      context: "At Jun 30, 2026, Lufax held $2.56B in combined ECL reserves — 10.1% of its entire $25.4B loan and guarantee portfolio."
    },
    {
      id: "stage1",
      term: "Stage 1",
      patterns: ["Stage 1"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 1 (Performing / On-Time)",
      plain: "Healthy loans where the borrower hasn't missed a payment. Lenders still set aside an upfront reserve for the next 12 months of possible defaults.",
      context: "Lufax reserves 5.2% on Stage 1 on-BS loans and 6.7% on Stage 1 off-BS guarantees — already quite conservative for current loans."
    },
    {
      id: "stage2",
      term: "Stage 2",
      patterns: ["Stage 2"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 2 (Watchlist / Early Warning)",
      plain: "Loans showing early trouble (even a single day late at Lufax). Lenders must immediately reserve expected losses over the entire remaining life of the loan.",
      context: "Lufax covers 80.1% of Stage 2 on-BS loans and 87.5% of Stage 2 off-BS guarantees — leaving very little unreserved surprise."
    },
    {
      id: "stage3",
      term: "Stage 3",
      patterns: ["Stage 3"],
      category: "Credit & IFRS 9",
      title: "IFRS 9 Stage 3 (Defaulted / Credit-Impaired)",
      plain: "Loans that are seriously overdue (90+ days late) or considered defaulted.",
      context: "Lufax already covers 82.2% of Stage 3 on-BS loans. Off-BS guarantees show zero Stage 3 because Lufax pays banks in cash at day 80."
    },
    {
      id: "sicr",
      term: "SICR",
      patterns: ["SICR"],
      category: "Credit & IFRS 9",
      title: "Significant Increase in Credit Risk",
      plain: "The trigger that bumps a loan from healthy Stage 1 into heavily reserved Stage 2.",
      context: "In FY25, Lufax tightened SICR from 30+ days late down to 1+ day late — adding ~$613M to YE25 reserves ahead of today's stress."
    },
    {
      id: "dpd",
      term: "DPD",
      patterns: ["90+ DPD", "30+ DPD", "80 DPD", "1+ DPD", "1–89 DPD", "1–79 DPD", "0 DPD", "DPD"],
      category: "Credit & IFRS 9",
      title: "Days Past Due",
      plain: "How many calendar days a borrower is late on a scheduled payment. '0 DPD' is on time; '90+ DPD' means more than 3 months overdue.",
      context: "Lufax flags loans at 1+ DPD, pays partner banks on guarantees at 80 DPD, and Q3 90+ DPD actually improved to 3.2%."
    },
    {
      id: "cm3",
      term: "C-M3",
      patterns: ["C-M3"],
      category: "Credit & IFRS 9",
      title: "Current-to-Month-3 Roll Rate",
      plain: "A monthly flow gauge showing what % of healthy, on-time loans slip past due and eventually become 90 days late. Lower is better.",
      context: "SBO C-M3 ticked from 1.0% to 1.2% in Q3 2026 during China's debt-collection freeze (~14.4% annualized gross inflow before recoveries)."
    },
    {
      id: "npl",
      term: "NPL",
      patterns: ["NPL"],
      category: "Credit & IFRS 9",
      title: "Non-Performing Loan Ratio",
      plain: "The percentage of a lender's active loans that are 91+ days overdue (or restructured) and haven't been written off yet.",
      context: "PACF's NPL was just 1.3% in Q3 2026. Note: small consumer loans turn over quickly, so actual annual charge-offs exceed the point-in-time NPL."
    },
    {
      id: "netco",
      term: "Net CO",
      patterns: ["Net CO"],
      category: "Credit & IFRS 9",
      title: "Net Charge-Offs (Actual Cash Loan Losses)",
      plain: "Loans written off as uncollectible minus any cash recovered later from delinquent borrowers. This is the real cash credit loss, distinct from accounting reserves.",
      context: "In our 2027E Base Case, a 9.5% P&L charge still absorbs 16.4% Net CO because $776M comes out of existing reserves."
    },
    {
      id: "onbs",
      term: "On-BS",
      patterns: ["On-BS", "on-BS"],
      category: "Credit & IFRS 9",
      title: "On-Balance-Sheet Loans",
      plain: "Loans funded using the lender's own money or borrowed debt, sitting directly as assets on its balance sheet — the lender earns the interest and takes the loss.",
      context: "PACF loans sit on-BS. QFIN's on-BS microloan book (35% net of total balance) is the part facing China's 12% pricing guidance."
    },
    {
      id: "offbs",
      term: "Off-BS",
      patterns: ["Off-BS", "off-BS"],
      category: "Credit & IFRS 9",
      title: "Off-Balance-Sheet (Bank-Facilitated) Loans",
      plain: "Loans where a partner bank puts up the cash, while the platform finds the borrower and often guarantees the loan if the borrower defaults.",
      context: "Over 90% of FINV China's book is off-BS facilitation — exposing it directly when partner banks hike funding rates."
    },
    {
      id: "apr",
      term: "APR",
      patterns: ["APRs", "APR"],
      category: "Credit & IFRS 9",
      title: "Annual Percentage Rate (Borrower Interest Rate)",
      plain: "The total yearly cost a borrower pays on a loan, combining interest and mandatory fees (like guarantee or service fees).",
      context: "PACF charges ~16.4% APR (well under China's 24% judicial reference), keeping its loans legally enforceable and regulator-friendly."
    },
    {
      id: "lpr",
      term: "LPR",
      patterns: ["LPR"],
      category: "Credit & IFRS 9",
      title: "China Loan Prime Rate (1-Year Benchmark)",
      plain: "China's main benchmark interest rate set monthly for prime bank loans — currently 3.00%. Regulators cap certain loans at '4x LPR' (12%).",
      context: "Both PACF (~2.4% est. debt cost) and Lufax SBO (3.6%) borrow near or below peers paying 4.0%–4.3%."
    },
    {
      id: "car",
      term: "CAR",
      patterns: ["CAR"],
      category: "Credit & IFRS 9",
      title: "Capital Adequacy Ratio",
      plain: "A bank safety score measuring a lender's capital cushion divided by its risk-weighted loans. Regulators require CFCs to stay at or above 10.5%.",
      context: "PACF stood at a strong 14.1% CAR in Q3 2026 and stays at ≥12.9% every year in our Base Case — even while doubling its loan book."
    },
    {
      id: "tier2",
      term: "Tier-2",
      patterns: ["Tier-2"],
      category: "Credit & IFRS 9",
      title: "Tier-2 Supplementary Capital",
      plain: "Secondary safety cushion (like subordinated long-term bonds or excess bad-loan reserves) that regulators let lenders count alongside equity for CAR.",
      context: "Our model assumes a flat +1.8% Tier-2 add-on on top of PACF's equity-to-loans ratio."
    },
    {
      id: "abs",
      term: "ABS",
      patterns: ["ABS"],
      category: "Credit & IFRS 9",
      title: "Asset-Backed Securities",
      plain: "Bonds backed by a bundle of thousands of customer loans. Lenders sell them to institutional investors to get cheap, long-term funding cash.",
      context: "Licensed CFCs like PACF can tap China's interbank and ABS markets — senior tranches have priced far below non-bank funding."
    },
    {
      id: "fvtpl",
      term: "FVTPL",
      patterns: ["FVTPL"],
      category: "Credit & IFRS 9",
      title: "Fair Value Through Profit or Loss",
      plain: "Investments (like bonds, funds, or trust products) whose market value is re-priced every quarter, with gains or losses hitting the P&L right away.",
      context: "Lufax holds $524M carrying value of past-due FVTPL trust/debt assets ($1.17B face), which our Base Case writes down 100% on Day 1."
    },
    {
      id: "level3",
      term: "Level 3",
      patterns: ["Level 3"],
      category: "Credit & IFRS 9",
      title: "Level 3 (Hard-to-Value / Illiquid) Assets",
      plain: "The least transparent accounting bucket — assets with no active market price, so management estimates their value using internal models.",
      context: "Lufax held $785M of Level 3 FVTPL investments at Jun 30, 2026 ($524M past-due plus $261M performing/other)."
    },
    {
      id: "repo",
      term: "Repo",
      patterns: ["Repo", "repo"],
      category: "Credit & IFRS 9",
      title: "Repurchase Agreement (Collateralized Short-Term Loan)",
      plain: "Borrowing cash short-term by temporarily handing over bonds or investments as collateral, with an agreement to buy them back later.",
      context: "About $570M of Lufax's investment portfolio is pledged as collateral against repo borrowings — meaning that slice isn't freely spendable."
    },

    // --- Governance, Filings & China Rules ---
    {
      id: "6k",
      term: "6-K",
      patterns: ["6-Ks", "6-K"],
      category: "Regulation & Governance",
      title: "Form 6-K (Foreign Company Current Report)",
      plain: "The SEC filing used by foreign companies listed in the U.S. to report quarterly earnings, board votes, profit warnings, and major news between annual reports.",
      context: "Lufax's Dec 22 EGM vote and Dec 29 profit warning / strategic pivot were both filed via Form 6-K."
    },
    {
      id: "20f",
      term: "20-F",
      patterns: ["20-F"],
      category: "Regulation & Governance",
      title: "Form 20-F (Foreign Company Annual Report)",
      plain: "The foreign equivalent of a U.S. company's 10-K — the full audited yearly report with detailed financial notes, risk factors, and staff counts.",
      context: "Lufax's FY25 20-F gives the audited PACF balance sheet, lease totals ($44M across 404 offices), and payroll ($970M)."
    },
    {
      id: "13da",
      term: "13D/A",
      patterns: ["13D/A"],
      category: "Regulation & Governance",
      title: "Schedule 13D Amendment (Major Owner Filing)",
      plain: "A U.S. filing that major shareholders owning 5%+ of a stock must update whenever their stake, voting power, or financing agreements change.",
      context: "Ping An's Dec 9, 2026 13D/A confirmed its 66.85% voting stake and the PAOH convertible-note extension terms."
    },
    {
      id: "egm",
      term: "EGM",
      patterns: ["EGM"],
      category: "Regulation & Governance",
      title: "Extraordinary General Meeting",
      plain: "A special shareholder vote held outside the regular annual meeting to approve major deals, mergers, or related-party agreements.",
      context: "At the Dec 22, 2026 EGM, independent shareholders passed Ping An's 2027–2028 service & guarantee renewals at 94.81% For."
    },
    {
      id: "cct",
      term: "CCT",
      patterns: ["CCT"],
      category: "Regulation & Governance",
      title: "Continuing Connected Transaction",
      plain: "Ongoing business contracts between a listed company and its controlling shareholder — under Hong Kong rules, independent minority shareholders must vote to approve dollar caps.",
      context: "Covers PACF's use of Ping An tech, traffic, and guarantees ($0.83B–$1.05B service cap; $4.65B–$5.45B guarantee cap for 2027–28)."
    },
    {
      id: "cpn",
      term: "CPN",
      patterns: ["CPN"],
      category: "Regulation & Governance",
      title: "Convertible Promissory Note",
      plain: "A loan/IOU that can either be paid back in cash at maturity or swapped into company shares if the stock price rises above a preset conversion price.",
      context: "Lufax's final $508M CPN (held by PAOH) converts at $46.40/ADS and matures Oct 8, 2027 — likely paid off in cash unless LU rockets 6x+."
    },
    {
      id: "icfr",
      term: "ICFR",
      patterns: ["ICFR"],
      category: "Regulation & Governance",
      title: "Internal Control over Financial Reporting",
      plain: "The safety checks and approval processes that stop accounting mistakes or unauthorized deals. An 'adverse' opinion means the auditor found a material weakness.",
      context: "EY issued an adverse ICFR opinion at YE25 following the prior PwC/trust-deal crisis; lifting it in FY26 would be a major trust catalyst."
    },
    {
      id: "ineds",
      term: "INEDs",
      patterns: ["INEDs", "INED"],
      category: "Regulation & Governance",
      title: "Independent Non-Executive Directors",
      plain: "Outside board members who aren't company executives and are meant to represent minority shareholders objectively.",
      context: "Five of Lufax's six directors (83%) are INEDs, chaired by Dicky Peter Yip, with zero current Ping An employees on the board."
    },
    {
      id: "cro",
      term: "CRO",
      patterns: ["CRO"],
      category: "Regulation & Governance",
      title: "Chief Risk Officer",
      plain: "The top executive in charge of deciding who gets approved for a loan and managing default risk across the portfolio.",
      context: "Lufax's CRO Jianbo Cheng previously worked at Ant Group, JD, and FICO — leading PACF's in-house credit models."
    },
    {
      id: "psus",
      term: "PSUs",
      patterns: ["PSUs", "PSU"],
      category: "Regulation & Governance",
      title: "Performance Share Units",
      plain: "Bonus shares promised to executives and staff that vest only if the company hits specific targets or stays employed for a set period.",
      context: "Lufax's unvested PSUs and options represent tiny potential dilution (~0.56% of total shares as of YE25)."
    },
    {
      id: "nfra",
      term: "NFRA",
      patterns: ["NFRA"],
      category: "Regulation & Governance",
      title: "National Financial Regulatory Administration",
      plain: "China's main federal banking and insurance watchdog (created in 2023), which regulates CFCs, banks, insurers, and loan facilitation apps.",
      context: "The NFRA sets the tough 2024–2026 rules squeezing unlicensed loan apps while preserving bank-grade funding for licensed CFCs like PACF."
    },
    {
      id: "pboc",
      term: "PBOC",
      patterns: ["PBOC"],
      category: "Regulation & Governance",
      title: "People's Bank of China",
      plain: "China's central bank — equivalent to the U.S. Federal Reserve. It sets monetary policy, guides benchmark interest rates (LPR), and oversees credit bureaus.",
      context: "Co-issued guidance steering microloan rates toward 4x LPR (12%), pressuring unlicensed peers' margins."
    },
    {
      id: "sfc",
      term: "SFC",
      patterns: ["SFC"],
      category: "Regulation & Governance",
      title: "Securities and Futures Commission (Hong Kong)",
      plain: "Hong Kong's stock-market regulator (like the U.S. SEC) that enforces takeover rules to protect minority shareholders.",
      context: "Enforces Rule 2.10 of the Takeovers Code, which governs whether Ping An can privatize Lufax at a low price."
    },
    {
      id: "rule210",
      term: "Rule 2.10",
      patterns: ["Rule 2.10"],
      category: "Regulation & Governance",
      title: "Hong Kong Takeovers Code Rule 2.10",
      plain: "A minority-protection rule: to take a company private by scheme of arrangement, no more than 10% of independent (non-controlling) shareholders can vote 'No'.",
      context: "Blocking a Ping An lowball privatization takes 2.63% of shares ($16.5M) if Tun Kung is ruled in concert, or 3.315% ($20.7M) if not."
    },
    {
      id: "doc9",
      term: "Doc 9",
      patterns: ["Doc 9"],
      category: "Regulation & Governance",
      title: "NFRA Loan Facilitation Notice [2025] No. 9",
      plain: "China's landmark Oct 2025 rule forcing banks to publicly whitelist approved loan-app partners, manage credit risk directly, and disclose all-in borrower fees.",
      context: "Doc 9 crushed high-APR unlicensed peers (QFIN, FINV, LX, XYF) in 2026 while pushing borrower volume toward licensed CFCs like PACF."
    },
    {
      id: "kol",
      term: "KOL",
      patterns: ["KOL"],
      category: "Regulation & Governance",
      title: "Key Opinion Leader (Social-Media Influencer)",
      plain: "Popular online creators or finance influencers paid to promote products — here, apps pitching consumer loans on short-video platforms.",
      context: "China's Sept 2026 8-Ministry Marketing Rule bans KOL loan pitches and teaser ads, hurting lead-gen brokers more than PACF."
    }
  ]
};
