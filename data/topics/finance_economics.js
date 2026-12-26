/* Finance & Economics (Tier-II Paper-III — AAO posts ONLY) — Structured Atlas */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.FE = [
  {
    id: "fe-acc", subject: "FE", tier: "Tier-II Paper-III (AAO only)", status: "Core", estMin: 35,
    title: "Financial Accounting Basics",
    summary: "Nature, scope, limitations, GAAP, single & double entry, books of original entry, bank reconciliation, journal, ledgers, trial balance, rectification of errors, manufacturing/trading/P&L appropriation, balance sheet, capital vs revenue expenditure, depreciation, inventory valuation, non-profit accounts, bills of exchange, and self-balancing ledgers.",
    subtopics: ["GAAP & accounting concepts", "Single & double entry", "Bank reconciliation", "Journal, ledger, trial balance & rectification of errors", "Manufacturing/Trading/P&L appropriation & Balance Sheet", "Capital vs revenue expenditure", "Depreciation & inventory valuation", "Non-profit accounts, bills of exchange & self-balancing ledgers"],
    prerequisites: [],
    coreRule: "Accounting Equation: Assets = Liabilities + Owner's Equity (Capital).",
    facts: [
      "Real Account: Debit what comes in, Credit what goes out.",
      "Personal Account: Debit the receiver, Credit the giver.",
      "Nominal Account: Debit all expenses & losses, Credit all incomes & gains."
    ],
    trap: "A matching Trial Balance does NOT guarantee zero accounting errors (e.g., error of omission won't break the balance)."
  },
  {
    id: "fe-audit", subject: "FE", tier: "Tier-II Paper-III (AAO only)", status: "Core", estMin: 25,
    title: "Auditing & CAG Governance",
    summary: "Purpose and types of auditing, internal audit, government expenditure audit, and role of CAG (Art. 148–151).",
    subtopics: ["Meaning & objectives of auditing", "Internal vs statutory audit", "CAG powers & duties", "Audit of government receipts & expenditure"],
    prerequisites: ["fe-acc", "ga-polity"],
    coreRule: "CAG (Article 148) is appointed by the President and audits all receipts and expenditure of the Union and States.",
    facts: [
      "CAG reports are placed before Parliament/State Legislatures and examined by the Public Accounts Committee (PAC).",
      "CAG term: 6 years or up to age 65, whichever is earlier.",
      "CAG is often called the guardian of the public purse."
    ],
    trap: "CAG audits spending AFTER it happens (post-audit in India); it does not approve spending in advance."
  },
  {
    id: "fe-micro", subject: "FE", tier: "Tier-II Paper-III (AAO only)", status: "Core", estMin: 35,
    title: "Microeconomics: Demand, Supply & Markets",
    summary: "Law of demand & supply, elasticity, production & cost curves, and market forms (perfect competition, monopoly, oligopoly).",
    subtopics: ["Law of demand & supply", "Price elasticity", "Production & cost (FC, VC, MC, AC)", "Market structures"],
    prerequisites: ["ga-econ"],
    coreRule: "Law of Demand: other things equal, when price rises, quantity demanded falls.",
    facts: [
      "Total Cost (TC) = Fixed Cost (FC) + Variable Cost (VC).",
      "Marginal Cost (MC) = change in Total Cost from producing one extra unit.",
      "Perfect competition: many sellers, identical products, price taker."
    ],
    trap: "Change in price causes movement ALONG the demand curve; change in income/taste SHIFTS the whole curve."
  },
  {
    id: "fe-macro", subject: "FE", tier: "Tier-II Paper-III (AAO only)", status: "Core", estMin: 35,
    title: "Macroeconomics: National Income, Money & Inflation",
    summary: "GDP/GNP/NNP, population/poverty/unemployment, 1991 LPG reforms & disinvestment, RBI, commercial/RRB/payment banks, monetary & fiscal policy, budget/fiscal deficit, FRBM Act 2003, and IT in governance.",
    subtopics: ["Indian economy sectors, national income, population, poverty & unemployment", "Infrastructure", "Economic reforms since 1991 (LPG & disinvestment)", "RBI, commercial/RRB/payment banks", "Monetary & fiscal policy", "FRBM Act 2003", "Role of IT in governance"],
    prerequisites: ["fe-micro"],
    coreRule: "Repo Rate up → borrowing cost up → money supply slows → helps cool inflation.",
    facts: [
      "GDP = total value of final goods & services produced within a country's borders in a year.",
      "CRR = share of deposits banks keep with RBI (no interest). SLR = share kept in liquid assets like gold/gov bonds.",
      "Keynesian view stresses aggregate demand in boosting employment during recessions."
    ],
    trap: "Intermediate goods (like flour sold to a bakery) are NOT counted separately in GDP to avoid double counting."
  },
  {
    id: "fe-pub", subject: "FE", tier: "Tier-II Paper-III (AAO only)", status: "Core", estMin: 30,
    title: "Public Finance, Fiscal Policy & International Trade",
    summary: "Direct/indirect taxes, fiscal deficit, public debt, federal finance, Balance of Payments (BoP), and WTO.",
    subtopics: ["Tax vs non-tax revenue", "Fiscal & primary deficit", "Federal finance & Finance Commission", "Balance of Payments & exchange rates", "WTO basics"],
    prerequisites: ["fe-macro"],
    coreRule: "Primary Deficit = Fiscal Deficit − Interest Payments.",
    facts: [
      "Finance Commission (Article 280) recommends tax-sharing between Centre and States.",
      "Balance of Payments tracks Current Account (goods, services, transfers) and Capital Account (investments, loans).",
      "GST is an indirect destination-based tax."
    ],
    trap: "A trade deficit only counts goods; Current Account deficit also includes services and remittances."
  }
];
