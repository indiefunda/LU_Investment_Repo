/* ==========================================================================
   LUFAX HOLDING LTD (NYSE: LU / HKEX: 6623) — Structured Forensic Dataset (Round 7)
   - Valuation Date: 2026-12-30 | Market Price Date: 2026-12-28 ($7.22/ADS NYSE Close, pre-Dec-29 6-K)
   - Incorporates: Dec 22, 2026 EGM Poll 6-K (94.81% CCT approval) & Dec 29, 2026 Profit Warning & Business Adjustment 6-K
   - ADS Ratio: 1 ADS = 20 Ordinary Shares (eff. Oct 23, 2026)
   - Share Count: 1,733,388,038 ordinary shares -> 86.6694019M ADSs (Dec 22, 2026 EGM 6-K Note b)
   - Spot FX: 6.7045 CNY/USD (Q3 2026 SEC 6-K H.10)
   - 32-Entry China Consumer Finance, Loan Facilitation & Collection Regulatory DB
   ========================================================================== */

window.LU_DATA = {
  meta: {
    valuationDate: "2026-12-30",
    marketPriceDate: "2026-12-28",
    priceUsd: 7.22,
    fxUsdCny: 6.7045,
    fxCnyUsd: 1 / 6.7045,
    ordSharesM: 1733.388038,
    adsRatio: 20,
    adsM: 1733.388038 / 20, // 86.6694019M ADSs
    mcapUsd: 7.22 * (1733.388038 / 20), // $625.753M

    // Q3 2026 Reported Balance Sheet Anchors (Sep 30, 2026, RMB Millions)
    q3EquityOwnersRmb: 77528.011,
    q3NciRmb: 2453.718,
    q3TotalEquityRmb: 79981.729,
    q3GoodwillRmb: 9156.255,
    q3IntangiblesRmb: 903.738,
    q3DtaRmb: 7604.925,
    q3PastDueFvtplRmb: 3498.0, // H1 2026 Note 15(a) carrying value on RMB 7,784M past-due face
    q3Lvl3FvtplRmb: 5235.559,
    q3TbvOwnersRmb: 67468.018, // 77,528.011 - 9,156.255 - 903.738 ($116.11/ADS)

    // Dec 29, 2026 Form 6-K Profit Warning — Unaudited Q4 2026 Midpoint Bridge (RMB Millions)
    // Guidance: Q4 Net Loss RMB 14,800M–17,500M = (i) DTA write-down 5,000–6,000M + (ii) GW/Intang impairment 9,000–10,000M + (iii) Operating loss 800–1,500M
    q4DtaWritedownMidRmb: 5500.0,
    q4GwIntangImpairMidRmb: 9500.0, // Zero impact on Standard TBV (GW & intangibles already stripped!)
    q4OperatingLossMidRmb: 1150.0,
    q4EstNciProfitRmb: 50.0,        // PACF NCI profit est.; owners absorb 100% of GW, DTA & SBO op losses
    estQ4OwnerLossRmb: 16200.0,     // Total Q4 owners' net loss midpoint (5,500 + 9,500 + 1,150 + 50)
    estQ4TbvHitRmb: 6700.0,         // Q4 TBV hit ex-GW/intangibles (5,500 DTA + 1,150 op loss + 50 NCI)

    // Pro-Forma YE2026E Baseline (Post-Dec-29 Kitchen-Sink Write-Down Midpoint)
    ye26EquityOwnersRmb: 61328.011, // $105.54/ADS (0.0684x Reported P/B at $7.22)
    ye26RemGwIntangRmb: 559.993,    // Remaining GW+intangibles after ¥9.5B Puhui impairment
    ye26TbvOwnersRmb: 60768.018,    // $104.58/ADS (0.0690x Standard P/TBV at $7.22)
    ye26RemDtaRmb: 2104.925,        // Remaining Group DTA after ¥5.5B write-down ($3.62/ADS)
    ye26PacfLoansRmb: 73700.0,      // RMB 73.7B est. (~+4.5% QoQ from RMB 70.5B Sep 30)
    ye26SboLoansRmb: 90800.0,       // RMB 90.8B est. (~-6.0% QoQ from RMB 96.6B Sep 30)
    ye26PacfEquityRmb: 8300.0,      // 100% PACF equity est. (up from ~RMB 8,135M ex-Zhongshi Sep 30)

    // Structural & Capital Constants (Analyst Calibration — see Assumptions Register in Part 06)
    pacfLuShare: 0.70,
    pacfServicingBp: 0.0020,     // Stylized 20 bps post-tax wholly-owned cost-plus servicing/tech net margin assumption
    pacfTargetCar: 13.0,         // 250 bps internal buffer above 10.5% NFRA statutory floor
    pacfT2Lift: 1.8,             // Stylized constant Tier-2 CAR lift calibrated to Jun 30, 2026 actual (12.29% eq/loans -> 14.1% CAR)
    corpDivWht: 0.10,            // Ordinary statutory PRC dividend WHT (deducted from gross dividend cash flow; TBV falls by gross dividend)
    adrFee: 0.05,
    paohCpnUsd: 507.988,
    paohCpnWhtRmb: 340.6         // Stylized 10% WHT on $508M CPN upstreaming in 2027E (~RMB 378.4M if 100% grossed-up from onshore profits)
  },

  /* Explicit, judgmental state weights (not empirical probabilities). Round 7 shifts 5pp
     from Base (40%->35%) into Distressed Lowball (20%->25%) following the Dec 29 operating loss warning. */
  stateWeights: { downside: 0.25, bear: 0.25, base: 0.35, bull: 0.15 },

  layerSources: {
    cfc2024: {
      sourceType: "Official NFRA Decree",
      sourceLabel: "NFRA Order [2024] No. 4 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1155386"
    },
    doc9: {
      sourceType: "Official NFRA Notice",
      sourceLabel: "NFRA 金规〔2025〕9号 (gov.cn State Council Gazette)",
      sourceUrl: "https://www.gov.cn/gongbao/2025/issue_12066/202505/content_7025468.html"
    },
    micro: {
      sourceType: "Official NFRA / State Council Rule",
      sourceLabel: "NFRA 金规〔2024〕26号 (nfra.gov.cn)",
      sourceUrl: "https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1195616&itemId=861&generaltype=1"
    },
    collect2026: {
      sourceType: "National Standard & 2026 Press/Enforcement",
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

  /* Forensic Tangible Book Value Stress-Test Ladder (Post-Dec-29 YE26E Pro-Forma Midpoint, RMB Billions & USD/ADS) */
  tbvLadder: [
    { label: "Q3 26 Reported\nOwners' Equity", rmbB: 77.53, usdAds: 133.42, color: "#1D4ED8" },
    { label: "YE26E Reported Eq.\n(Post-Q4 Warning)", rmbB: 61.33, usdAds: 105.54, color: "#2563EB" },
    { label: "YE26E Std. TBV\n(ex-Rem. GW/Intang.)", rmbB: 60.77, usdAds: 104.58, color: "#0284C7" },
    { label: "Pivot Base Start\n(-PD FVTPL -½ Rem DTA)", rmbB: 56.27, usdAds: 96.83, color: "#0891B2" },
    { label: "Hard TBV\n(0% DTA, 0% PD FVTPL)", rmbB: 55.17, usdAds: 94.94, color: "#D97706" },
    { label: "Severe Stress\n(-10% SBO & ¥1.2B Sev.)", rmbB: 44.89, usdAds: 77.24, color: "#EA580C" },
    { label: "Severe Stress TBV\n(-10% Stylized Overlay)", rmbB: 40.40, usdAds: 69.52, color: "#B91C1C" },
    { label: "Market Price\n(Dec 28, 2026 Close)", rmbB: 4.20, usdAds: 7.22, color: "#047857" }
  ],

  /* IFRS 9 Coverage Progression (%) — Audited 20-F & Reviewed H1 2026 Interim */
  ifrsCoverage: {
    labels: ["YE 2023", "YE 2024", "YE 2025\n(1+ DPD SICR)", "Jun 30, 2026"],
    onBsBlended: [5.31, 7.12, 9.96, 10.51],
    offBsGuar:   [7.62, 6.20, 8.37, 9.24],
    stage2OnBs:  [40.94, 61.98, 74.31, 80.11],
    stage3OnBs:  [94.46, 80.42, 80.86, 82.24]
  },

  /* Q3 2026 Liquidity / Cost of Funds Divergence (Apples-to-Apples Debt / Partner Funding Rate Basis vs. 3.00% 1Y LPR) */
  fundingDivergence: {
    chinaLpr1Y: 3.00, // PBOC 1-Yr LPR held at 3.00% for 18 consecutive monthly fixings since May 2025 (7-day reverse repo 1.40%)
    entries: [
      { label: "Lufax PACF\n(CFC Debt Est.*)", q2Pct: 2.45, q3Pct: 2.40, qoqBps: -5,  yoyNote: "Analyst est. (~2.40%–2.50% cost of debt; ~2.05% of avg loans after equity funding). Cross-check: PACF shareholder-deposit rate 2.20%–3.08% historically and 2.50% expected in the Nov 27 circular (approved Dec 22 EGM). Group FI proxy 1.89% is directional only.", color: "#047857" },
      { label: "Lufax SBO\n(Ex-CF Book)",    q2Pct: 3.80, q3Pct: 3.60, qoqBps: -20, yoyNote: "Only peer among LU/QFIN/FINV reporting falling cost of funds: -20 bps QoQ, -80 bps YoY (Q3 Call)", color: "#1D4ED8" },
      { label: "Qfin (QFIN)\n(Est. Level*)", q2Pct: 3.85, q3Pct: 4.00, qoqBps: +15, yoyNote: "+15 bps QoQ & +9 bps ABS disclosed; absolute levels (~3.85%->4.00%) are illustrative estimates (Nov 24 Call)", color: "#D97706" },
      { label: "FinVolution\n(FINV China)",  q2Pct: 3.70, q3Pct: 4.30, qoqBps: +60, yoyNote: "+60 bps QoQ disclosed (3.7%->4.3%); guided slightly higher in Q4 (Nov 25 Call)", color: "#B91C1C" }
    ]
  },

  /* 4-Column Normalized 2029E-2030E Unit Economics & Net Take Rate Comparison (Analyst Framework, % of Avg Loan Balance, Ann.) */
  unitEconomics4Col: {
    abandonedQfinTarget: 3.00,
    columns: [
      {
        id: "lu_sbo",
        label: "Lufax Shrunk SBO\n(Core 2030E)",
        apr: 19.00, vatAndPrepay: -2.05, funding: -3.40, acqAnd3p: -1.05,
        grossTake: 12.50, opex: -3.80, ppop: 8.70, creditLoss: -6.50,
        pbt: 2.20, tax: -0.55, coreNetTake: 1.65, treasuryUplift: 0.00, allInNetTake: 1.65,
        q3StressNetTake: -4.92
      },
      {
        id: "lu_pacf",
        label: "Lufax PACF (CFC)\n(Norm. 2030E, 100%)",
        apr: 16.40, vatAndPrepay: -1.35, funding: -2.05, acqAnd3p: -1.40,
        grossTake: 11.60, opex: -2.70, ppop: 8.90, creditLoss: -6.23,
        pbt: 2.67, tax: -0.67, coreNetTake: 2.00, treasuryUplift: 0.20, allInNetTake: 1.60, // Owner basis: 70%*2.00% + 0.20% servicing = 1.60%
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

  /* Round 7 — unweighted, separate from stateWeights / expected-return calculations.
     Credit costs are defined add-ons to the Pivot Base normalized loss rates (+60 bps each).
     Anchored to Post-Dec-29 YE26E Standard TBV ($104.58) & Hard TBV ($94.94). */
  normalizedTriangulation: {
    label: "Unweighted Normalized Credit-Cycle & Full-DTA Sensitivity",
    unweighted: true,
    creditAddonBps: 60,
    coePct: 14.0,
    terminalGrowthPct: 1.0,
    dqAnchors: {
      sbo: {
        dpd30Pct: 5.0,
        dpd90Pct: 3.0,
        m3FlowPct: 0.9,
        observedRange: "Q3 2026 stress: DPD 30+ 5.5%, DPD 90+ 3.2%, total C-M3 1.2% (Dec 29 profit warning implies further Q4 credit-impairment escalation prior to Business Adjustment exits). Period-end total C-M3 FY2023–25: 1.1%, 0.9%, 1.1% (DPD 30+ 4.8%–6.9%, DPD 90+ 2.9%–4.1%). The 20-F separately reports general-unsecured flow 1.3%, 1.0%, 1.0% and secured 0.6%, 0.8%, 1.0%; those segment series are not a consolidated weighted average.",
        definitionNote: "C-M3 is the monthly cohort entering a three-month roll to NPL, not a quarterly default probability. Sustained 1.2% C-M3 implies roughly 14.4% annualized gross NPL inflow (12 × 1.2%) before recoveries, consistent with DPD 90+ of 3.2%–3.7% being about 3 × C-M3. Stage 3 coverage of 82.24% is a defaulted-loan allowance/LGD proxy, not applied mechanically to all exposure. This normalized lens assumes post-exit core SBO C-M3 0.9%, DPD 30+ 5.0%, DPD 90+ 3.0% and 7.10% annual credit cost after recoveries."
      },
      pacf: {
        nplPct: 1.5,
        observedRange: "Q3 2026 NPL 1.3%; FY2023–25 NPL 1.5%, 1.2%, 1.2%"
      }
    }
  },

  /* 2031 Dual-Engine Presets (Round 7 — $7.22 Dec 28 Close, Post-Dec-29 Profit Warning YE26E TBV ¥60.77B,
     Explicit SBO Scale-Down & 2027E Cash Severance, Ordinary 10% WHT, Recurring Cash Dividend Gate) */
  presets: {
    downside: {
      label: "Distressed Lowball (Painful Exit, Rising Losses, 0.15x Exit)",
      pacfCagr: 0.0,
      pacfRoa: 1.00,
      sboLoss: 16.0,
      tbvHaircutB: 12.5,
      payout: 0,
      exitPtbv: 0.15,
      downsideProb: 25,
      severanceRmb: 1500.0,
      pacfGs: [0.00, 0.00, 0.00, 0.00, 0.00],
      sboGs: [-0.40, -0.35, -0.25, -0.15, -0.10],
      sboTakes: [0.136, 0.130, 0.125, 0.120, 0.120],
      sboOpexs: [0.065, 0.060, 0.055, 0.050, 0.050],
      sboLosses: [0.145, 0.150, 0.155, 0.160, 0.160],
      pacfRoas: [0.010, 0.010, 0.010, 0.010, 0.010],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "Distressed Lowball (25% stress weight): RMB 12.5B Day-1 TBV haircut on top of Q4's ¥9.5B GW & ¥5.5B DTA write-downs (100% remaining DTA + 100% PD FVTPL + ¥6.9B L3/credit reserve) plus ¥1.5B 2027E severance. PACF flat at 1.0% RoAL; SBO runoff losses worsen 14.5%→16.0%; $0 dividends; 0.15x exit on 2031E TBV."
    },
    bear: {
      label: "Bear (Painful SBO Wind-Down & PACF Slowdown)",
      pacfCagr: 10.0,
      pacfRoa: 1.60,
      sboLoss: 8.5,
      tbvHaircutB: 9.1,
      payout: 20,
      exitPtbv: 0.20,
      downsideProb: 25,
      severanceRmb: 1200.0,
      pacfGs: [0.10, 0.10, 0.10, 0.10, 0.10],
      sboGs: [-0.38, -0.35, -0.30, -0.25, -0.20],
      sboTakes: [0.138, 0.132, 0.128, 0.125, 0.125],
      sboOpexs: [0.060, 0.055, 0.050, 0.048, 0.045],
      sboLosses: [0.150, 0.135, 0.115, 0.095, 0.085],
      pacfRoas: [0.0125, 0.0145, 0.0160, 0.0160, 0.0160],
      corpDrags: [-409.4, -350.0, -250.0, -200.0, -150.0],
      note: "Bear Case (25% weight): RMB 9.1B Day-1 haircut (100% remaining DTA ¥2.1B + 100% PD FVTPL ¥3.5B + ¥3.5B SBO runoff shock) + ¥1.2B 2027E severance. SBO shrinks to ¥15.4B and loses money through 2031E; PACF slows to 10% CAGR (¥118.7B) at 1.60% RoAL; Gordon-disciplined 0.20x TBV exit (5.7x P/E)."
    },
    base: {
      label: "Base (Dec 29 Pivot: Shrunk Core SBO + PACF Reallocation)",
      pacfCagr: 16.0,
      pacfRoa: 2.00,
      sboLoss: 6.5,
      tbvHaircutB: 4.5,
      payout: 35,
      exitPtbv: 0.35,
      downsideProb: 25,
      severanceRmb: 800.0,
      pacfGs: [0.17, 0.17, 0.16, 0.15, 0.15],
      sboGs: [-0.35, -0.30, -0.20, -0.10, 0.00],
      sboTakes: [0.138, 0.135, 0.130, 0.125, 0.125],
      sboOpexs: [0.055, 0.048, 0.042, 0.038, 0.038],
      sboLosses: [0.135, 0.105, 0.080, 0.068, 0.065],
      pacfRoas: [0.0155, 0.0180, 0.0200, 0.0200, 0.0200],
      corpDrags: [-240.0, -240.0, -140.0, -80.0, -40.0],
      note: "Pivot Base Case (35% weight): Starts from post-Q4 YE26E TBV (¥60.77B) less ¥4.5B Day-1 mark (100% PD FVTPL + ~half remaining DTA). 2027E absorbs -¥3,875M loss (13.5% SBO runoff losses, ¥800M cash severance, ¥341M CPN WHT); recurring cash gate keeps dividends at $0 through 2028E before resuming in 2029E. SBO shrinks to ¥29.7B tightened core while PACF scales to ¥154.8B (84% of book) at 2.00% RoAL; Gordon-disciplined 0.35x TBV exit (6.4x P/E)."
    },
    bull: {
      label: "Bull (Clean Core Pivot & PACF Share Grab)",
      pacfCagr: 19.0,
      pacfRoa: 2.45,
      sboLoss: 5.5,
      tbvHaircutB: 3.5,
      payout: 45,
      exitPtbv: 0.50,
      downsideProb: 25,
      severanceRmb: 600.0,
      pacfGs: [0.20, 0.20, 0.19, 0.18, 0.18],
      sboGs: [-0.35, -0.25, -0.10, 0.00, 0.03],
      sboTakes: [0.138, 0.135, 0.130, 0.128, 0.128],
      sboOpexs: [0.052, 0.045, 0.040, 0.038, 0.038],
      sboLosses: [0.120, 0.085, 0.065, 0.058, 0.055],
      pacfRoas: [0.0190, 0.0220, 0.0245, 0.0245, 0.0245],
      corpDrags: [-200.0, -180.0, -100.0, -50.0, -20.0],
      note: "Bull Case (15% weight): RMB 3.5B Day-1 mark (100% PD FVTPL; remaining ¥2.1B DTA recovered) + ¥600M severance. Unprofitable SBO segments exit cleanly, leaving ¥41.0B prime core at 5.5% loss; PACF reallocates resources to 19% CAGR (¥175.8B) at 2.45% RoAL; Gordon-disciplined 0.50x TBV exit (6.9x P/E)."
    }
  },

  /* 32-Entry China Consumer Finance, Loan Facilitation, Guarantee & Collection Regulatory Explorer */
  regulations: [
    /* === LAYER 1: NFRA ORDER [2024] NO. 4 — CONSUMER FINANCE COMPANY MANAGEMENT MEASURES (10 Entries) === */
    {
      id: "CFC Arts. 6–8", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "High Entry Barrier",
      rule: "RMB 1.0 Billion Minimum Registered Capital & 50% Major Shareholder Threshold",
      summary: "Raised minimum paid-in registered capital for licensed Consumer Finance Companies (CFCs) from RMB 300M to RMB 1.0B, and raised the major shareholder minimum equity stake from 30% to 50% (requiring proven financial/risk-management capability and ≥RMB 500B assets for financial-institution sponsors).",
      luDetail: "Ping An Consumer Finance (PACF) was established in April 2020 with RMB 5.0B paid-in capital (5x the statutory minimum) and is owned 70% by Lufax (held across three PRC subsidiaries at 28%/27%/15%, 20-F Item 3 fn 6) and 30% by Ping An Group—clearing both thresholds cleanly while making new CFC license approvals very difficult for non-bank fintech rivals (only 31 national CFC licenses exist in China).",
      players: ["Lufax / PACF (Licensed National CFC)", "Ant CF / Zhaolian / Mashang (Compliant)", "QFIN / FINV / LX / XYF (No CFC License)"]
    },
    {
      id: "CFC Arts. 15–16", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "Interbank Funding Edge",
      rule: "Direct Access to Interbank Borrowing, Financial Bonds, ABS & Shareholder Deposits",
      summary: "Authorizes licensed CFCs to take deposits from domestic shareholder group subsidiaries, borrow directly in China's national interbank market, issue non-capital financial bonds, and securitize loans via interbank ABS—funding channels barred to unlicensed loan-facilitation platforms.",
      luDetail: "In Q3 2026, while FinVolution's China funding cost jumped +60 bps QoQ to 4.3% and QFIN rose +15 bps, Lufax's funding cost ex-CF fell -80 bps YoY to 3.6%—and CEO Xiang Ji confirmed PACF's interbank funding cost was stable and lower than Rongyi. Our Chart F basis is an analyst-estimated ~2.40%–2.50% PACF cost of debt (~2.05% of avg loans after ~13%–14% equity funding), cross-checked against the Nov 27 EGM circular (approved Dec 22 EGM at 94.81% For): PACF's shareholder-deposit rate ranged 2.20%–3.08% historically and its 2027–28 annual cap implies 2.50% (peak deposit RMB 6.0B at Sep 30, 2026; one funding component). The FY25 Group FI proxy (1.89% on ¥65.96B average loans, 20-F p.155/Note 22) is directional only: consolidation eliminates intra-group deposit interest and the FI pool includes other, partly equity-funded microloan balances. Lufax also places up to RMB 10B in shareholder deposits at PACF under the renewed CCT agreement.",
      players: ["Lufax / PACF (~2.40% Est. Cost of Debt)", "QFIN / FINV / LX (Bank-Dependent)", "Small Regional Banks (Pulling Back)"]
    },
    {
      id: "CFC Art. 60(4)", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "mix", impactLabel: "Guardrail (Manageable)",
      rule: "50% Ceiling on Guarantee / Credit-Enhanced Loan Balance Ratio",
      summary: "Article 60(4) caps a CFC's loans backed by external financing guarantees or credit-enhancement insurance at ≤50% of total outstanding loan balance, forcing CFCs to build genuine independent risk underwriting rather than acting as passive funding conduits for third-party facilitators.",
      luDetail: "Per the Nov 6, 2026 CCT filing, Lufax's guarantee subsidiary guaranteed a peak monthly average of RMB 12.81B of PACF loans in H1 2026 (~19.6% of PACF's RMB 65.4B balance; 45.6% utilization of the 2026 cap). Conditional on full cap utilization, a RMB 36.37B 2028 guarantee cap would require at least RMB 72.75B of PACF loans under the 50% cap (or RMB 100B+ at a ~20%–35% guarantee mix)—noting HKEX caps are upper ceilings, not guaranteed balances.",
      players: ["Lufax / PACF (~20% vs 50% Cap)", "Mid-Tier Bank-CFCs (Forced to Cut Conduit Volume)"]
    },
    {
      id: "CFC Art. 60(1)–(3)", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "mix", impactLabel: "Capital Anchor",
      rule: "Prudential Capital Adequacy (CAR ≥10.5%), Interbank Ceiling & Liquidity Ratios",
      summary: "Article 60(1)–(3) subjects licensed CFCs to commercial-bank-grade Basel III capital adequacy (min 10.5% CAR), interbank borrowing ≤100% of net capital, and liquidity ratio ≥50%.",
      luDetail: "PACF reported 14.1% CAR as of June 30, 2026 (360 bps cushion above 10.5%) on an estimated ~RMB 8.0B equity (consolidated-NCI proxy RMB 8.04B at Jun 30 / RMB 8.18B at Sep 30; audited YE25 equity RMB 7.33B; 17.8% FY25 ROE). Retained earnings keep PACF self-funded at ≥13.0% CAR in our Base model while upstreaming surplus dividends to Lufax (70%) and Ping An (30% NCI).",
      players: ["Lufax / PACF (14.1% CAR)", "Under-Capitalized Tail CFCs (Growth Capped)"]
    },
    {
      id: "CFC Art. 18", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "neu", impactLabel: "Product Scope",
      rule: "Single-Borrower Consumer Loan Cap of RMB 200,000 (Excluding Mortgages)",
      summary: "Article 18 limits individual consumer finance loans to RMB 200,000 per borrower, strictly excluding residential mortgages and auto loans (unless separately permitted), anchoring CFCs to granular small-ticket consumption credit.",
      luDetail: "PACF's average single drawdown was just RMB 8,888 in FY2025 (16.3-month revolver / 35.6-month installment), making PACF's book ultra-granular with 1.2%–1.3% NPL ratio—far smaller ticket than Lufax's legacy RMB 198k–445k SBO loans.",
      players: ["Lufax / PACF (RMB 8.9k Avg Ticket)", "All 31 Licensed CFCs (Uniform)"]
    },
    {
      id: "CFC Arts. 41 & 44–49", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "pos", impactLabel: "Compliance Edge",
      rule: "Independent Risk Review (Art. 41), Partner Whitelisting (Arts. 44–45) & Outsourcing Controls",
      summary: "Article 41 requires CFCs to independently carry out loan risk review and prohibits outsourcing core credit approval; Articles 44–49 mandate cooperative partner whitelisting, full borrower data capture, and annual partner audits.",
      luDetail: "Unlike standalone CFCs dependent on third-party loan brokers, PACF leverages Lufax's own direct-sales team (building a dedicated salaried-customer direct sales channel), in-house risk models (CRO Jianbo Cheng, ex-JD/Ant/FICO), and Ping An ecosystem referrals.",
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
      luDetail: "Favors well-capitalized, low-NPL CFCs (PACF: 14.1% CAR, 1.3% NPL, RMB 5B capital; note Dec 8, 2026 Shanghai NFRA administrative penalty 沪金罚决字〔2026〕237号 of RMB 1.0M on PACF plus RMB 60k on a former post-loan manager [238号] for inadequate post-loan management & information disclosure—0.08% of FY25 profit, worth monitoring for rating hygiene).",
      players: ["Top-Tier CFCs (Ant, Zhaolian, Mashang, PACF)", "Bottom-Quartile CFCs (Constrained)"]
    },
    {
      id: "CFC Arts. 51–55", layer: "cfc2024", layerName: "NFRA Order [2024] No. 4 (CFC Measures)", status: "Enacted Law (Eff. Apr 18, 2024)",
      impact: "neu", impactLabel: "Consumer Protection",
      rule: "Mandatory Annualized Rate Disclosure, Consumer Protection Governance & Ban on Bundled Fees",
      summary: "Chapter 7 (Articles 51–59; core clauses Arts. 51–55) embeds consumer protection into CFC governance and board oversight, requires prominent disclosure of annualized interest rates and key contract terms, prohibits forced bundling of insurance/membership products, and requires sound consumer complaint-handling mechanisms.",
      luDetail: "PACF's average loan APR tracked 19.7% (FY23) -> 17.6% (FY24) -> 17.2% (FY25) -> 19.0% (Q2 26) -> 16.4% (Q3 26)—well below the 24% SPC financial-trial reference with zero reliance on 36% 'benefit-package' grey fees.",
      players: ["Lufax / PACF (16.4% Q3 Avg APR)", "High-APR Platforms (Severe Compression)"]
    },
    {
      id: "CFC License Scarcity", layer: "cfc2024", layerName: "China Lianhe Credit Rating Analysis (2026)", status: "Industry Commentary (Jan / Sep 2026)",
      sourceType: "Credit Rating Agency Report",
      sourceLabel: "Lianhe Credit Rating 2026 CFC Sector Report (PDF)",
      sourceUrl: "https://www.lhratings.com/uploads/file/20260928/g480c8840a4.pdf",
      impact: "pos", impactLabel: "Exit Barrier / Scarcity",
      rule: "No Recent Greenfield CFC Approvals; Industry Expansion Primarily via M&A / Restructuring",
      summary: "China Lianhe Credit Rating (Jan & Sep 2026) notes that China has not approved new greenfield CFC licenses for years (remaining at 31 licensed firms with RMB 1.48T YE25 total assets per China Banking Association), meaning non-licensed fintechs primarily face M&A/restructuring routes subject to strict NFRA shareholder vetting.",
      luDetail: "Reinforces the practical scarcity value of PACF's national license (note: this is rating-agency market commentary, not a statutory ban inside NFRA Order [2024] No. 4). Public fintech peers QFIN, FINV, LX, and XYF cannot easily replicate PACF's interbank balance-sheet model.",
      players: ["Lufax / PACF (Scarce Asset)", "Unlicensed Listed Fintechs (High Entry Barrier)"]
    },
    {
      id: "CFC Fiscal Subsidy", layer: "cfc2024", layerName: "MOF/PBOC/NFRA Policy (Aug 2025)", status: "Active Policy (2025–2026)",
      sourceType: "Official Policy / 36Kr Report",
      sourceLabel: "Consumer Loan Fiscal Subsidy Coverage (36Kr)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "mix", impactLabel: "Watch Item (Big-4 Tier)",
      rule: "Personal Consumer Loan Fiscal Interest Subsidy Program Favors State Banks & Top 4 CFCs",
      summary: "Beijing's Aug 2025 consumer-loan interest subsidy scheme initially designated the 6 state banks, 12 joint-stock banks, WeBank, and 4 major CFCs (incl. Ant CF) as participating institutions (later expanded to 3A+ rated CFCs in 2026)—excluding regional banks and unlicensed loan facilitators.",
      luDetail: "While initial fiscal subsidies favored state banks and the top 4 CFCs (squeezing regional banks out of consumer credit), PACF benefits as a tier-1 licensed CFC serving near-prime salaried borrowers at 16.4% APR where state banks rarely underwrite.",
      players: ["Big 6 Banks & Top 4 CFCs (Direct)", "Lufax / PACF (Near-Prime Adjacent)", "Regional Banks & Unlicensed (Excluded)"]
    },

    /* === LAYER 2: NFRA 金规〔2025〕9号 — LOAN FACILITATION NEW RULES (10 Entries) === */
    {
      id: "Doc 9 — Arts. 3–4", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Major Share Tailwind",
      rule: "Commercial Bank Headquarters Management (Art. 3) & Public Whitelist Disclosure (Art. 4)",
      summary: "Articles 3 and 4 mandate that commercial bank headquarters centrally manage internet loan-facilitation risk and publicly disclose whitelists of all cooperative platform operators and credit-enhancement providers; banks are barred from cooperating with unlisted entities after Oct 1, 2025.",
      luDetail: "Triggered a sharp bank retreat from mid-tier and unlicensed facilitators in 2026 (QFIN vol -40.6%, FINV China vol -66.8%, LX -76.2%, XYF -87.1%). Lufax's 87 partner institutions (80 banks + 7 trusts at YE25) maintained stable credit quotas and cut Lufax's SBO funding cost by 80 bps YoY to 3.6%.",
      players: ["Lufax (87 Partners at YE25)", "QFIN / FINV / LX / XYF (Severe Whitelist Squeeze)", "Tail Platforms (Eliminated)"]
    },
    {
      id: "Doc 9 — Art. 5", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Risk-Return Alignment",
      rule: "Bank–Partner Risk Sharing, Cost Control, Payment Timing & Risk-Adjusted Return Monitoring",
      summary: "Article 5 requires commercial banks to establish equal, risk-sharing partnerships with platform operators and credit-enhancement providers, control business costs, manage fee payment timing, and continuously monitor risk-adjusted net returns.",
      luDetail: "Forces banks to terminate uneconomic or opaque facilitation partnerships and concentrate credit lines with disciplined, licensed institutional partners like Lufax (credit-enhancement fee restrictions sit in Art. 6 & borrower disclosure in Art. 9; separate CBIRC/PBOC clearing rules bar platform fund pooling, as seen in Juzi Digital's June 2026 investigation).",
      players: ["Lufax (Institutional Risk Alignment)", "High-Cost Facilitators (Bank Exits)", "Juzi Digital (Separate Clearing Violations)"]
    },
    {
      id: "Doc 9 — Art. 6", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Pricing & Fee Tightening",
      rule: "All-In Comprehensive Financing Cost, Ban on Extra/Disguised Credit-Enhancement Fees & SPC Cross-Reference",
      summary: "Article 6 requires banks to set fee standards/ranges, fold credit-enhancement fees into the borrower's comprehensive financing cost, bar platforms or guarantors from charging extra undisclosed fees or disguising higher credit-enhancement fee rates, disclose the cost range, and ensure compliance with '《最高人民法院关于进一步加强金融审判工作的若干意见》等有关规定'. Note: no numeric '24%' appears inside Doc 9 itself; the 24% reference comes from the 2017 SPC financial-trial guidance (distinct from the 2020 private-lending 4x LPR rule).",
      luDetail: "Lufax voluntarily capped all new loans at ≤24% APR back in September 2020 (current Rongyi avg 20.3%, PACF avg 16.4%). By pulling credit-enhancement fees inside bank-disclosed all-in cost and curbing 'dual-financing' (双融担) fee padding (alongside Art. 9 borrower disclosures), Doc 9 crushed >24%–36% bundled models—though any future shift of financial-institution judicial guidance toward 4x LPR remains a key watch item.",
      players: ["Lufax (Already ≤24% Since 2020)", "LX / XYF / High-APR Peers (Existential Hit)", "QFIN / FINV (Severe Take-Rate Compression)"]
    },
    {
      id: "Doc 9 — Art. 7", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "mix", impactLabel: "Operational Friction",
      rule: "Independent Bank Risk Approval & Ban on Platform-Mandated Approval-Rate Floors",
      summary: "Requires partner banks to independently obtain borrower income/debt/credit-bureau data and conduct autonomous risk underwriting; prohibits loan facilitators from setting minimum approval-rate floors in cooperation agreements.",
      luDetail: "Raises compliance friction across all bank-funded off-BS loan facilitation (including Lufax's Rongyi off-BS book), reinforcing Lufax's strategic pivot toward on-balance-sheet PACF lending where PACF IS the licensed lender itself.",
      players: ["Lufax SBO Off-BS (Moderate Friction)", "Lufax PACF On-BS (Insulated)", "Pure Loan Facilitators (High Friction)"]
    },
    {
      id: "Doc 9 — Art. 8", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "pos", impactLabel: "Capital-Strength Win",
      rule: "Unified Bank Credit Line & Quarterly Solvency Audits of Financing Guarantee Providers",
      summary: "Requires banks to fold guarantee partners into unified credit limits, evaluate their claim-paying capacity at least quarterly, and verify statutory registered capital and leverage multiples under Decree No. 683 (especially for cross-province guarantees).",
      luDetail: "Ping An Rongyi (Jiangsu) Financing Guarantee held RMB 29.5B net assets at YE25 (US$3.11B registered capital; licensed across 29 provinces; 3.6x leverage at YE25, down to 3.2x at Jun 30, 2026 vs. the 10x–15x statutory cap)—comfortably clearing bank quarterly solvency audits that squeeze thinly capitalized guarantee companies.",
      players: ["Lufax Guarantee Sub (3.2x Jun 26 Lev / ¥29.5B YE25 Net Assets)", "Small Guarantee Cos (Cut Off by Banks)"]
    },
    {
      id: "Doc 9 — Art. 9(a)", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "neu", impactLabel: "Transparency Baseline",
      rule: "Full Upfront Disclosure of Lender, Guarantee Fee, All-In APR & Zero Undisclosed Charges",
      summary: "Mandates itemized upfront disclosure of funding lender, annualized loan interest rate, guarantee provider, guarantee fee rate, all-in annualized financing cost, and default charges—strictly banning any fee outside disclosed items.",
      luDetail: "Fully aligned with Lufax's single-entity transparent pricing disclosure; eliminates opaque 'consulting/VIP membership' fee tricks used by grey-market apps.",
      players: ["Lufax (Compliant)", "Grey-Market Apps (Eliminated)"]
    },
    {
      id: "Doc 9 — Art. 9(b)", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "high", impactLabel: "Near-Term SBO Drag",
      rule: "Bank Oversight of Post-Loan Collections & Mandatory Termination for Abusive Collectors",
      summary: "Requires banks to monitor post-loan collection compliance of cooperative platforms and terminate cooperation immediately if severe collection violations occur.",
      luDetail: "In Q3 2026, industry-wide collection tightening pushed Lufax's SBO C-M3 flow rate up from 1.0% to 1.2% (even as SBO DPD 30+ improved 5.8% -> 5.5% and DPD 90+ improved 3.7% -> 3.2%). Lufax still maintains 4,056 in-house post-origination/collection staff (Jun 30, 2026 H1 Interim p. 10—trimmed -9.9% / -445 staff in H1 2026 from 4,501 at YE25).",
      players: ["Lufax (4,056 In-House Staff — Cut 10% in H1)", "Outsourced-Collection Peers (Severe Recovery Drop)"]
    },
    {
      id: "Doc 9 — Art. 10", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Loan Facilitation Rules)", status: "Enacted Notice (Eff. Oct 1, 2025)",
      impact: "mix", impactLabel: "Sector-Wide Scope",
      rule: "Applies by Reference to Trust Companies, Consumer Finance Companies & Auto Finance",
      summary: "Extends all Document No. 9 whitelist, cost-disclosure, and credit-enhancement rules to foreign bank branches, trust companies, CFCs, and auto finance firms starting Oct 1, 2025.",
      luDetail: "Closes the 'trust-channel loophole' that unlicensed platforms tried to use for >24% loans in 2024–2025. Because PACF prices at 16.4% and Lufax trusts already operate ≤24%, Lufax faces minimal structural disruption relative to high-APR trust facilitators.",
      players: ["Lufax / PACF (Low Impact)", "High-APR Trust Facilitators (Closed Out)"]
    },
    {
      id: "Doc 9 — Spillover", layer: "doc9", layerName: "NFRA 金规〔2025〕9号 (Secondary Market Impact)", status: "Active 2026 Shock",
      sourceType: "Earnings Call Commentary (Q2/Q3 2026)",
      sourceLabel: "Lufax Q2/Q3 2026 Earnings Transcripts",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526434692/d380551dex991.htm",
      impact: "neg", impactLabel: "Short-Term Credit Contagion",
      rule: "Liquidity Withdrawal From Subprime Borrowers Triggers Cross-Platform Default Contagion",
      summary: "As Document No. 9 shut down >24% subprime lenders across China in late 2025–2026, multi-platform borrowers who previously rolled over debt across 36% apps lost refinancing liquidity—causing industry-wide delinquency spikes even at compliant lenders.",
      luDetail: "CEO Xiang Ji explicitly noted on both Q2 and Q3 2026 calls that reduced credit supply to high-risk long-tail borrowers temporarily hurt repayment capacity on legacy SBO vintages—a short-term shakeout pain that cleans up borrower leverage over 12–18 months.",
      players: ["Lufax SBO Legacy Book (Temporary Drag)", "QFIN / FINV / LX (Severe Contagion)"]
    },
    {
      id: "Doc 9 — Regional Banks", layer: "doc9", layerName: "NFRA Enforcement (2025–2026)", status: "Press-Reported Trend",
      sourceType: "Financial Press Analysis",
      sourceLabel: "36Kr Regional Bank Retreat Analysis (Nov 2025)",
      sourceUrl: "https://m.36kr.com/p/3546530296180870",
      impact: "pos", impactLabel: "Long-Term Share Gain",
      rule: "City & Rural Commercial Banks Sever Loan-Facilitation Ties After Regulatory Fines",
      summary: "Following NFRA penalties on banks for lax internet-loan oversight, dozens of small regional banks terminated external loan-facilitation partnerships altogether rather than risk compliance fines.",
      luDetail: "Starves non-licensed platforms of marginal bank funding while leaving Lufax's PACF (self-funded via interbank/bonds/ABS + shareholder deposits) and top-80 bank relationships intact to absorb prime/near-prime credit demand.",
      players: ["Lufax / PACF (Winner)", "Small Facilitators (Funding Starvation)"]
    },

    /* === LAYER 3: MICROLOAN & FINANCING GUARANTEE RULES (6 Entries) === */
    {
      id: "Micro Art. 20", layer: "micro", layerName: "NFRA 金规〔2024〕26号 (Microloan Measures)", status: "Enacted Law (Eff. Dec 31, 2024; pub. Jan 17, 2025)",
      impact: "neg", impactLabel: "Caps Microloan Leverage",
      rule: "5x Total External Leverage Ceiling (1x Bank/Shareholder + 4x Standardized Bonds/ABS)",
      summary: "Article 20 caps online microloan companies' non-standard external borrowing (bank & shareholder loans) at ≤1x prior-year net assets and standardized debt (bonds/ABS) at ≤4x prior-year net assets (total 5x external debt max), with a 2-year transition period (20-F pp. 36, 120).",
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
      luDetail: "Explains why a microloan license is NOT a substitute for a CFC license: QFIN CFO Alex Xu stated he expects QFIN's on-balance-sheet microloan business (35.0% net / ~38% gross of book) to be priced at 4x LPR by end-2027, whereas PACF is a licensed non-bank financial institution regulated under NFRA Order [2024] No. 4 rather than microloan rules.",
      players: ["Lufax Microloan Sub (Pricing Drag)", "Lufax PACF (CFC Regime — Distinct From Microloans)", "QFIN / Microloan-Reliant Peers (Severe Squeeze)"]
    },
    {
      id: "Micro Arts. 10 & 21", layer: "micro", layerName: "NFRA 金规〔2024〕26号 (Microloan Measures)", status: "Enacted Law (Eff. Dec 31, 2024; pub. Jan 17, 2025)",
      impact: "pos", impactLabel: "Kills Shell Rentals",
      rule: "Local-Area Mandate (Art. 10) & Ban on License Renting / Prohibited Conduct (Art. 21)",
      summary: "Article 10 restricts microloan companies to their approved operating region (banning unlicensed cross-province lending); Article 21 prohibits deposits, renting or lending out microloan licenses ('出借牌照') as pass-through shells to unlicensed fintech platforms, and transferring lending business to unlicensed parties (rate/fee disclosure and upfront fee bans sit separately in Arts. 16 & 34).",
      luDetail: "Shuts down one of the last workarounds used by unlicensed online lenders—driving clean credit demand toward nationally licensed institutions like PACF.",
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
      id: "Guar Asset Ratio", layer: "micro", layerName: "2018 Guarantee Four Supporting Systems (Asset Ratio Measures)", status: "Active Regulatory Floor (Eff. Apr 2018)",
      sourceType: "CBIRC 2018 Supporting System / 20-F p. 116",
      sourceLabel: "Lufax FY2025 20-F p. 116 (SEC)",
      sourceUrl: "https://www.sec.gov/Archives/edgar/data/1816007/000119312526194102/d88899d20f.htm",
      impact: "high", impactLabel: "Trapped Capital Constraint",
      rule: "Level I + Level II Liquid Financial Assets Must Be ≥70% of Adjusted Total Assets",
      summary: "Under the 2018 Financing Guarantee Four Supporting Systems (Measures for the Administration of Asset Proportions of Financing Guarantee Companies, implementing Decree No. 683), financing guarantee companies must hold ≥70% of adjusted total assets in high-grade Level I/II liquid financial assets (cash, deposits, gov/policy bonds, AAA debt).",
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
      luDetail: "Lufax recognized RMB 1.05B WHT tax expense in FY2024 and RMB 633M in FY2025 (of which RMB 330M remained unpaid in deferred tax liabilities at Dec 31, 2025, Note 23(c)), and accrued fresh WHT in Q3 2026 to fund the Oct 2026 An Ke CPN cash redemption. Our 2031 model explicitly charges ordinary 10% statutory WHT on 2028–2031 dividends (reducing net cash received by 10%) plus stylized RMB 340.6M WHT on the Oct 2027 PAOH CPN redemption.",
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
      rule: "Criminal Investigation Into Juzi Digital Technology (桔子数科, ~RMB 130B Cumulative Historical Volume) Triggers Nationwide Crackdown",
      summary: "On June 29, 2026, Yingkou Public Security Bureau launched a criminal investigation into major loan facilitator Juzi Digital (Juduoduo/Juxiaohua) for intercepting borrower repayments, >36% APRs, forced fees, and abusive collections—causing banks and collection agencies nationwide to freeze operations in July–Sept 2026. Press reports put the platform's cumulative historical transaction volume near RMB 130B, with an active balance of more than RMB 30B. Reports also indicate PACF had removed Juzi from its funding-partner list by April 2026, before the June 29 raid.",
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
