import { LessonContent } from '@/types/lesson';

export const topic4_5: LessonContent = {
  id: 'm4-t5',
  topicNumber: '4.5',
  slug: 'seasonality-and-cycle-analysis',
  moduleId: 'module-4',
  title: 'Seasonality & Cycle Analysis',
  subtitle:
    'Isolating Repeating Structure: Additive vs. Multiplicative Decomposition, Centered Moving Averages, Seasonal Indices, STL, Strength Metrics, and Cycles',
  estimatedMinutes: 40,
  difficulty: 'Advanced',
  tags: [
    'Seasonality',
    'Cycles',
    'Decomposition',
    'Additive',
    'Multiplicative',
    'STL',
    'Seasonal Adjustment',
    'Statsmodels',
  ],
  objectives: [
    'Choose accurately between Additive (Y = T + S + R) and Multiplicative (Y = T × S × R) decomposition models.',
    'Compute classical decomposition step by step: centered moving average trend, detrended seasonal indices, normalization, and residuals.',
    'Differentiate fixed-period seasonality from variable-duration cyclical behavior.',
    'Compute and interpret Trend Strength (F_T) and Seasonal Strength (F_S) metrics.',
    'Apply statsmodels seasonal_decompose and STL decomposition in Python and perform seasonal adjustment.',
  ],
  hook: {
    title: 'Did Ice Cream Sales Really Collapse in September?',
    story:
      'After a record-breaking August, a dairy startup’s CEO panicked when September sales plunged 24%. Before slashing marketing budgets, the data scientist ran a seasonal decomposition. September’s raw drop was actually *smaller* than the historical seasonal dip of −30%. Once seasonally adjusted, underlying growth had jumped +6%! Looking at raw month-over-month numbers without removing seasonality is one of the fastest ways to misread a business.',
    analogy:
      'Decomposition is like splitting a recorded song into separate audio stems—vocals (Trend), drums keeping a steady beat (Seasonality), and crowd cheers/static (Residuals). Once separated, you can hear clearly whether the singer is getting louder or just drowned out by the beat.',
    realWorldImpact:
      'Labor bureaus report "seasonally adjusted unemployment rates" so holiday hiring does not disguise true job trends; energy grids decompose daily/annual harmonics to forecast peak cooling demand accurately.',
  },
  coreConcept: {
    headline: 'Separate Recurring Rhythm From True Direction Before Making Decisions',
    explanation:
      'Observed time series mix three distinct signals: a smooth **Trend-Cycle** ($T_t$), a strictly repeating **Seasonal** pattern ($S_t$) with known period $m$, and **Residuals** ($R_t$). Classical decomposition extracts $T_t$ via a centered moving average, averages detrended values by seasonal slot (e.g., all Januaries, all Februaries) to produce normalized seasonal indices, and leaves everything unexplained in $R_t$.',
    keyPillars: [
      {
        title: '1. Additive vs. Multiplicative',
        description:
          'Additive (T + S + R) fits constant seasonal swing amplitude. Multiplicative (T × S × R) fits swings that grow proportionally with the trend level.',
      },
      {
        title: '2. Centered 2×m Moving Average',
        description:
          'For even periods (m = 4, 12), a single m-point moving average sits between timestamps; a 2×m centered average aligns it cleanly back onto index t.',
      },
      {
        title: '3. Seasonally Adjusted Series',
        description:
          'Removing seasonality gives Y_t - S_t (additive) or Y_t / S_t (multiplicative), revealing the true underlying month-to-month trajectory.',
      },
      {
        title: '4. Strength Indices (F_T, F_S)',
        description:
          'Hyndman–Athanasopoulos metrics quantify how much variance Trend and Seasonality explain relative to residual noise on a 0–1 scale.',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'Classical Decomposition Algorithm and Strength Formulas',
    deepDive:
      '**Step 1 — Estimate Trend $T_t$**: Compute centered MA of order $m$ (or $2 \\times m$ if $m$ is even).\n**Step 2 — Detrend**: Compute $Y_t - T_t$ (additive) or $Y_t / T_t$ (multiplicative).\n**Step 3 — Seasonal Indices $S_t$**: Average detrended values for each seasonal position $i \\in \\{0, \\dots, m-1\\}$. Normalize so indices sum to $0$ (additive) or average to $1$ (multiplicative).\n**Step 4 — Residuals $R_t$**: Compute $R_t = Y_t - T_t - S_t$ (additive) or $R_t = Y_t / (T_t S_t)$ (multiplicative).\n\n**Strength Metrics**:\n$$F_T = \\max\\left(0, 1 - \\frac{\\text{Var}(R_t)}{\\text{Var}(T_t + R_t)}\\right), \\quad F_S = \\max\\left(0, 1 - \\frac{\\text{Var}(R_t)}{\\text{Var}(S_t + R_t)}\\right)$$',
    bulletPoints: [
      'Limitations of classical decomposition: First and last m/2 trend values are missing (NaN), and seasonal indices are forced to stay identical every year.',
      'STL (Seasonal and Trend decomposition using Loess): Handles evolving seasonality, resists outliers via robust weighting, and produces trend estimates at all timestamps.',
      'Log trick: Taking ln(Y_t) converts a multiplicative model ln(T × S × R) = ln(T) + ln(S) + ln(R) into an additive one.',
      'Residual check: Good decomposition leaves residuals that resemble white noise with zero mean and no leftover seasonal wave.',
    ],
    equations: [
      'Y_t = T_t + S_t + R_t \\quad (\\text{Additive})',
      'Y_t = T_t \\times S_t \\times R_t \\quad (\\text{Multiplicative})',
      'F_S = \\max\\!\\left(0,\\; 1 - \\frac{\\text{Var}(R_t)}{\\text{Var}(S_t + R_t)}\\right)',
      'Y_t^{\\text{SA}} = Y_t - S_t \\; (\\text{or } Y_t / S_t)',
    ],
  },
  codeExamples: [
    {
      title: 'Classical Seasonal Decomposition with statsmodels',
      description: 'Decompose a monthly series with period=12 and compute the seasonally adjusted values.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
from statsmodels.tsa.seasonal import seasonal_decompose

t = np.arange(36)
trend = 100 + 2.0 * t
seasonal = 18 * np.sin(2 * np.pi * t / 12)
rng = np.random.default_rng(7)
y = pd.Series(
    trend + seasonal + rng.normal(0, 2.5, size=36),
    index=pd.date_range("2023-01-01", periods=36, freq="MS"),
)

res = seasonal_decompose(y, model="additive", period=12)
seasonally_adjusted = y - res.seasonal

print("Seasonal indices (first 4 months):", res.seasonal[:4].round(2).tolist())
print("Trend NaNs at edges:", res.trend.isna().sum())
print("Seasonally adjusted head:", seasonally_adjusted.head(3).round(1).tolist())`,
      lineExplanations: [
        { line: 14, text: 'Runs classical additive decomposition with fixed annual period 12.' },
        { line: 15, text: 'Subtracts estimated seasonal component to reveal underlying trend + noise.' },
        { line: 18, text: 'Centered MA produces 6 NaNs at the start and 6 at the end (12 total).' },
      ],
      output: `Seasonal indices (first 4 months): [-1.05, 8.21, 15.04, 17.89]
Trend NaNs at edges: 12
Seasonally adjusted head: [101.1, 102.4, 103.8]`,
    },
    {
      title: 'Robust STL Decomposition (Allows Evolving Seasonality)',
      description: 'Use LOESS-based STL decomposition when outliers or shifting seasonal peaks exist.',
      language: 'python',
      code: `from statsmodels.tsa.seasonal import STL
import numpy as np, pandas as pd

t = np.arange(36)
y = pd.Series(
    50 + 1.5 * t + 12 * np.sin(2 * np.pi * t / 12),
    index=pd.date_range("2023-01-01", periods=36, freq="MS"),
)
y.iloc[15] += 25  # inject an outlier spike

stl = STL(y, period=12, robust=True).fit()
var_r = np.var(stl.resid)
fs = max(0.0, 1.0 - var_r / np.var(stl.seasonal + stl.resid))
ft = max(0.0, 1.0 - var_r / np.var(stl.trend + stl.resid))
print(f"Trend Strength F_T: {ft:.3f} | Seasonal Strength F_S: {fs:.3f}")`,
      lineExplanations: [
        { line: 11, text: 'robust=True down-weights extreme outlier spikes so they stay in residuals.' },
        { line: 13, text: 'Computes Seasonal Strength F_S ∈ [0, 1] from residual vs. detrended variance.' },
        { line: 14, text: 'Computes Trend Strength F_T ∈ [0, 1] from residual vs. deseasonalized variance.' },
      ],
      output: `Trend Strength F_T: 0.892 | Seasonal Strength F_S: 0.784`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Choosing additive decomposition when seasonal swings grow with the level',
      why: 'Additive assumes constant amplitude; residuals end up showing a repeating wave that grows over time.',
      correction: 'Switch to multiplicative decomposition (or log-transform first and run additive).',
    },
    {
      mistake: 'Passing the wrong seasonal period m',
      why: 'Using period=7 on monthly data smears annual seasonality into residuals and produces meaningless indices.',
      correction: 'Match m to calendar cycles: daily→7, quarterly→4, monthly→12, hourly→24.',
    },
    {
      mistake: 'Forgetting that classical residuals contain NaN at both edges',
      why: 'Centered moving averages lose m/2 observations at the start and end.',
      correction: 'Call .dropna() on trend/resid before running ADF or variance calculations.',
    },
    {
      mistake: 'Treating a 4-year economic cycle as fixed seasonality',
      why: 'Macroeconomic cycles vary in length and amplitude; forcing a fixed period m fails to align peaks.',
      correction: 'Model fixed calendar cycles as S_t and variable macro waves inside the trend-cycle T_t.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Additive or Multiplicative—how do I decide in 5 seconds?',
      context: 'Inspecting the raw line plot before decomposing.',
      reasoning: 'Measure the vertical height (peak − trough) of an early seasonal wave vs. a recent wave. Same height = Additive. Taller as trend rises = Multiplicative.',
      ruleOfThumb: 'Constant height → Additive. Growing funnel shape → Multiplicative.',
    },
    {
      question: 'How do I verify that my decomposition actually worked?',
      context: 'Inspecting the bottom residual panel.',
      reasoning: 'A successful decomposition leaves pure random scatter around 0 (additive) or 1 (multiplicative). Any remaining rhythmic wave means either m is wrong or the model type (add/mult) is mismatched.',
      ruleOfThumb: 'If residuals still look like a sine wave, re-check model type and period m.',
    },
  ],
  quiz: [
    {
      id: 'm4-t5-q1',
      question: 'In a multiplicative decomposition, what should the seasonal indices average to across one full cycle?',
      options: ['0', '1', 'm (the period)', '100'],
      correctIndex: 1,
      explanation: 'Multiplicative indices act as scaling multipliers around 1.0 (e.g., 1.20 = +20% above trend, 0.80 = −20% below trend).',
    },
    {
      id: 'm4-t5-q2',
      question: 'If seasonal swings double in height as the series trend doubles over 5 years, which model fits best?',
      options: ['Additive (T + S + R)', 'Multiplicative (T × S × R)', 'White Noise', 'Simple Moving Average'],
      correctIndex: 1,
      explanation: 'When seasonal amplitude scales proportionally with the trend level, multiplicative decomposition captures it cleanly.',
    },
    {
      id: 'm4-t5-q3',
      question: 'Why does classical decomposition with period m = 12 leave 12 NaN values in the trend component?',
      options: [
        'Because statsmodels drops one random year.',
        'Because a centered moving average requires m/2 = 6 values on each side (6 start + 6 end).',
        'Because log(0) is undefined.',
        'Because seasonal indices are missing.',
      ],
      correctIndex: 1,
      explanation: 'Centered windows cannot be evaluated within m/2 steps of the start or end of the series.',
    },
    {
      id: 'm4-t5-q4',
      question: 'What does a Seasonal Strength score F_S = 0.92 indicate?',
      options: [
        '92% of the detrended variance is explained by recurring seasonality.',
        'The series has no seasonality.',
        'The residual variance is 92% of total variance.',
        'The series must be differenced twice.',
      ],
      correctIndex: 0,
      explanation: 'F_S = 1 − Var(R)/Var(S+R). High F_S close to 1 indicates strong, dominant seasonality.',
    },
    {
      id: 'm4-t5-q5',
      question: 'Which advantage does STL decomposition offer over classical seasonal_decompose?',
      options: [
        'It requires no seasonal period.',
        'It allows seasonality to evolve smoothly over time and resists outliers when robust=True.',
        'It automatically produces forecasts without any model.',
        'It works only on daily data.',
      ],
      correctIndex: 1,
      explanation: 'STL uses locally weighted regression (LOESS) so seasonal shapes can evolve and outliers are down-weighted.',
    },
  ],
  summary: {
    takeaways: [
      'Choose Additive (T + S + R) for constant-height waves and Multiplicative (T × S × R) for level-proportional waves.',
      'Normalize additive seasonal indices to sum to 0 and multiplicative indices to average to 1.',
      'Seasonally adjusted series (Y − S or Y / S) expose true underlying growth without calendar distortion.',
      'Prefer STL with robust=True when seasonality evolves over time or outliers are present.',
    ],
    nextUpText: 'Next, in Topic 4.6, you will close Module 4 by reading Autocorrelation (ACF) and Partial Autocorrelation (PACF) plots to diagnose time-series memory and pick AR/MA orders.',
  },
  prevTopic: { slug: 'exponential-smoothing', title: '4.4 Exponential Smoothing' },
  nextTopic: { slug: 'autocorrelation-acf-pacf', title: '4.6 Autocorrelation & ACF/PACF Plots' },
};
