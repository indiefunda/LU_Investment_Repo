/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Structured Forensic Dataset
   - Valuation Date: 2026-12-16 | Market Price Date: 2026-12-15 ($8.03/ADS)
   - ADS Ratio: 1 ADS = 20 Ordinary Shares (eff. Oct 23, 2026)
   - Share Count: 1,733,388,038 ordinary shares -> 86.6694019M ADSs (Nov 30, 2026 6-K)
   - Spot FX: 6.7045 CNY/USD (Q3 2026 SEC 6-K H.10; Dec 15 CFETS ref 6.7035)
   - 32-Entry China Consumer Finance, Loan Facilitation & Collection Regulatory DB
   ========================================================================== */

window.LU_DATA = {
  meta: {
    valuationDate: "2026-12-16",
    marketPriceDate: "2026-12-15",
    priceUsd: 8.03,
    fxUsdCny: 6.7045,
    fxCnyUsd: 1 / 6.7045,
    ordSharesM: 1733.388038,
    adsRatio: 20,
    adsM: 1733.388038 / 20, // 86.6694019M ADSs
    mcapUsd: 8.03 * (1733.388038 / 20), // $695.955M

    // Q3 2026 Balance Sheet Anchors (Sep 30, 2026, RMB Millions)
    q3EquityOwnersRmb: 77528.011,
    q3NciRmb: 2453.718,
    q3TotalEquityRmb: 79981.729,
    q3GoodwillRmb: 9156.255,
    q3IntangiblesRmb: 903.738,
    q3DtaRmb: 7604.925,
    q3PastDueFvtplRmb: 3498.0, // H1 2026 Note 15(a) carrying value on RMB 7,784M past-due face
    q3Lvl3FvtplRmb: 5235.559,
    q3TbvOwnersRmb: 67468.018, // 77,528.011 - 9,156.255 - 903.738 ($116.11/ADS)

    // Pro-forma YE2026E Baseline (Q3 2026 Standard TBV ¥67,468.02M minus est. Q4 2026 loss to owners of ¥1,450M
    // incl. US$29.38M / ¥197M PAOH CPN extension fee, Q4 SBO impairments & residual WHT/DTA adj.)
    estQ4OwnerLossRmb: 1450.0,
    ye26TbvOwnersRmb: 66018.018, // $113.61/ADS (66,018.018 / 6.7045 / 86.6694019 = $113.6136)
    ye26PacfLoansRmb: 74000.0,   // RMB 74.0B (up from RMB 70.5B Sep 30, 2026)
    ye26SboLoansRmb: 91500.0,    // RMB 91.5B (down from RMB 96.6B Sep 30, 2026)
    ye26PacfEquityRmb: 8350.0,   // 100% PACF equity (up from ~RMB 8,180M Sep 30, 2026)

    // Structural & Capital Constants
    pacfLuShare: 0.70,
    pacfServicingBp: 0.0020,     // 20 bps post-tax wholly-owned cost-plus servicing/tech net margin (Nov 6 CCT p. 19)
    pacfTargetCar: 13.0,         // 250 bps internal buffer above 10.5% NFRA statutory floor
    pacfT2Lift: 1.8,             // Calibrated to Jun 30, 2026 actual (12.29% eq/loans -> 14.1% CAR)
    corpDivWht: 0.10,
    adrFee: 0.05,
    paohCpnUsd: 507.988,
    paohCpnWhtRmb: 340.6,        // Explicitly charged in 2027E (Oct 8, 2027 PAOH CPN cash redemption WHT)
    catRecoveryUsd: 2.50,
    catYear: 3
  },

  layerSources: {
    cfc2024: {
      sourceType: "Official NFRA Decree",
      sourceLabel: "NFRA Order [2024] No. 4 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1155386"
    },
    doc9: {
      sourceType: "Official NFRA Law",
      sourceLabel: "NFRA 金规〔2025〕9号 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1203545&itemId=861&generaltype=1"
    },
    micro: {
      sourceType: "Official NFRA / State Council Law",
      sourceLabel: "NFRA 金规〔2024〕26号 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1195616&itemId=861&generaltype=1"
    },
    collect2026: {
      sourceType: "National Standard & 2026 Enforcement",
      sourceLabel: "GB/T Collection Standard / Press Reports (2025–2026)",
      sourceUrl: "https://m.bjnews.com.cn/detail/1769846196129310.html"
    }
  },

  /* Historical Annual (FY23-25 Audited 20-F) & Quarterly 2026 (Q1 derived = H1-Q2; Q2 & Q3 6-K) */
  periods: [
    { p: "FY23*",  inc: 34288.7, nii: 13112.1, feeGuar: 19711.1, opex: 19837.1, imp: 12695.7, niOwn: 809.6,   nci: 143.5, sboBal: 278.3, pacfBal: 37.1, cm3: 1.1, dpd30: 6.9, cfNpl: 1.5 },
    { p: "FY24",   inc: 24513.4, nii: 12311.3, feeGuar: 11740.7, opex: 13641.7, imp: 12612.9, niOwn: -3870.6, nci: 267.1, sboBal: 166.8, pacfBal: 50.1, cm3: 0.9, dpd30: 4.8, cfNpl: 1.2 },
    { p: "FY25",   inc: 27127.6, nii: 13194.4, feeGuar: 11083.9, opex: 10786.2, imp: 16558.4, niOwn: -2097.7, nci: 386.1, sboBal: 124.3, pacfBal: 59.6, cm3: 1.1, dpd30: 5.6, cfNpl: 1.2 },
    { p: "Q1 26",  inc: 6261.8,  nii: 3471.3,  feeGuar: 2272.3,  opex: 2456.3,  imp: 4513.5,  niOwn: -695.4,  nci: 82.8,  sboBal: 112.0, pacfBal: 59.4, cm3: 1.2, dpd30: 6.1, cfNpl: 1.4 },
    { p: "Q2 26",  inc: 6227.4,  nii: 3467.5,  feeGuar: 2208.0,  opex: 1973.8,  imp: 4140.7,  niOwn: -200.5,  nci: 118.9, sboBal: 101.9, pacfBal: 65.4, cm3: 1.0, dpd30: 5.8, cfNpl: 1.3 },
    { p: "Q3 26",  inc: 6179.7,  nii: 3676.5,  feeGuar: 2075.1,  opex: 2262.3,  imp: 4511.5,  niOwn: -1535.4, nci: 41.4,  sboBal: 96.6,  pacfBal: 70.5, cm3: 1.2, dpd30: 5.5, cfNpl: 1.3 }
  ],

  /* Quarterly P&L Comparison (Q1 25 - Q3 26, RMB Millions; Q1 25 & Q4 25 derived from H1/9M/FY) */
  quarterlySeries: [
    { q: "Q1 25", inc: 6718.9, nii: 3205.9, opex: 2864.8, imp: 3579.2, niOwn: -55.7,   nci: 130.9 },
    { q: "Q2 25", inc: 7365.4, nii: 3198.8, opex: 2724.0, imp: 4279.0, niOwn: -711.5,  nci: 117.3 },
    { q: "Q3 25", inc: 6479.0, nii: 3333.6, opex: 2612.9, imp: 4089.0, niOwn: -425.4,  nci: 45.9  },
    { q: "Q4 25", inc: 6564.4, nii: 3456.1, opex: 2584.5, imp: 4611.2, niOwn: -905.0,  nci: 91.9  },
    { q: "Q1 26", inc: 6261.8, nii: 3471.3, opex: 2456.3, imp: 4513.5, niOwn: -695.4,  nci: 82.8  },
    { q: "Q2 26", inc: 6227.4, nii: 3467.5, opex: 1973.8, imp: 4140.7, niOwn: -200.5,  nci: 118.9 },
    { q: "Q3 26", inc: 6179.7, nii: 3676.5, opex: 2262.3, imp: 4511.5, niOwn: -1535.4, nci: 41.4  }
  ],

  /* Forensic Tangible Book Value Stress-Test Ladder (Q3 2026 Actuals, RMB Billions & USD/ADS) */
  tbvLadder: [
    { label: "Reported Equity\n(Owners, Q3 26)", rmbB: 77.53, usdAds: 133.42, color: "#1D4ED8" },
    { label: "Standard TBV\n(ex-GW & Intang.)", rmbB: 67.47, usdAds: 116.11, color: "#2563EB" },
    { label: "Base Stressed TBV\n(-50% DTA -100% PD FVTPL)", rmbB: 60.17, usdAds: 103.55, color: "#0284C7" },
    { label: "Bear Stressed TBV\n(-100% DTA -PD -SBO Shock)", rmbB: 52.47, usdAds: 90.29, color: "#D97706" },
    { label: "Nuclear TBV\n(-100% DTA/PD -10% SBO)", rmbB: 46.71, usdAds: 80.38, color: "#EA580C" },
    { label: "Repatriation-Taxed\nNuclear Floor (-10% WHT)", rmbB: 41.84, usdAds: 72.00, color: "#B91C1C" },
    { label: "Current Market Price\n(Dec 15, 2026 Close)", rmbB: 4.67, usdAds: 8.03, color: "#047857" }
  ],

  /* IFRS 9 Coverage Progression (%) — Audited 20-F & Reviewed H1 2026 Interim */
  ifrsCoverage: {
    labels: ["YE 2023", "YE 2024", "YE 2025\n(1+ DPD SICR)", "Jun 30, 2026"],
    onBsBlended: [5.31, 7.12, 9.96, 10.51],
    offBsGuar:   [7.62, 6.20, 8.37, 9.24],
    stage2OnBs:  [40.94, 61.98, 74.31, 80.11],
    stage3OnBs:  [94.46, 80.42, 80.86, 82.24]
  },

  /* Q3 2026 Liquidity / Cost of Funds Divergence (Verified from LU, QFIN & FINV Q3 2026 Transcripts + 20-F p. 155) */
  fundingDivergence: {
    chinaLpr1Y: 3.00, // PBOC 1-Yr LPR held at 3.00% for 18 consecutive monthly fixings since May 2025 (7-day reverse repo 1.40%)
    entries: [
      { label: "Lufax PACF\n(Licensed CFC)", q2Pct: 2.10, q3Pct: 2.05, qoqBps: -5,  yoyNote: "Audited FY25 FI int exp 1.89% on ¥65.96B avg loans (20-F p.155/Note 22); interbank & ABS (1.80% Sr A)", color: "#047857" },
      { label: "Lufax SBO\n(Ex-CF Book)",    q2Pct: 3.80, q3Pct: 3.60, qoqBps: -20, yoyNote: "Only major listed peer (LU/QFIN/FINV) cutting funding cost: -20 bps QoQ, -80 bps YoY (Q3 Call)", color: "#1D4ED8" },
      { label: "Qfin (QFIN)\n(Facilitator)", q2Pct: 3.85, q3Pct: 4.00, qoqBps: +15, yoyNote: "+15 bps QoQ overall, +9 bps ABS; guided higher in Q4 (Nov 24 Call)", color: "#D97706" },
      { label: "FinVolution\n(FINV China)",  q2Pct: 3.70, q3Pct: 4.30, qoqBps: +60, yoyNote: "+60 bps QoQ jump (3.7%->4.3%); guided slightly higher Q4 (Nov 25 Call)", color: "#B91C1C" }
    ]
  },

  /* 4-Column Normalized 2029E-2030E Unit Economics & Net Take Rate Comparison (% of Avg Loan Balance, Ann.) */
  unitEconomics4Col: {
    abandonedQfinTarget: 3.00,
    columns: [
      {
        id: "lu_sbo",
        label: "Lufax Core SBO\n(Norm. 2030E)",
        apr: 19.00, vatAndPrepay: -1.95, funding: -3.40, acqAnd3p: -0.85,
        grossTake: 12.80, opex: -4.00, ppop: 8.80, creditLoss: -6.40,
        pbt: 2.40, tax: -0.60, coreNetTake: 1.80, treasuryUplift: 0.55, allInNetTake: 2.35,
        q3StressNetTake: -4.92
      },
      {
        id: "lu_pacf",
        label: "Lufax PACF (CFC)\n(Norm. 2030E, 100%)",
        apr: 16.40, vatAndPrepay: -1.35, funding: -2.05, acqAnd3p: -1.40,
        grossTake: 11.60, opex: -2.70, ppop: 8.90, creditLoss: -5.97,
        pbt: 2.93, tax: -0.73, coreNetTake: 2.20, treasuryUplift: 0.20, allInNetTake: 1.74, // Owner basis: 70%*2.20% + 0.20% servicing = 1.74%
        q3StressNetTake: 0.80
      },
      {
        id: "qfin",
        label: "Qfin (QFIN)\n(Post-4x LPR 2028-30E)",
        apr: 15.80, vatAndPrepay: -1.30, funding: -4.05, acqAnd3p: -1.30,
        grossTake: 9.15, opex: -2.65, ppop: 6.50, creditLoss: -4.65,
        pbt: 1.85, tax: -0.43, coreNetTake: 1.42, treasuryUplift: 0.00, allInNetTake: 1.42,
        q3StressNetTake: 1.65
      },
      {
        id: "finv",
        label: "FinVolution China\n(Post-Doc 9 2028-30E)",
        apr: 18.50, vatAndPrepay: -1.50, funding: -4.35, acqAnd3p: -1.75,
        grossTake: 10.90, opex: -3.10, ppop: 7.80, creditLoss: -5.65,
        pbt: 2.15, tax: -0.47, coreNetTake: 1.68, treasuryUplift: 0.00, allInNetTake: 1.68,
        q3StressNetTake: 1.20
      }
    ]
  },

  /* 2031 Dual-Engine Presets (Round 3 — CAR-Constrained PACF Dividend Upstreaming & Exact 70% Ownership + 20 bps Servicing) */
  presets: {
    bear: {
      label: "Bear (Prolonged SBO Drag & Heavy Haircut)",
      pacfCagr: 8.0,
      pacfRoa: 1.60, // PACF 100% standalone mature post-tax ROA (vs 2.18% FY25 audited)
      sboLoss: 8.6,
      tbvHaircutB: 15.0,
      payout: 20,
      exitPtbv: 0.20,
      catProb: 20,
      pacfGs: [0.08, 0.08, 0.08, 0.08, 0.08],
      sboGs: [-0.18, -0.14, -0.08, -0.04, 0.00],
      sboTakes: [0.136, 0.133, 0.130, 0.128, 0.128],
      sboOpexs: [0.045, 0.043, 0.041, 0.040, 0.040],
      sboLosses: [0.125, 0.105, 0.092, 0.086, 0.086],
      pacfRoas: [0.0125, 0.0145, 0.0160, 0.0160, 0.0160],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0], // ex-PAOH WHT (-340.6M added dynamically in 2027E)
      note: "Bear Case (25% weight): RMB 15.0B Day-1 TBV haircut (100% DTA RMB 7.6B + 100% Past-Due FVTPL RMB 3.5B + RMB 3.9B extra SBO shock). SBO loses money through 2029E; PACF slows to 8% CAGR (RMB 108.7B) at 1.60% standalone ROA (14.7% CAR after upstreaming dividends); exits at 0.20x 2031E Stressed TBV (6.3x P/E)."
    },
    base: {
      label: "Base (SBO Runoff + CFC Compounding)",
      pacfCagr: 15.0,
      pacfRoa: 2.20, // PACF 100% standalone mature post-tax ROA (matches 2.18% FY25 audited; 2027E starts at 1.75% on 16.4% APR & Day-1 ECL drag)
      sboLoss: 6.4,
      tbvHaircutB: 7.3,
      payout: 35,
      exitPtbv: 0.40,
      catProb: 20,
      pacfGs: [0.16, 0.16, 0.15, 0.14, 0.14],
      sboGs: [-0.15, -0.09, -0.02, 0.02, 0.03],
      sboTakes: [0.136, 0.133, 0.130, 0.128, 0.128],
      sboOpexs: [0.045, 0.043, 0.041, 0.040, 0.040],
      sboLosses: [0.112, 0.080, 0.067, 0.064, 0.064],
      pacfRoas: [0.0175, 0.0200, 0.0220, 0.0220, 0.0220],
      corpDrags: [-239.4, -240.0, -140.0, -80.0, -40.0], // ex-PAOH WHT (-340.6M added dynamically in 2027E)
      note: "Base Case (40% weight): RMB 7.3B Day-1 TBV haircut (50% DTA + 100% Past-Due FVTPL). 2027E remains loss-making (-RMB 841M incl. ¥341M Oct 2027 CPN WHT & 1.75% PACF ROA trough; $0 div). Pre-2026 SBO rolls off by H1 2028; PACF scales to RMB 148.8B (67% of book, 13.0% CAR after upstreaming surplus dividends to both Lufax & Ping An NCI); exits at 0.40x Stressed TBV (6.5x P/E)."
    },
    bull: {
      label: "Bull (CFC Share Grab + ECL Normalization)",
      pacfCagr: 21.0,
      pacfRoa: 2.70, // PACF 100% standalone mature post-tax ROA (high end of licensed CFC peer band)
      sboLoss: 4.9,
      tbvHaircutB: 3.5,
      payout: 45,
      exitPtbv: 0.70,
      catProb: 20,
      pacfGs: [0.22, 0.22, 0.21, 0.20, 0.20],
      sboGs: [-0.12, -0.05, 0.03, 0.05, 0.06],
      sboTakes: [0.136, 0.133, 0.130, 0.128, 0.128],
      sboOpexs: [0.045, 0.043, 0.041, 0.040, 0.040],
      sboLosses: [0.092, 0.065, 0.053, 0.049, 0.049],
      pacfRoas: [0.0215, 0.0245, 0.0270, 0.0270, 0.0270],
      corpDrags: [-139.4, -120.0, -60.0, -20.0, 0.0], // ex-PAOH WHT (-340.6M added dynamically in 2027E)
      note: "Bull Case (15% weight): RMB 3.5B Day-1 TBV haircut (Past-Due FVTPL only; DTA recovered). PACF captures displaced loan-facilitation share to RMB 191.9B (still <65% of Ant CF, holding 13.0% CAR while upstreaming surplus dividends); SBO loss normalizes to 4.9%; exits at 0.70x Stressed TBV (7.9x P/E)."
    }
  },

  /* 32-Entry China Consumer Finance, Loan Facilitation, Guarantee & Collection Regulatory Explorer */
  regulations: [
    /* === LAYER 1: NFRA ORDER [2024] NO. 4 — CONSUMER FINANCE COMPANY MANAGEMENT MEASURES (10 Entries) === */
    {
      id: "CFC Art. 6–8", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "High Entry Barrier",
      rule: "RMB 1.0 Billion Minimum Registered Capital & 50% Major Shareholder Threshold",
      summary: "Raised minimum paid-in registered capital for licensed Consumer Finance Companies (CFCs) from RMB 300M to RMB 1.0B, and raised the major shareholder minimum equity stake from 30% to 50% (requiring proven financial/risk-management capability and ≥RMB 500B assets for financial-institution sponsors).",
      luDetail: "Ping An Consumer Finance (PACF) was established in April 2020 with RMB 5.0B paid-in capital (5x the statutory minimum) and is owned 70% by Lufax (held across three PRC subsidiaries at 28%/27%/15%, 20-F Item 3 fn 6) and 30% by Ping An Group—clearing both thresholds cleanly while making new CFC license approvals virtually impossible for non-bank fintech rivals (only 31 national CFC licenses exist in China).",
      players: ["Lufax / PACF (Licensed National CFC)", "Ant CF / Zhaolian / Mashang (Compliant)", "QFIN / FINV / LX / XYF (No CFC License)"]
    },
    {
      id: "CFC Art. 15–16", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "Interbank Funding Edge",
      rule: "Direct Access to Interbank Borrowing, Financial Bonds, ABS & Shareholder Deposits",
      summary: "Authorizes licensed CFCs to take deposits from domestic shareholder group subsidiaries, borrow directly in China's national interbank market, issue non-capital financial bonds, and securitize loans via interbank ABS—funding channels completely barred to unlicensed loan-facilitation platforms.",
      luDetail: "In Q3 2026, while FinVolution's China funding cost jumped +60 bps QoQ to 4.3% and QFIN rose +15 bps due to bank whitelist tightening, Lufax's funding cost ex-CF fell -80 bps YoY to 3.6%—and CEO Xiang Ji confirmed PACF's interbank funding cost was lower still (~2.05% of avg loans, corroborated by 20-F p. 155 & Note 22 audited FI interest expense of 1.89% on ¥65.96B avg FI loans; 1.64% ann. in H1 26). Lufax also places up to RMB 10B in shareholder deposits at PACF under the Nov 2026 CCT cap.",
      players: ["Lufax / PACF (~2.05% Interbank/ABS)", "QFIN / FINV / LX (Bank-Dependent)", "Small Regional Banks (Pulling Back)"]
    },
    {
      id: "CFC Art. 41", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "mix", impactLabel: "Guardrail (Manageable)",
      rule: "50% Ceiling on Guarantee / Credit-Enhanced Loan Balance Ratio",
      summary: "Caps a CFC's loans backed by external financing guarantees or credit-enhancement insurance at ≤50% of total outstanding loan balance, forcing CFCs to build genuine independent risk underwriting rather than acting as passive funding conduits for third-party facilitators.",
      luDetail: "Per the Nov 6, 2026 CCT filing, Lufax's guarantee subsidiary guaranteed a peak monthly average of RMB 12.81B of PACF loans in H1 2026 (~19.6% of PACF's RMB 65.4B balance; 45.6% utilization of the 2026 cap). Under the 50% statutory cap, the 2028 proposed RMB 36.37B guarantee cap sets a RMB 72.75B statutory floor—and implies a RMB 100B+ PACF book if maintaining its ~20%–35% guarantee mix (noting HKEX caps include headroom buffers).",
      players: ["Lufax / PACF (~20% vs 50% Cap)", "Mid-Tier Bank-CFCs (Forced to Cut Conduit Volume)"]
    },
    {
      id: "CFC Art. 42", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "mix", impactLabel: "Capital Anchor",
      rule: "Prudential Capital Adequacy (CAR ≥10.5%), Leverage & Liquidity Ratios",
      summary: "Subjects licensed CFCs to commercial-bank-grade Basel III capital adequacy (min 10.5% CAR), interbank borrowing ≤100% of net capital, and liquidity ratio ≥50%.",
      luDetail: "PACF reported 14.1% CAR as of June 30, 2026 (360 bps cushion above 10.5%) on implied ~RMB 8.04B equity (consolidated NCI ÷ 30%; audited YE25 equity RMB 7.33B; 17.8% FY25 ROE). Retained earnings keep PACF self-funded at ≥13.0% CAR through RMB 149B–192B loan scale by 2031E while cleanly upstreaming surplus dividends to both Lufax (70%) and Ping An (30% NCI).",
      players: ["Lufax / PACF (14.1% CAR)", "Under-Capitalized Tail CFCs (Growth Capped)"]
    },
    {
      id: "CFC Art. 15(1)", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "neu", impactLabel: "Product Scope",
      rule: "Single-Borrower Consumer Loan Cap of RMB 200,000 (Excluding Mortgages)",
      summary: "Limits individual consumer finance loans to RMB 200,000 per borrower, strictly excluding residential mortgages and auto loans (unless separately permitted), anchoring CFCs to granular small-ticket consumption credit.",
      luDetail: "PACF's average single drawdown was just RMB 8,888 in FY2025 (16.3-month revolver / 35.6-month installment), making PACF's book ultra-granular with 1.2%–1.3% NPL ratio—far safer than Lufax's legacy RMB 198k–445k SBO loans.",
      players: ["Lufax / PACF (RMB 8.9k Avg Ticket)", "All 31 Licensed CFCs (Uniform)"]
    },
    {
      id: "CFC Art. 46–49", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "Compliance Edge",
      rule: "Strict Cooperative Partner Whitelisting, Independent Risk Control & No Core Outsourcing",
      summary: "Prohibits CFCs from outsourcing core credit approval or risk decisions to third-party traffic platforms, requiring independent modeling, full borrower data capture, and annual partner audits.",
      luDetail: "Unlike standalone CFCs dependent on third-party loan brokers, PACF leverages Lufax's own direct-sales team (now building a dedicated salaried-customer direct sales channel), in-house risk models (CRO Jianbo Cheng, ex-JD/Ant/FICO), and Ping An ecosystem referrals.",
      players: ["Lufax / PACF (Self-Operated + Ecosystem)", "Traffic-Dependent CFCs (Margin Squeeze)"]
    },
    {
      id: "CFC Rating 2024", layer: "cfc2024", layerName: "NFRA Regulatory Rating Measures (Dec 2024)", status: "Enacted Law (Dec 9, 2024; pub. Dec 20)",
      sourceType: "Official NFRA Decree",
      sourceLabel: "NFRA Rating Measures (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1191147&itemId=861&generaltype=1",
      impact: "pos", impactLabel: "Consolidation Driver",
      rule: "5-Tier Supervisory Rating Framework Across 7 Elements Restricting Weak CFCs",
      summary: "Scores all 31 CFCs across seven rating elements (Corporate Governance, Capital Management, Risk Management, Partner Management, Professional Service Quality, IT Management, and Consumer Protection, 20-F p. 118); Tier-4/5 CFCs face balance-sheet growth caps and restrictions on bond issuance or ABS.",
      luDetail: "Favors top-tier, well-capitalized, low-NPL CFCs (PACF: 14.1% CAR, 1.3% NPL, RMB 5B capital; note routine RMB 1.0M Shanghai NFRA administrative fine on Dec 10, 2026 = 0.08% of FY25 profit) while squeezing weaker tail CFCs into consolidation or forced shrinkage.",
      players: ["Top-Tier CFCs (Ant, Zhaolian, Mashang, PACF)", "Bottom-Quartile CFCs (Constrained)"]
    },
    {
      id: "CFC Art. 50–55", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "neu", impactLabel: "Consumer Protection",
      rule: "Mandatory Transparent APR Disclosure, Cooling-Off & Ban on Bundled Fees",
      summary: "Requires CFCs to prominently disclose annualized interest rates (APR) using IRR methodology, ban forced insurance/membership bundling, and maintain dedicated consumer-complaint resolution units.",
      luDetail: "PACF's average loan APR tracked 19.7% (FY23) -> 17.6% (FY24) -> 17.2% (FY25) -> 19.0% (Q2 26) -> 16.4% (Q3 26)—comfortably below the 24% judicial ceiling with zero reliance on 36% 'benefit-package' grey fees.",
      players: ["Lufax / PACF (16.4% Q3 Avg APR)", "High-APR Platforms (Severe Compression)"]
    },
    {
      id: "CFC Art. 61", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "Exit Barrier / Scarcity",
      rule: "No New Greenfield Licenses Pipeline; Consolidation via M&A Only",
      summary: "China Lianhe Credit Rating (Jan 2026) notes extremely low probability of new CFC license approvals post-2024, meaning non-licensed fintechs can only acquire a CFC license via expensive M&A subject to strict NFRA shareholder vetting.",
      luDetail: "Reinforces the scarcity value of PACF's national license. Public fintech peers like QFIN, FINV, LX, and XYF cannot organically replicate PACF's interbank balance-sheet model.",
      players: ["Lufax / PACF (Scarce Asset)", "Unlicensed Listed Fintechs (Locked Out)"]
    },
    {
      id: "CFC Fiscal Subsidy", layer: "cfc2024", layerName: "MOF/PBOC/NFRA Policy (Aug 2025)", status: "Active Policy (2025–2026)",
      sourceType: "Official Policy / 36Kr Report",
      sourceLabel: "Consumer Loan Fiscal Subsidy Coverage (36Kr)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "mix", impactLabel: "Watch Item (Big-4 Tier)",
      rule: "Personal Consumer Loan Fiscal Interest Subsidy Program Favors State Banks & Top 4 CFCs",
      summary: "Beijing's Aug 2025 consumer-loan interest subsidy scheme initially designated the 6 state banks, 12 joint-stock banks, WeBank, and 4 major CFCs (incl. Ant CF) as participating institutions—excluding regional banks and unlicensed loan facilitators.",
      luDetail: "While initial fiscal subsidies favored state banks and the top 4 CFCs (squeezing regional banks out of consumer credit), PACF benefits as a tier-1 licensed CFC serving near-prime salaried borrowers at 16.4% APR where state banks rarely underwrite.",
      players: ["Big 6 Banks & Top 4 CFCs (Direct)", "Lufax / PACF (Near-Prime Adjacent)", "Regional Banks & Unlicensed (Excluded)"]
    },

    /* === LAYER 2: NFRA 金规〔2025〕9号 — LOAN FACILITATION NEW RULES (10 Entries) === */
    {
      id: "Doc 9 — Art. 1–2", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Major Share Tailwind",
      rule: "Commercial Bank Headquarters Whitelist & Public Website Disclosure Mandate",
      summary: "Mandates that commercial bank headquarters centrally approve and publicly disclose whitelists of all cooperative loan-facilitation platforms and credit-enhancement providers; banks are strictly barred from cooperating with any unlisted entity after Oct 1, 2025.",
      luDetail: "Triggered a massive bank retreat from mid-tier and unlicensed facilitators in 2026 (QFIN vol -40.6%, FINV China vol -66.8%, LX -76.2%, XYF -87.1%). Lufax's 87 partner institutions (80 banks + 7 trusts at YE25) maintained stable credit quotas and cut Lufax's funding cost by 80 bps YoY to 3.6%.",
      players: ["Lufax (87 Partners at YE25)", "QFIN / FINV / LX / XYF (Severe Whitelist Squeeze)", "Tail Platforms (Eliminated)"]
    },
    {
      id: "Doc 9 — Art. 6", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Kills 36% Grey Model",
      rule: "Strict 24% Comprehensive Financing Cost Ceiling Including All Guarantee & Service Fees",
      summary: "Requires banks to capture full actual charges levied by credit-enhancement and platform partners and ensure single-loan comprehensive financing cost complies with Supreme People's Court guidelines (≤24% APR), outlawing 'dual-financing' (双融担) and hidden membership/benefit-package fees (权益包) that pushed effective APRs to 36%.",
      luDetail: "Lufax voluntarily capped all new loans at ≤24% APR back in September 2020 (current Rongyi avg 20.3%, PACF avg 16.4%). Unlicensed rivals that relied on 24%–36% pricing via bundled fees saw margins and volumes collapse in 2026.",
      players: ["Lufax (Already ≤24% Since 2020)", "LX / XYF / High-APR Peers (Existential Hit)", "QFIN / FINV (Severe Take-Rate Compression)"]
    },
    {
      id: "Doc 9 — Art. 7", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "mix", impactLabel: "Operational Friction",
      rule: "Independent Bank Risk Approval & Ban on Platform-Mandated Approval-Rate Floors",
      summary: "Requires partner banks to independently obtain borrower income/debt/credit-bureau data and conduct autonomous risk underwriting; prohibits loan facilitators from setting minimum approval-rate floors in cooperation agreements.",
      luDetail: "Raises compliance friction across all bank-funded off-BS loan facilitation (including Lufax's Rongyi off-BS book), reinforcing Lufax's strategic pivot toward on-balance-sheet PACF lending where PACF IS the licensed lender itself.",
      players: ["Lufax SBO Off-BS (Moderate Friction)", "Lufax PACF On-BS (Insulated)", "Pure Loan Facilitators (High Friction)"]
    },
    {
      id: "Doc 9 — Art. 8", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Capital-Strength Win",
      rule: "Unified Bank Credit Line & Quarterly Solvency Audits of Financing Guarantee Providers",
      summary: "Requires banks to fold guarantee partners into unified credit limits, evaluate their claim-paying capacity at least quarterly, and verify statutory registered capital and leverage multiples under Decree No. 683 (especially for cross-province guarantees).",
      luDetail: "Ping An Rongyi (Jiangsu) Financing Guarantee held RMB 29.5B net assets at YE25 (US$3.11B registered capital; licensed across 29 provinces; 3.6x leverage at YE25, down to 3.2x at Jun 30, 2026 vs. the 10x–15x statutory cap)—comfortably clearing bank quarterly solvency audits that squeeze thinly capitalized guarantee companies.",
      players: ["Lufax Guarantee Sub (3.2x Jun 26 Lev / ¥29.5B YE25 Net Assets)", "Small Guarantee Cos (Cut Off by Banks)"]
    },
    {
      id: "Doc 9 — Art. 9(a)", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "neu", impactLabel: "Transparency Baseline",
      rule: "Full Upfront Disclosure of Lender, Guarantee Fee, All-In APR & Zero Undisclosed Charges",
      summary: "Mandates itemized upfront disclosure of funding lender, annualized loan interest rate, guarantee provider, guarantee fee rate, all-in annualized financing cost, and default charges—strictly banning any fee outside disclosed items.",
      luDetail: "Fully aligned with Lufax's single-entity transparent pricing disclosure; eliminates opaque 'consulting/VIP membership' fee tricks used by grey-market apps.",
      players: ["Lufax (Compliant)", "Grey-Market Apps (Eliminated)"]
    },
    {
      id: "Doc 9 — Art. 9(b)", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "high", impactLabel: "Near-Term SBO Drag",
      rule: "Bank Oversight of Post-Loan Collections & Mandatory Termination for Abusive Collectors",
      summary: "Requires banks to monitor post-loan collection compliance of cooperative platforms and terminate cooperation immediately if severe collection violations occur.",
      luDetail: "In Q3 2026, industry-wide collection tightening pushed Lufax's SBO C-M3 flow rate up from 1.0% to 1.2%. Lufax still maintains 4,056 in-house post-origination/collection staff (Jun 30, 2026 H1 Interim p. 10—though notably trimmed -9.9% / -445 staff in H1 2026 from 4,501 at YE25, which may have compounded Q3's shock alongside third-party agency freezes).",
      players: ["Lufax (4,056 In-House Staff — Cut 10% in H1)", "Outsourced-Collection Peers (Severe Recovery Drop)"]
    },
    {
      id: "Doc 9 — Art. 10", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "mix", impactLabel: "Sector-Wide Scope",
      rule: "Applies by Reference to Trust Companies, Consumer Finance Companies & Auto Finance",
      summary: "Extends all Document No. 9 whitelist, 24% pricing, and credit-enhancement rules to foreign bank branches, trust companies, CFCs, and auto finance firms starting Oct 1, 2025.",
      luDetail: "Closes the 'trust-channel loophole' that unlicensed platforms tried to use for >24% loans in 2024–2025. Because PACF prices at 16.4% and Lufax trusts already operate ≤24%, Lufax faces minimal structural disruption relative to high-APR trust facilitators.",
      players: ["Lufax / PACF (Low Impact)", "High-APR Trust Facilitators (Closed Out)"]
    },
    {
      id: "Doc 9 — Art. 3–5", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Law (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Bans Liquidity Pools",
      rule: "Strict Segregation of Loan Disbursement & Repayment Accounts (No Platform Fund Pools)",
      summary: "Prohibits loan-facilitation platforms from pooling, intercepting, or commingling borrower repayments; funds must settle directly through licensed bank/clearing accounts.",
      luDetail: "Directly exposed Juzi Digital Technology's illegal fund-interception pool in June 2026. Lufax settles loans through regulated banking, trust, and CFC clearing channels with zero unauthorized fund pooling.",
      players: ["Lufax (Segregated Clearing)", "Juzi Digital (Criminal Investigation)"]
    },
    {
      id: "Doc 9 — Spillover", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Secondary Market Impact)", status: "Active 2026 Shock",
      impact: "neg", impactLabel: "Short-Term Credit Contagion",
      rule: "Liquidity Withdrawal From Subprime Borrowers Triggers Cross-Platform Default Contagion",
      summary: "As Document No. 9 shut down >24% subprime lenders across China in late 2025–2026, multi-platform borrowers who previously rolled over debt across 36% apps lost refinancing liquidity—causing industry-wide delinquency spikes even at compliant lenders.",
      luDetail: "CEO Xiang Ji explicitly noted on both Q2 and Q3 2026 calls that reduced credit supply to high-risk long-tail borrowers temporarily hurt repayment capacity on legacy SBO vintages—a classic short-term shakeout pain that cleans up borrower leverage over 12–18 months.",
      players: ["Lufax SBO Legacy Book (Temporary Drag)", "QFIN / FINV / LX (Severe Contagion)"]
    },
    {
      id: "Doc 9 — Regional Banks", layer: "doc9", layerName: "NFRA Enforcement (2025–2026)", status: "Active Trend",
      sourceType: "Financial Press Analysis",
      sourceLabel: "36Kr Regional Bank Retreat Analysis (Nov 2025)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "pos", impactLabel: "Long-Term Share Gain",
      rule: "City & Rural Commercial Banks Sever Loan-Facilitation Ties After Regulatory Fines",
      summary: "Following large NFRA penalties on banks for lax internet-loan oversight, dozens of small regional banks terminated external loan-facilitation partnerships altogether rather than risk compliance fines.",
      luDetail: "Starves non-licensed platforms of marginal bank funding while leaving Lufax's PACF (self-funded via interbank/bonds/ABS + shareholder deposits) and top-80 bank relationships intact to absorb prime/near-prime credit demand.",
      players: ["Lufax / PACF (Winner)", "Small Facilitators (Funding Starvation)"]
    },

    /* === LAYER 3: MICROLOAN & FINANCING GUARANTEE RULES (6 Entries) === */
    {
      id: "Micro Art. 15–17", layer: "micro", layerName: "NFRA 金规〔2024〕26号 (Microloan Measures)", status: "Enacted Law (Eff. Dec 31, 2024; pub. Jan 17, 2025)",
      impact: "neg", impactLabel: "Caps Microloan Leverage",
      rule: "5x Total External Leverage Ceiling (1x Bank/Shareholder + 4x Standardized Bonds/ABS)",
      summary: "Caps online microloan companies' non-standard external borrowing (bank & shareholder loans) at ≤1x prior-year net assets and standardized debt (bonds/ABS) at ≤4x prior-year net assets (total 5x external debt max), with a 2-year transition period (20-F pp. 36, 120).",
      luDetail: "Lufax injected RMB 10.0B registered capital into Heilongjiang Microfinance (acquired July 2024; originated RMB 10.6B in FY25). While 5x leverage theoretically allows RMB 50B+ capacity, microloan funding is structurally inferior to PACF's ~10x CFC interbank leverage.",
      players: ["Lufax Heilongjiang Micro (RMB 10B Capital)", "Microloan-Only Fintechs (Severely Capped)"]
    },
    {
      id: "Micro 4x LPR Guide", layer: "micro", layerName: "PBOC / NFRA Microloan Guidance (Dec 2025)", status: "Active Regulatory Guidance",
      sourceType: "FY2025 Form 20-F Disclosure",
      sourceLabel: "Lufax FY2025 20-F Item 3 p. 35 (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "neg", impactLabel: "Key Microloan Watch",
      rule: "Guidance Steering Microloan New-Loan Pricing Gradually Toward ≤4x 1-Year LPR (~12.0%)",
      summary: "Per Lufax's FY2025 Form 20-F (Item 3, p. 35), PBOC & NFRA's Dec 19, 2025 guidelines instruct microloan companies to gradually reduce comprehensive financing costs on new loans toward ≤4x 1-year LPR (~12.0% at 3.0% LPR)—and Lufax impaired its RMB 28.3M Heilongjiang microloan license intangible in FY2025 (20-F p. 163).",
      luDetail: "Explains why a microloan license is NOT a substitute for a CFC license! While microloans face 12% pricing gravity (hitting QFIN's ~38% on-BS book hardest by end-2027), PACF as a licensed financial institution enjoys the 24% judicial ceiling and prices profitably at 16.4%.",
      players: ["Lufax Microloan Sub (Pricing Drag)", "Lufax PACF (Exempt — 24% Financial Inst. Regime)", "QFIN / Microloan-Reliant Peers (Severe Squeeze)"]
    },
    {
      id: "Micro Art. 20–24", layer: "micro", layerName: "NFRA 金规〔2024〕26号 (Microloan Measures)", status: "Enacted Law (Eff. Dec 31, 2024; pub. Jan 17, 2025)",
      impact: "pos", impactLabel: "Kills Shell Rentals",
      rule: "Ban on 'Channel-Renting' (出借牌照), Unlicensed Cross-Province Lending & Fee Stacking",
      summary: "Strictly prohibits microloan companies from renting out their licenses as pass-through shells to unlicensed fintech platforms or charging hidden 'information/consulting' fees on top of loan interest.",
      luDetail: "Shuts down one of the last workarounds used by unlicensed online lenders—driving clean credit demand toward fully licensed institutions like PACF.",
      players: ["Lufax (Self-Operated Licenses)", "Shell-Renting Platforms (Eliminated)"]
    },
    {
      id: "Guar Decree 683", layer: "micro", layerName: "State Council Decree No. 683 (Guarantee Regs)", status: "Enacted Law (Eff. Oct 1, 2017)",
      sourceType: "Official State Council Decree",
      sourceLabel: "Decree No. 683 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=879941&itemId=927&generaltype=0",
      impact: "pos", impactLabel: "Leverage Headroom",
      rule: "10x Statutory Guarantee Leverage Cap (15x for SME/Rural Focus)",
      summary: "Caps financing guarantee liabilities at 10x net assets (raisable to 15x for entities primarily serving small/micro businesses and agriculture), requiring strict risk-weighting and reserve appropriations.",
      luDetail: "Ping An Rongyi (Jiangsu) Financing Guarantee held RMB 29.5B net assets at YE25 (3.6x leverage at YE25, declining to 3.2x at Jun 30, 2026 vs. the 15x SME cap)—giving Lufax substantial solvency headroom and multi-year capacity to release excess capital as legacy SBO balances shrink.",
      players: ["Lufax Guarantee Sub (3.2x Jun 26 vs 15x Cap)", "Thinly Capitalized Guarantors (Capped)"]
    },
    {
      id: "Guar Asset Ratio", layer: "micro", layerName: "Guarantee Asset Proportion Measures", status: "Active Regulatory Floor",
      sourceType: "Official NFRA Rule / 20-F p. 116",
      sourceLabel: "Decree 683 Supplementary Rules (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=879941&itemId=927&generaltype=0",
      impact: "high", impactLabel: "Trapped Capital Constraint",
      rule: "Level I + Level II Liquid Financial Assets Must Be ≥70% of Adjusted Total Assets",
      summary: "Mandates that financing guarantee companies hold at least 70% of total assets (less qualified receivables) in high-grade Level I/II liquid financial assets (cash, deposits, gov/policy bonds, AAA debt).",
      luDetail: "CRITICAL FORENSIC FINDING (FY25 20-F p. 116): Ping An Rongyi (Jiangsu)'s ratio stood at 72.5% as of Dec 31, 2025—just 250 bps above the 70% floor! This explains why Lufax CANNOT immediately drain its RMB 29.5B guarantee subsidiary cash until SBO guaranteed balances and non-Level-I/II assets (like DTAs/receivables) wind down.",
      players: ["Lufax Guarantee Sub (72.5% vs 70% Floor — Key Liquidity Constraint)"]
    },
    {
      id: "PRC Statutory Res.", layer: "micro", layerName: "PRC Company Law & FX Repatriation Rules", status: "Enacted Law",
      sourceType: "PRC Statutory Law / 20-F Notes 40 & 41",
      sourceLabel: "Lufax FY2025 20-F Notes 40 & 41 & H1 2026 Note 11(e) (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "neg", impactLabel: "10% Dividend WHT Friction",
      rule: "10% Statutory Profit Reserve Appropriation + 5%–10% Cross-Border Dividend WHT",
      summary: "PRC subsidiaries must set aside 10% of after-tax profits into non-distributable statutory reserves (until reaching 50% of registered capital; Lufax general reserve = RMB 4.44B, Note 40; statutory reserve rule, Note 41) and pay 5%–10% PRC withholding tax when repatriating dividends to Cayman/HK.",
      luDetail: "Lufax recognized RMB 1.05B WHT tax expense in FY2024 and RMB 633M in FY2025 (of which RMB 330M remained unpaid in deferred tax liabilities at Dec 31, 2025, Note 23(c)), and accrued fresh WHT in Q3 2026 to fund the Oct 2026 An Ke CPN cash redemption. Our 2031 model explicitly charges 10% corporate WHT on BOTH the Oct 2027 PAOH CPN cash redemption (RMB 340.6M) and all 2028–2031 dividends.",
      players: ["Lufax Holding (Cayman Parent)", "All China ADRs (Uniform Friction)"]
    },

    /* === LAYER 4: 2025–2026 DEBT COLLECTION STANDARD & JUZI DIGITAL ENFORCEMENT SHOCK (6 Entries) === */
    {
      id: "GB/T Collect 2025", layer: "collect2026", layerName: "National Collection Standard (Mar 2025)", status: "Enacted National Standard",
      sourceType: "Official National Standard (SAC/NIFA)",
      sourceLabel: "SAC/NIFA Collection Standard (huadu.gov.cn)",
      sourceUrl: "https://www.huadu.gov.cn/gzhdjr/gkmlpt/content/10/10246/post_10246238.html",
      impact: "neg", impactLabel: "Industry Recovery Drag",
      rule: "First National Risk-Control Standard for Personal Online Consumer Credit Collections",
      summary: "Upgraded NIFA's 2024 self-regulatory guideline into an official National Standard (Mar 2025), strictly limiting contact frequency, prohibiting late-night calls (22:00–08:00), mandating full audio/data recording, and banning third-party contact disclosure.",
      luDetail: "Structurally lowers aggressive collection recovery rates industry-wide, pushing lenders toward judicial recovery channels, AI-assisted compliant reminders, and tighter pre-loan underwriting.",
      players: ["All China Retail Lenders (Structural Shift)", "Aggressive 3rd-Party Collectors (Squeezed)"]
    },
    {
      id: "CBA 8 Red Lines", layer: "collect2026", layerName: "China Banking Association (Jan 2026)", status: "Active Industry Enforcement",
      sourceType: "Industry Association Mandate",
      sourceLabel: "Beijing News Report on CBA 8 Red Lines (Jan 31, 2026)",
      sourceUrl: "https://m.bjnews.com.cn/detail/1769846196129310.html",
      impact: "neg", impactLabel: "Collection Tightening",
      rule: "Eight Strict Red Lines Banning Contact With Unrelated Third Parties & Soft Violence",
      summary: "Reinforced the 2025 National Standard with eight explicit red lines strictly prohibiting contacting borrowers' family, employers, or phone-book contacts ('爆通讯录') and holding financial institutions directly liable for outsourced agencies.",
      luDetail: "Lufax's transition toward judicial recovery channels, model-based account prioritization, and AI-driven in-house collection (4,056 internal post-loan staff at Jun 30, 2026 vs 4,501 at YE25) positions it better than peers reliant on grey third-party call centers.",
      players: ["Lufax (In-House Transition)", "QFIN / FINV / LX (30-Day Collection Drop)"]
    },
    {
      id: "Juzi Shock (Jun 26)", layer: "collect2026", layerName: "Yingkou Police Investigation (Jun 29, 2026)", status: "Criminal Enforcement Event",
      sourceType: "Police Notice & Financial Press",
      sourceLabel: "Sina Finance / Yingkou Police Summary (Jul 7, 2026)",
      sourceUrl: "https://cj.sina.cn/articles/view/1761031235/68f73443001018ah4",
      impact: "high", impactLabel: "Q3 2026 Catalyst / Pain",
      rule: "Criminal Investigation Into Juzi Digital Technology (桔子数科, RMB 130B Volume) Triggers Nationwide Crackdown",
      summary: "On June 29, 2026, Yingkou Public Security Bureau launched a criminal investigation into major loan facilitator Juzi Digital (Juduoduo/Juxiaohua) for intercepting borrower repayments, >36% APRs, forced fees, and abusive collections—causing banks and collection agencies nationwide to freeze operations in July–Sept 2026.",
      luDetail: "Directly cited by CICC and CEO Xiang Ji on Lufax's Q3 2026 call as the catalyst behind Q3's C-M3 flow rate jump (1.0% -> 1.2%) and RMB 4.51B credit impairments. Crucially, management expects this enforcement-driven disruption to normalize within months as Lufax relies on in-house/judicial collections—while wiping out rogue competitors permanently.",
      players: ["Juzi Digital (Criminal Collapse)", "QFIN / FINV / LX (Severe Q3 Shock)", "Lufax (Q3 SBO Spike / Long-Term Winner)"]
    },
    {
      id: "Mar 2026 NFRA Talks", layer: "collect2026", layerName: "Press-Reported NFRA Interviews (Mar 2026)", status: "Press-Reported Enforcement",
      sourceType: "Financial Press Report",
      sourceLabel: "Sina Finance Compliance Report (Jul 7, 2026)",
      sourceUrl: "https://cj.sina.cn/articles/view/1761031235/68f73443001018ah4",
      impact: "pos", impactLabel: "Peer Warning Signal",
      rule: "NFRA Regulatory Interviews (约谈) of Major Unlicensed / High-APR Facilitation Platforms",
      summary: "Financial media reported that NFRA summoned multiple prominent loan-facilitation apps—including Fenqile (Lexin), Xinyongfei, Niwodai, and Yixianghua—in March 2026 over pricing, fee bundling, and partner compliance, prompting institutional partners (including PACF exiting Xinyongfei) to cut ties.",
      luDetail: "Highlights Lufax's cleaner regulatory standing post-2025/2026 compliance overhaul: Lufax was NOT among the platforms summoned in March 2026 and actively pruned risky third-party traffic partners.",
      players: ["Lexin / Fenqile & Peers (Summoned)", "Lufax / PACF (Cleaner Compliance Posture)"]
    },
    {
      id: "8-Min Marketing Rule", layer: "collect2026", layerName: "PBOC/NFRA et al. Ann. [2026] No. 9", status: "Enacted Law (Eff. Sept 30, 2026)",
      sourceType: "Official 8-Ministry Law",
      sourceLabel: "PBOC/NFRA 8-Ministry Measures (gov.cn)",
      sourceUrl: "https://www.gov.cn/zhengce/zhengceku/202604/content_7066927.htm",
      impact: "pos", impactLabel: "Licensed-Only Marketing",
      rule: "Ban on Unlicensed Financial Ad Intermediaries, KOL Loan Pitching & Checkout Loan Embedding",
      summary: "Effective Sept 30, 2026, China's 8-Ministry Online Financial Marketing Measures prohibit unlicensed entities from marketing credit products, ban KOL/MCN loan promotions, prohibit payment wallets from embedding credit prompts at checkout (Art. 12), and ban teaser first-installment rate traps (Art. 10).",
      luDetail: "Structural win for Lufax's licensed PACF and 20,829-person sales & marketing force (Jun 30, 2026; streamlined -13.6% from YE25) + Ping An ecosystem acquisition channels, while curbing unlicensed loan-lead brokers and super-app payment-checkout credit prompts.",
      players: ["Lufax Direct + Licensed PACF (Positive)", "Unlicensed Loan Lead-Gen (Existential)", "Super-App Checkouts (Constrained)"]
    },
    {
      id: "Anti-Illegal Debt Crime", layer: "collect2026", layerName: "PRC Criminal Law Amendment XI", status: "Active Criminal Enforcement",
      sourceType: "PRC Criminal Law / 36Kr",
      sourceLabel: "36Kr Legal Analysis on Illegal Debt Collection",
      sourceUrl: "https://m.36kr.com/p/3073736913842816",
      impact: "pos", impactLabel: "Enforces ≤24% / Legal Loans",
      rule: "Criminal Liability for Collecting Unlawful High-Interest Debts (>Judicial Cap)",
      summary: "Under PRC Criminal Law, using intimidation or soft violence to collect illegal usurious debts carries up to 3 years imprisonment, making judicial enforcement virtually impossible for platforms with disguised >24%–36% APRs.",
      luDetail: "Because Lufax's Rongyi (20.3%) and PACF (16.4%) loans are strictly documented within the ≤24% judicial protection ceiling, Lufax can legally escalate delinquent SBO/CF accounts into PRC courts and arbitration—a judicial recovery channel closed to 36% grey-market lenders.",
      players: ["Lufax (Legally Enforceable ≤24% Contracts)", "36% Grey Lenders (Unenforceable in Court)"]
    }
  ]
};
