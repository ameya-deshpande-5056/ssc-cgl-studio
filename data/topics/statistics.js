/* Statistics (Tier-II Paper-II — JSO posts ONLY) — Structured Atlas */
window.SSC_TOPICS_PARTS = window.SSC_TOPICS_PARTS || {};
window.SSC_TOPICS_PARTS.ST = [
  {
    id: "st-collect", subject: "ST", tier: "Tier-II Paper-II (JSO only)", status: "Core", estMin: 30,
    title: "Collection, Classification & Presentation of Data",
    summary: "Primary vs secondary data, frequency distributions, histograms, ogives, and pie charts.",
    subtopics: ["Primary vs secondary data", "Sampling vs census", "Grouped frequency table", "Histogram, frequency polygon, ogive"],
    prerequisites: ["qa-di"],
    coreRule: "A cumulative frequency curve (ogive) helps locate the median graphically.",
    facts: [
      "Primary data is collected fresh for a purpose; secondary data is already published by others.",
      "Class mark (midpoint) = (Lower limit + Upper limit) / 2.",
      "In a histogram, bar area is proportional to frequency."
    ],
    trap: "Bar graphs have gaps between bars (categorical data); histograms have no gaps (continuous class intervals)."
  },
  {
    id: "st-central", subject: "ST", tier: "Tier-II Paper-II (JSO only)", status: "Core", estMin: 35,
    title: "Measures of Central Tendency, Dispersion & Correlation",
    summary: "Mean, median, mode, quartiles, deciles, percentiles, range, quartile/mean/standard deviation, moments, skewness, kurtosis, and correlation/regression (Spearman, multiple & partial for 3 variables).",
    subtopics: ["Mean, median, mode", "Quartiles, deciles & percentiles", "Range, quartile deviation, mean & standard deviation", "Relative dispersion", "Moments, skewness & kurtosis", "Karl Pearson, Spearman rank, multiple & partial correlation (3 variables)", "Simple regression"],
    prerequisites: ["st-collect", "qa-avg"],
    coreRule: "Empirical relation (moderately skewed): Mode ≈ 3 Median − 2 Mean.",
    facts: [
      "For positive numbers: AM ≥ GM ≥ HM.",
      "Standard Deviation (SD) = √Variance. Adding a constant does NOT change SD; multiplying by k multiplies SD by |k|.",
      "Correlation coefficient r always lies between −1 and +1."
    ],
    trap: "Correlation shows association, NOT necessarily cause and effect."
  },
  {
    id: "st-prob", subject: "ST", tier: "Tier-II Paper-II (JSO only)", status: "Core", estMin: 40,
    title: "Probability Theory & Distributions",
    summary: "Conditional probability, Bayes' theorem, random variables, Binomial, Poisson, Normal, and Exponential distributions.",
    subtopics: ["Basic & conditional probability", "Bayes' theorem", "Random variables", "Binomial, Poisson, Normal & Exponential distributions"],
    prerequisites: ["st-central"],
    coreRule: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For independent events, P(A ∩ B) = P(A)·P(B).",
    facts: [
      "Binomial mean = np, variance = npq (where q = 1 − p).",
      "Poisson distribution: mean = variance = λ.",
      "Normal distribution is symmetric around its mean (Mean = Median = Mode)."
    ],
    trap: "Mutually exclusive events (with non-zero probabilities) are NOT independent."
  },
  {
    id: "st-infer", subject: "ST", tier: "Tier-II Paper-II (JSO only)", status: "Core", estMin: 40,
    title: "Sampling Theory, Inference & ANOVA",
    summary: "Sampling techniques, sampling distribution, sample size, point & interval estimation, hypothesis testing (Z, t, Chi-square, F tests), and one-way/two-way ANOVA.",
    subtopics: ["Sampling techniques & sampling distribution", "Sample size determination", "Point & interval estimation", "Null/alternative hypotheses, Type I & II errors", "Z, t, Chi-square & F tests", "One-way & two-way ANOVA"],
    prerequisites: ["st-prob"],
    coreRule: "Type I error (α) = rejecting a true null hypothesis. Type II error (β) = failing to reject a false null hypothesis.",
    facts: [
      "Simple Random Sampling gives every unit an equal chance of selection.",
      "Stratified sampling splits population into homogeneous groups (strata), then samples from each.",
      "Chi-square test checks goodness-of-fit or independence of categorical attributes."
    ],
    trap: "A small p-value suggests strong evidence against the null hypothesis, not that the null hypothesis has 0% chance of being true."
  },
  {
    id: "st-ts", subject: "ST", tier: "Tier-II Paper-II (JSO only)", status: "Core", estMin: 30,
    title: "Time Series Analysis & Index Numbers",
    summary: "Trend, seasonal, cyclical, irregular components; moving averages; Laspeyres, Paasche & Fisher index numbers.",
    subtopics: ["4 components of time series", "Additive vs multiplicative model", "Moving average trend", "Laspeyres, Paasche & Fisher indices"],
    prerequisites: ["st-central"],
    coreRule: "Fisher's Ideal Index = √(Laspeyres × Paasche).",
    facts: [
      "Additive model: Y = T + S + C + I. Multiplicative model: Y = T × S × C × I.",
      "Laspeyres uses base-year quantities; Paasche uses current-year quantities.",
      "Consumer Price Index (CPI) measures average price changes paid by households."
    ],
    trap: "Do not confuse seasonal variation (repeats within a year) with cyclical variation (multi-year business cycles)."
  }
];
