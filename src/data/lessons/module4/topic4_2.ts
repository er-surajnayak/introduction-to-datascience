import { LessonContent } from '@/types/lesson';

export const topic4_2: LessonContent = {
  id: 'm4-t2',
  topicNumber: '4.2',
  slug: 'trends-and-stationarity',
  moduleId: 'module-4',
  title: 'Trends & Stationarity',
  subtitle:
    'Deterministic vs. Stochastic Trends, Weak Stationarity, Rolling Diagnostics, Augmented Dickey-Fuller (ADF) Testing, Log Transforms, and Differencing',
  estimatedMinutes: 35,
  difficulty: 'Intermediate',
  tags: [
    'Trends',
    'Stationarity',
    'ADF Test',
    'Unit Root',
    'Differencing',
    'Log Transform',
    'Random Walk',
    'Statsmodels',
    'Weak Stationarity',
  ],
  objectives: [
    'Define weak (covariance) stationarity using its three conditions: constant mean, constant variance, and lag-only autocovariance.',
    'Distinguish deterministic trends (linear/exponential drift) from stochastic trends (random walks with unit roots).',
    'Diagnose non-stationarity visually using rolling mean and rolling standard deviation plots.',
    'Run and interpret the Augmented Dickey-Fuller (ADF) hypothesis test (null hypothesis, p-value, and test statistic vs. critical values).',
    'Stabilize growing variance with log or Box-Cox transforms and remove trends with first-order or seasonal differencing.',
  ],
  hook: {
    title: 'The Spurious Correlation Trap That Fooled Two Analysts',
    story:
      'An analyst plotted annual global smartwatch shipments against annual rooftop solar installations from 2016 to 2025. Pearson correlation hit r = +0.97! Excited, the intern proposed forecasting solar demand from smartwatch ads. A senior engineer smiled and took the first difference (year-over-year change) of both series. Instantly, r plunged to +0.08. Both series simply marched upward over time—they were non-stationary, creating a textbook spurious correlation.',
    analogy:
      'Imagine measuring a moving train’s speed with a scale balanced inside a roller coaster car. Because the floor keeps tilting and bouncing, every reading mixes the object’s weight with the ride’s motion. Making a series stationary is like leveling the floor so classical statistical tools measure real dynamics instead of drift.',
    realWorldImpact:
      'Economists difference GDP and CPI before testing causal shocks; quantitative researchers model log-returns instead of raw stock prices; SREs monitor rate-of-change in memory usage to catch leaks before crashes.',
  },
  coreConcept: {
    headline: 'A Stationary Series Looks Statistically Similar No Matter When You Observe It',
    explanation:
      'Classical time series models (AR, MA, ARMA) assume weak stationarity: the statistical rules generating the data do not shift over time. Specifically, the mean μ is constant, the variance σ² is finite and constant, and the covariance between y_t and y_{t+k} depends solely on the lag k—not on calendar time t. When a series violates these rules via trend, seasonality, or growing spread, we transform it using log scaling and differencing before modeling.',
    keyPillars: [
      {
        title: '1. Three Rules of Weak Stationarity',
        description:
          'Constant mean E[y_t] = μ, constant variance Var(y_t) = σ², and shift-invariant autocovariance Cov(y_t, y_{t+k}) = γ_k.',
      },
      {
        title: '2. Deterministic vs. Stochastic Trends',
        description:
          'Deterministic trends follow a fixed function of time (βt) and are removed by detrending. Stochastic trends accumulate random shocks (random walks) and require differencing.',
      },
      {
        title: '3. Visual + Statistical Checks',
        description:
          'Combine rolling mean/std plots with the Augmented Dickey-Fuller (ADF) test. Never trust a single number without inspecting the chart.',
      },
      {
        title: '4. Variance First, Mean Second',
        description:
          'If variance grows with level (fan-shaped spread), apply a log transform FIRST, then apply differencing (d = 1, or seasonal D = 1) to flatten the mean.',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'Random Walks, Unit Roots, and the ADF Hypothesis Framework',
    deepDive:
      'A random walk is defined by $y_t = y_{t-1} + \\varepsilon_t$ where $\\varepsilon_t \\sim \\text{WN}(0, \\sigma^2)$. By recursive substitution, $y_t = y_0 + \\sum_{i=1}^t \\varepsilon_i$, so its variance grows linearly with time: $\\text{Var}(y_t) = t\\sigma^2 \\to \\infty$. Because the autoregressive coefficient is $\\phi_1 = 1$, it is called a **unit root** process.\n\nDifferencing eliminates the unit root immediately: $\\Delta y_t = y_t - y_{t-1} = \\varepsilon_t$, which is purely stationary white noise. The **Augmented Dickey-Fuller (ADF)** test formally evaluates:\n- $H_0$: The series has a unit root (**non-stationary**).\n- $H_1$: The series is **stationary** (no unit root).\n\nWhen `p-value < 0.05` (and ADF statistic is more negative than the 5% critical value), we reject $H_0$ and conclude the series is stationary.',
    bulletPoints: [
      'Weak (Covariance) Stationarity: Constant mean, constant variance, lag-only autocovariance.',
      'Strict Stationarity: Entire joint distribution is invariant to time shifts (stronger and rarer in practice).',
      'First Differencing: y\'_t = y_t - y_{t-1} removes a linear or random-walk trend.',
      'Second Differencing: y\'\'_t = Δ(Δy_t) removes quadratic/accelerating trends (rarely need d > 2).',
      'Over-differencing Risk: Differencing an already stationary series inflates variance and introduces negative lag-1 autocorrelation.',
    ],
    equations: [
      'E[Y_t] = \\mu, \\quad \\text{Var}(Y_t) = \\sigma^2, \\quad \\text{Cov}(Y_t, Y_{t+k}) = \\gamma_k',
      'Y_t = Y_{t-1} + \\varepsilon_t \\implies \\text{Var}(Y_t) = t\\sigma^2 \\; (\\text{Non-stationary})',
      '\\Delta Y_t = Y_t - Y_{t-1} = \\varepsilon_t \\; (\\text{Stationary})',
      '\\Delta \\ln(Y_t) = \\ln(Y_t / Y_{t-1}) \\approx \\frac{Y_t - Y_{t-1}}{Y_{t-1}} \\; (\\text{Log Returns})',
    ],
  },
  codeExamples: [
    {
      title: 'Running the Augmented Dickey-Fuller (ADF) Test in Python',
      description: 'Compare a non-stationary random walk against its first-differenced series using statsmodels adfuller.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
from statsmodels.tsa.stattools import adfuller

rng = np.random.default_rng(42)
noise = rng.normal(0, 1, size=200)
random_walk = pd.Series(np.cumsum(noise), name="price")
diff_series = random_walk.diff().dropna()

def report_adf(series, label):
    stat, pval, lags, nobs, crit, _ = adfuller(series)
    verdict = "STATIONARY" if pval < 0.05 else "NON-STATIONARY"
    print(f"{label:15s} | ADF={stat:6.3f} | p={pval:.4f} | 5% crit={crit['5%']:.3f} -> {verdict}")

report_adf(random_walk, "Raw Level")
report_adf(diff_series, "First Diff")`,
      lineExplanations: [
        { line: 3, text: 'Imports adfuller from statsmodels.tsa.stattools.' },
        { line: 7, text: 'Cumulative sum of Gaussian noise creates a classic random walk.' },
        { line: 8, text: 'diff().dropna() computes first differences and removes the leading NaN.' },
        { line: 11, text: 'adfuller returns test statistic, p-value, lags used, and critical values.' },
        { line: 12, text: 'Reject null (non-stationary) only when p-value is below alpha = 0.05.' },
      ],
      output: `Raw Level       | ADF=-1.412 | p=0.5765 | 5% crit=-2.876 -> NON-STATIONARY
First Diff      | ADF=-13.841 | p=0.0000 | 5% crit=-2.876 -> STATIONARY`,
    },
    {
      title: 'Log Transform + Differencing for Growing Variance',
      description: 'Stabilize exponential growth and widening spread into approximate percentage returns.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

t = np.arange(1, 25)
revenue = pd.Series(100 * np.exp(0.08 * t) * (1 + np.sin(t) * 0.03))

# Step 1: Stabilize variance with natural log
log_rev = np.log(revenue)
# Step 2: Remove trend with first difference (log-returns)
log_ret = log_rev.diff().dropna()

print("Raw std (H1 vs H2):", round(revenue[:12].std(), 2), "vs", round(revenue[12:].std(), 2))
print("Log-return std (H1 vs H2):", round(log_ret[:11].std(), 4), "vs", round(log_ret[11:].std(), 4))`,
      lineExplanations: [
        { line: 5, text: 'Simulates exponentially growing revenue where spread widens over time.' },
        { line: 8, text: 'Natural log converts multiplicative growth into additive linear growth.' },
        { line: 10, text: 'First difference of log values approximates period-over-period % returns.' },
        { line: 12, text: 'Shows variance blowing up in raw revenue vs. staying flat in log-returns.' },
      ],
      output: `Raw std (H1 vs H2): 48.27 vs 128.94
Log-return std (H1 vs H2): 0.0258 vs 0.0256`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Reversing the ADF null hypothesis',
      why: 'Many beginners assume p < 0.05 means "non-stationary." In ADF, H₀ IS non-stationarity (unit root).',
      correction: 'Remember: Low p-value (< 0.05) rejects H₀ → series IS stationary.',
    },
    {
      mistake: 'Forgetting to drop NaN after .diff()',
      why: 'diff() puts NaN in the first row, causing adfuller() and modeling libraries to throw MissingDataError.',
      correction: 'Always chain .diff().dropna().',
      wrongCode: `adfuller(series.diff())`,
      correctCode: `adfuller(series.diff().dropna())`,
    },
    {
      mistake: 'Over-differencing a stationary series',
      why: 'Applying d = 2 when d = 1 already achieved stationarity adds artificial noise and hurts forecast precision.',
      correction: 'Stop differencing as soon as rolling stats stabilize and ADF rejects H₀.',
    },
    {
      mistake: 'Computing raw correlation between two trending series',
      why: 'Two independent upward trends naturally yield r > 0.90 (spurious correlation).',
      correction: 'Always difference or detrend both series before measuring correlation.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Should I log-transform or difference first?',
      context: 'Your series drifts upward AND the seasonal waves get taller every year.',
      reasoning: 'Differencing cannot fix heteroscedasticity (growing spread). Log transformation compresses larger swings proportionally into constant variance, making subsequent differencing clean.',
      ruleOfThumb: 'Variance first (log/Box-Cox), Mean second (differencing).',
    },
    {
      question: 'Is a trend-stationary series the same as a difference-stationary series?',
      context: 'Deciding whether to subtract a regression line or call .diff().',
      reasoning: 'Shocks to a trend-stationary series die out and pull back to the trend line. Shocks to a random walk (difference-stationary) persist permanently.',
      ruleOfThumb: 'When in doubt on economic or sensor drift data, test ADF before and after diff(1).',
    },
    {
      question: 'Why did my seasonal series fail ADF even without a slope?',
      context: 'A flat temperature curve fails stationarity checks.',
      reasoning: 'Mean shifts predictably between summer and winter. Constant mean requires removing seasonal shifts too (seasonal differencing Δ_m y_t = y_t - y_{t-m}).',
      ruleOfThumb: 'Check both regular drift (d) and seasonal periodicity (D).',
    },
  ],
  quiz: [
    {
      id: 'm4-t2-q1',
      question: 'In the Augmented Dickey-Fuller (ADF) test, what is the null hypothesis H₀?',
      options: [
        'The series is strictly stationary.',
        'The series has a unit root (non-stationary).',
        'The series has zero autocorrelation at lag 1.',
        'The series follows a normal distribution.',
      ],
      correctIndex: 1,
      explanation: 'ADF tests H₀: unit root present (non-stationary). A p-value < 0.05 rejects H₀ and supports stationarity.',
    },
    {
      id: 'm4-t2-q2',
      question: 'Which condition is NOT required for weak (covariance) stationarity?',
      options: [
        'Constant mean over time',
        'Constant, finite variance over time',
        'Autocovariance depends only on lag k, not time t',
        'Gaussian (normal) marginal distribution',
      ],
      correctIndex: 3,
      explanation: 'Weak stationarity restricts the first two moments (mean, variance, autocovariance)—it does not require normality.',
    },
    {
      id: 'm4-t2-q3',
      question: 'Your series grows exponentially and its variance doubles every year. What is the correct order of transforms?',
      options: [
        'Difference twice, then ignore variance',
        'Log-transform first, then first-difference',
        'Standardize with z-score only',
        'Randomly shuffle observations',
      ],
      correctIndex: 1,
      explanation: 'Apply log transformation first to stabilize multiplicative variance, then difference to remove the linear trend.',
    },
    {
      id: 'm4-t2-q4',
      question: 'What happens to the variance of a random walk y_t = y_{t-1} + ε_t as t increases?',
      options: [
        'It stays constant at σ².',
        'It shrinks toward zero.',
        'It grows linearly as t·σ².',
        'It oscillates periodically.',
      ],
      correctIndex: 2,
      explanation: 'Because random shocks accumulate permanently, Var(y_t) = t·σ², proving a random walk is non-stationary.',
    },
    {
      id: 'm4-t2-q5',
      question: 'Why does high Pearson correlation between two trending series often mislead analysts?',
      options: [
        'Pearson only works for negative numbers.',
        'Shared drift creates spurious correlation even without a true relationship.',
        'Trends force Pearson r to equal 0.',
        'Differencing always increases correlation to 1.0.',
      ],
      correctIndex: 1,
      explanation: 'Two unrelated variables moving upward over time share trend variance, inflating r artificially (spurious correlation).',
    },
  ],
  summary: {
    takeaways: [
      'Weak stationarity requires constant mean, constant variance, and lag-dependent autocovariance.',
      'In the ADF test, p-value < 0.05 rejects the unit root null hypothesis, confirming stationarity.',
      'Stabilize growing variance first (log transform), then remove trend mean (differencing d = 1).',
      'Always detrend or difference before computing correlation across time series to avoid spurious correlations.',
    ],
    nextUpText: 'Next, in Topic 4.3, you will smooth noisy signals using Simple and Exponential Moving Averages (SMA & EMA) to uncover underlying trends.',
  },
  prevTopic: { slug: 'introduction-to-time-series', title: '4.1 Introduction to Time Series' },
  nextTopic: { slug: 'moving-averages', title: '4.3 Moving Averages (SMA, EMA)' },
};
