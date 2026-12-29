import { LessonContent } from '@/types/lesson';

export const topic4_6: LessonContent = {
  id: 'm4-t6',
  topicNumber: '4.6',
  slug: 'autocorrelation-acf-pacf',
  moduleId: 'module-4',
  title: 'Autocorrelation & ACF/PACF Plots',
  subtitle:
    'Quantifying Temporal Memory: Autocovariance, ACF Correlograms, Partial Autocorrelation (PACF), Significance Bands, White Noise Diagnostics, and AR/MA Identification',
  estimatedMinutes: 50,
  difficulty: 'Advanced',
  tags: [
    'Autocorrelation',
    'ACF',
    'PACF',
    'Correlogram',
    'AR(p)',
    'MA(q)',
    'White Noise',
    'Statsmodels',
    'Ljung-Box',
  ],
  objectives: [
    'Compute sample autocorrelation ρ_k by comparing a series with its own k-lagged copy.',
    'Distinguish total autocorrelation (ACF) from direct partial autocorrelation (PACF) that removes intermediate lag effects.',
    'Interpret the ±1.96/√n 95% confidence band on correlograms to identify statistically significant spikes.',
    'Diagnose AR(p), MA(q), seasonal periodicity, white noise, and non-stationary random walks directly from ACF/PACF signatures.',
    'Verify model residuals using ACF plots and the Ljung-Box test in Python.',
  ],
  hook: {
    title: 'How One Correlogram Revealed a Hidden 24-Hour Bug in Our Forecast',
    story:
      'A smart-grid team built a linear model to forecast hourly power consumption and celebrated a low training RMSE. When they plotted the model’s residual ACF, every lag looked flat inside the blue noise band—except a towering spike at lag 24 (r₂₄ = +0.62)! Their model had completely missed yesterday’s same-hour correlation. One glance at the ACF plot caught a systematic daily pattern that summary metrics hid completely.',
    analogy:
      'Suppose today’s mood depends directly on yesterday’s mood, which depended on the day before. **ACF** measures the total echo between today and two days ago—including the indirect chain through yesterday. **PACF** mutes yesterday completely and asks: "Does two days ago STILL have a direct voice in today’s mood?"',
    realWorldImpact:
      'ACF and PACF are the primary diagnostic X-rays of Box–Jenkins ARIMA modeling, speech/signal processing, algorithmic trading mean-reversion detection, and residual validation across engineering systems.',
  },
  coreConcept: {
    headline: 'ACF Shows Total Memory; PACF Isolates Direct Lag Influence',
    explanation:
      'Autocorrelation measures the linear correlation of a time series with a lagged version of itself ($y_t$ vs. $y_{t-k}$). Plotting $\\rho_k$ across lags $k = 0, 1, 2, \\dots$ creates a **correlogram**. While **ACF** captures both direct and indirect ripple effects across lags, **PACF** removes the linear effect of all intervening lags ($1, \\dots, k-1$), revealing the exact autoregressive order $p$.',
    keyPillars: [
      {
        title: '1. Lag-0 Is Always +1.0',
        description:
          'Every series correlates perfectly with itself at zero lag (ρ₀ = 1). Always read significance starting from lag k = 1.',
      },
      {
        title: '2. ±1.96/√n Significance Bands',
        description:
          'For white noise of length n, sample autocorrelations fall inside ±1.96/√n roughly 95% of the time. Spikes outside indicate real structure.',
      },
      {
        title: '3. The Classic AR vs. MA Rule',
        description:
          'AR(p): ACF decays gradually, PACF cuts off sharply after lag p. MA(q): ACF cuts off sharply after lag q, PACF decays gradually.',
      },
      {
        title: '4. Slow Decay = Non-Stationary',
        description:
          'If ACF stays near +1.0 and drops slowly across 15+ lags, the series has a trend or unit root—difference it before fitting AR/MA.',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'Sample ACF, Durbin-Levinson PACF, and Box–Jenkins Signature Table',
    deepDive:
      'For a stationary series of length $n$ with sample mean $\\bar{y}$, the **sample autocorrelation** at lag $k$ is:\n\n$$\\hat{\\rho}_k = \\frac{\\sum_{t=k+1}^n (y_t - \\bar{y})(y_{t-k} - \\bar{y})}{\\sum_{t=1}^n (y_t - \\bar{y})^2}$$\n\nThe **partial autocorrelation** $\\phi_{kk}$ is the correlation between $(y_t - \\hat{y}_t)$ and $(y_{t-k} - \\hat{y}_{t-k})$ after regressing out intermediate lags $y_{t-1}, \\dots, y_{t-k+1}$. In practice it is computed efficiently via the **Durbin–Levinson recursion**.\n\n**Identification Cheat Sheet**:\n- **AR(p)**: ACF tails off geometrically (or damped sine); **PACF cuts off after lag p**.\n- **MA(q)**: **ACF cuts off after lag q**; PACF tails off.\n- **ARMA(p, q)**: Both ACF and PACF tail off gradually.\n- **White Noise**: All lags k ≥ 1 inside ±1.96/√n.\n- **Random Walk / Trend**: ACF decays very slowly near +1.0 → apply differencing `d = 1`.',
    bulletPoints: [
      'Lag scatter plots (y_t vs. y_{t-k}) visualize the exact bivariate cloud summarized by ACF(k).',
      'Seasonal spikes repeat at multiples of m (e.g., lags 12, 24, 36 for monthly data).',
      'Ljung-Box test checks jointly whether lags 1..h of residuals are indistinguishable from white noise (p > 0.05 is GOOD for residuals!).',
      'Remember: 1 in 20 lags (5%) can poke slightly outside the 95% band purely by chance.',
    ],
    equations: [
      '\\hat{\\rho}_k = \\frac{\\sum_{t=k+1}^n (y_t - \\bar{y})(y_{t-k} - \\bar{y})}{\\sum_{t=1}^n (y_t - \\bar{y})^2}',
      '\\text{95\\% CI (White Noise)} = \\pm \\frac{1.96}{\\sqrt{n}}',
      '\\text{AR(1): } y_t = \\phi_1 y_{t-1} + \\varepsilon_t \\implies \\rho_k = \\phi_1^k',
      '\\text{MA(1): } y_t = \\varepsilon_t + \\theta_1 \\varepsilon_{t-1} \\implies \\rho_1 = \\frac{\\theta_1}{1+\\theta_1^2},\\; \\rho_{k\\ge 2}=0',
    ],
  },
  codeExamples: [
    {
      title: 'Computing ACF, PACF & Ljung-Box Test in Python',
      description: 'Generate an AR(1) process (φ = 0.75), print ACF/PACF values, and test for remaining autocorrelation.',
      language: 'python',
      code: `import numpy as np
from statsmodels.tsa.stattools import acf, pacf
from statsmodels.stats.diagnostic import acorr_ljungbox

rng = np.random.default_rng(42)
n = 120
eps = rng.normal(0, 1, size=n)
y = np.zeros(n)
for t in range(1, n):
    y[t] = 0.75 * y[t - 1] + eps[t]

acf_vals = acf(y, nlags=6)
pacf_vals = pacf(y, nlags=6, method="ywm")
print("ACF (lags 0..6): ", np.round(acf_vals, 3))
print("PACF (lags 0..6):", np.round(pacf_vals, 3))

# Ljung-Box test: H0 = no autocorrelation (white noise)
lb = acorr_ljungbox(y, lags=[6], return_df=True)
print("\\nLjung-Box p-value:", round(float(lb["lb_pvalue"].iloc[0]), 6))`,
      lineExplanations: [
        { line: 10, text: 'Simulates an AR(1) series with strong positive memory φ = 0.75.' },
        { line: 12, text: 'acf() returns sample autocorrelations for lags 0 through 6.' },
        { line: 13, text: 'pacf() isolates direct lag correlation; lag 1 is huge, lags ≥ 2 vanish.' },
        { line: 18, text: 'Ljung-Box p < 0.05 rejects white noise—proving predictable memory exists.' },
      ],
      output: `ACF (lags 0..6):  [1.    0.732 0.514 0.328 0.2   0.101 0.014]
PACF (lags 0..6): [ 1.     0.732 -0.047 -0.07  -0.005 -0.035 -0.06 ]

Ljung-Box p-value: 0.0`,
    },
    {
      title: 'Plotting Side-by-Side ACF & PACF Correlograms',
      description: 'Standard Matplotlib + statsmodels diagnostic visualization for ARIMA order selection.',
      language: 'python',
      code: `import matplotlib.pyplot as plt
from statsmodels.graphics.tsaplots import plot_acf, plot_pacf

# Given a stationary series \`y_diff\` (after differencing):
fig, axes = plt.subplots(1, 2, figsize=(11, 4))
plot_acf(y_diff, lags=20, ax=axes[0], title="ACF (Check MA order q)")
plot_pacf(y_diff, lags=20, ax=axes[1], method="ywm", title="PACF (Check AR order p)")
plt.tight_layout()
plt.show()`,
      lineExplanations: [
        { line: 5, text: 'Creates a 1×2 canvas for comparing ACF and PACF side by side.' },
        { line: 6, text: 'plot_acf() draws stems plus the ±1.96/√n shaded blue 95% band.' },
        { line: 7, text: 'plot_pacf() highlights direct lag spikes to suggest AR order p.' },
      ],
      output: `Rendered 1×2 correlogram figure with shaded 95% white-noise confidence bands.`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Trying to read AR/MA orders from an un-differenced non-stationary series',
      why: 'A strong trend overwhelms both plots, producing a slowly decaying ACF near +1.0 that masks real AR/MA lags.',
      correction: 'Make the series stationary first (ADF p < 0.05), THEN inspect ACF/PACF.',
    },
    {
      mistake: 'Panicking over the lag-0 spike equal to 1.0',
      why: 'Corr(y_t, y_t) is mathematically always 1.0 and carries zero diagnostic information.',
      correction: 'Ignore lag 0 when choosing p or q; start counting from lag 1.',
    },
    {
      mistake: 'Over-interpreting a single tiny spike at lag 17',
      why: 'With a 95% confidence band across 20 lags, on average 1 lag will poke slightly outside purely by random chance.',
      correction: 'Focus on early lags (1–3) and meaningful seasonal multiples (7, 12, 24).',
    },
    {
      mistake: 'Reversing the AR vs. MA cutoff rule',
      why: 'Confusing which plot cuts off leads to fitting MA(2) when the data is actually AR(2).',
      correction: 'Use the mnemonic: PACF → AR(p); ACF → MA(q).',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Why does the Ljung-Box test work "backwards" for residuals?',
      context: 'Checking if your finished forecasting model left any signal behind.',
      reasoning: 'On raw data, you hope p < 0.05 (there IS signal to learn). On residuals, you hope p > 0.05 (only unpredictable white noise remains).',
      ruleOfThumb: 'Raw data: small p = good (predictable). Residuals: large p = good (nothing left to capture).',
    },
    {
      question: 'Quick 3-step checklist when opening an ACF/PACF pair',
      context: 'Facing an unfamiliar time series in an exam or project.',
      reasoning: '1. Does ACF decay slowly? → Difference first. 2. Do spikes repeat every m lags? → Add seasonal terms. 3. Otherwise: PACF cuts off at p → AR(p); ACF cuts off at q → MA(q).',
      ruleOfThumb: 'Stationarity first, seasonality second, AR/MA cutoffs third.',
    },
  ],
  quiz: [
    {
      id: 'm4-t6-q1',
      question: 'An ACF decays slowly geometrically while the PACF has a single strong spike at lag 1 and drops inside the band for all lags ≥ 2. Which model is indicated?',
      options: ['White noise', 'MA(1)', 'AR(1)', 'Random walk'],
      correctIndex: 2,
      explanation: 'AR(1) has geometric ACF decay (ρ_k = φ^k) and a sharp PACF cutoff after lag 1.',
    },
    {
      id: 'm4-t6-q2',
      question: 'For a time series of length n = 100, what is the approximate 95% white-noise confidence band on an ACF plot?',
      options: ['±0.02', '±0.20', '±0.50', '±0.95'],
      correctIndex: 1,
      explanation: '±1.96 / √100 = ±1.96 / 10 = ±0.196 ≈ ±0.20.',
    },
    {
      id: 'm4-t6-q3',
      question: 'What is the main difference between ACF and PACF at lag 3?',
      options: [
        'ACF uses future observations while PACF uses past observations.',
        'PACF removes the linear indirect effects of lags 1 and 2 to isolate the direct effect of lag 3.',
        'ACF is bounded in [0, 1] while PACF is bounded in [-1, 1].',
        'PACF always equals ACF at lag 3.',
      ],
      correctIndex: 1,
      explanation: 'PACF(3) measures the direct correlation between y_t and y_{t-3} after controlling for y_{t-1} and y_{t-2}.',
    },
    {
      id: 'm4-t6-q4',
      question: 'What does an ACF that stays above +0.80 and decays very slowly over 15 lags typically reveal?',
      options: [
        'Pure white noise',
        'A non-stationary series with trend or unit root',
        'An MA(1) process with θ = −0.5',
        'Over-differenced data',
      ],
      correctIndex: 1,
      explanation: 'Persistent high positive autocorrelation fading very slowly is the classic signature of non-stationarity.',
    },
    {
      id: 'm4-t6-q5',
      question: 'After fitting a forecasting model, what Ljung-Box p-value on the RESIDUALS indicates the model captured the temporal structure well?',
      options: ['p = 0.0001', 'p < 0.01', 'p > 0.05', 'p must equal 0'],
      correctIndex: 2,
      explanation: 'For residuals, failing to reject H₀ (p > 0.05) means no significant autocorrelation remains—only white noise.',
    },
  ],
  summary: {
    takeaways: [
      'Sample ACF(k) measures total linear correlation between y_t and y_{t-k}; lag 0 is always 1.0.',
      'PACF(k) removes intermediate lags 1..k−1 to expose direct dependence.',
      'AR(p): ACF tails off, PACF cuts off at p. MA(q): ACF cuts off at q, PACF tails off.',
      'Confirm residual white noise visually with ±1.96/√n bands and statistically with Ljung-Box (p > 0.05).',
    ],
    nextUpText: 'Module 4 complete. Next: Module 5 opens with Linear Regression Theory & Loss — fitting the best line by minimising squared residuals.',
  },
  prevTopic: { slug: 'seasonality-and-cycle-analysis', title: '4.5 Seasonality & Cycle Analysis' },
  nextTopic: { slug: '../module-5/linear-regression-theory-and-loss', title: '5.1 Linear Regression Theory & Loss' },
};
