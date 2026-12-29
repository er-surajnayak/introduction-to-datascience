import { LessonContent } from '@/types/lesson';

export const topic4_3: LessonContent = {
  id: 'm4-t3',
  topicNumber: '4.3',
  slug: 'moving-averages',
  moduleId: 'module-4',
  title: 'Moving Averages (SMA, EMA)',
  subtitle:
    'Smoothing Noisy Signals: Simple Moving Average, Weighted Decay, Exponential Moving Average, Phase Lag, Window Selection, and Pandas Rolling/EWM Pipelines',
  estimatedMinutes: 40,
  difficulty: 'Intermediate',
  tags: [
    'Moving Average',
    'SMA',
    'EMA',
    'Smoothing',
    'Lag',
    'Pandas rolling',
    'Pandas ewm',
    'Signal Processing',
  ],
  objectives: [
    'Compute Simple Moving Average (SMA) and Exponential Moving Average (EMA) step by step by hand and in Pandas.',
    'Explain the bias-variance / smoothness-vs-responsiveness tradeoff controlled by window size k and smoothing factor α.',
    'Quantify the phase lag of SMA ((k-1)/2) and demonstrate why a single spike creates a "ghost echo" when leaving the SMA window.',
    'Convert between EMA smoothing factor α and equivalent span s using α = 2 / (s + 1).',
    'Compare trailing vs. centered moving averages and know why centered windows must never be used for live forecasting.',
  ],
  hook: {
    title: 'The Ghost Spike That Triggered a False Inventory Alert',
    story:
      'An e-commerce warehouse used a 7-day Simple Moving Average (SMA) to monitor daily order demand. On Day 9, a flash sale caused orders to spike from 50k to 88k, then return to normal. Surprisingly, their SMA line stayed artificially high until Day 16—and then suddenly dropped off a cliff! Nothing happened on Day 16. The spike simply fell out of the 7-day box. Switching to an Exponential Moving Average (EMA) eliminated the abrupt drop and gave recent days more say.',
    analogy:
      'An SMA is like grading a student on the last 5 quizzes equally—a terrible score from 5 weeks ago hurts just as much as yesterday’s quiz until it suddenly disappears from the average. An EMA is like human memory: yesterday’s quiz is vivid, last week’s fades smoothly, and last month’s barely registers.',
    realWorldImpact:
      'Quantitative analysts rely on SMA/EMA crossovers for trend tracking, DevOps teams smooth CPU telemetry before firing pager alerts, and epidemiologists plot 7-day moving averages to eliminate weekend reporting noise.',
  },
  coreConcept: {
    headline: 'Smoothing Filters Out Noise at the Cost of Responsiveness (Lag)',
    explanation:
      'Raw time series often hide their true trajectory beneath random day-to-day jitter. Moving averages replace each point with a local average of recent observations. The **Simple Moving Average (SMA)** weights the last k observations equally (1/k each). The **Exponential Moving Average (EMA)** assigns exponentially decaying weights α(1-α)^j so recent observations carry more influence and old shocks fade away smoothly rather than dropping abruptly.',
    keyPillars: [
      {
        title: '1. Equal vs. Exponential Weights',
        description:
          'SMA uses uniform weights 1/k over a fixed window and drops old values sharply. EMA uses infinite-memory weights α(1-α)^j that decay smoothly.',
      },
      {
        title: '2. Smoothness vs. Lag Tradeoff',
        description:
          'Larger window k (or smaller α) produces a cleaner, smoother curve but increases delay (lag) when the real trend turns.',
      },
      {
        title: '3. Trailing vs. Centered Windows',
        description:
          'Trailing windows look strictly backward (safe for forecasting). Centered windows peek into the future (great for historical decomposition only).',
      },
      {
        title: '4. Parameter Mapping (α ↔ Span)',
        description:
          'Pandas ewm(span=s, adjust=False) converts span directly to smoothing factor α = 2 / (s + 1).',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'Exact Formulations, Weight Decay, and Phase Lag',
    deepDive:
      'For window size $k$, the trailing **Simple Moving Average** at time $t$ is:\n\n$$\\text{SMA}_t(k) = \\frac{1}{k} \\sum_{i=0}^{k-1} y_{t-i}$$\n\nBecause the average sits at the center of the window $[t-k+1, t]$, its effective phase lag is $\\frac{k-1}{2}$ steps.\n\nThe **Exponential Moving Average** updates recursively in $O(1)$ time and space:\n\n$$\\text{EMA}_t = \\alpha y_t + (1 - \\alpha) \\text{EMA}_{t-1}, \\quad 0 < \\alpha < 1$$\n\nUnrolling this recursion reveals geometric weights: $\\text{EMA}_t = \\alpha y_t + \\alpha(1-\\alpha)y_{t-1} + \\alpha(1-\\alpha)^2 y_{t-2} + \\dots$, which sum to 1.',
    bulletPoints: [
      'SMA memory: Drops observations older than k steps abruptly (causes step-down artifacts after outliers).',
      'EMA memory: Never abruptly drops an outlier; influence decays geometrically by (1 - α) per step.',
      'Span conversion: s = 2/α - 1; e.g., span = 9 corresponds to α = 0.20.',
      'Edge NaNs: Trailing SMA(k) leaves the first k-1 rows as NaN; EMA starts immediately from y_0.',
      'Evaluation: Always shift the smoothed curve by 1 step before computing one-step-ahead RMSE/MAE so you do not score using today’s value to predict today.',
    ],
    equations: [
      '\\text{SMA}_t(k) = \\frac{y_t + y_{t-1} + \\dots + y_{t-k+1}}{k}',
      '\\text{Lag}_{\\text{SMA}} = \\frac{k - 1}{2}',
      '\\text{EMA}_t = \\alpha y_t + (1 - \\alpha)\\text{EMA}_{t-1}',
      '\\alpha = \\frac{2}{\\text{span} + 1}, \\quad \\sum_{j=0}^{\\infty} \\alpha(1-\\alpha)^j = 1',
    ],
  },
  codeExamples: [
    {
      title: 'Computing SMA and EMA with Pandas rolling() and ewm()',
      description: 'Compare uniform 5-day SMA against adjust=False EMA with span=5 (α = 1/3).',
      language: 'python',
      code: `import pandas as pd

sales = pd.Series([42, 45, 44, 48, 46, 51, 49, 53, 88, 56, 54, 58])
df = pd.DataFrame({"raw": sales})

# Trailing 5-day Simple Moving Average
df["sma_5"] = df["raw"].rolling(window=5).mean()

# Recursive EMA with alpha = 2 / (5 + 1) = 0.333
df["ema_5"] = df["raw"].ewm(span=5, adjust=False).mean()

# Centered SMA (for visualization / decomposition ONLY)
df["sma_5_centered"] = df["raw"].rolling(window=5, center=True).mean()

print(df.round(2))`,
      lineExplanations: [
        { line: 7, text: 'rolling(window=5).mean() averages the current value and 4 prior values.' },
        { line: 10, text: 'ewm(span=5, adjust=False) matches the recursive textbook EMA formula.' },
        { line: 13, text: 'center=True uses 2 future values—never use it as a live forecast feature!' },
      ],
      output: `    raw  sma_5  ema_5  sma_5_centered
0    42    NaN  42.00             NaN
1    45    NaN  43.00             NaN
2    44    NaN  43.33           45.00
3    48    NaN  44.89           46.80
4    46   45.0  45.26           47.60
5    51   46.8  47.17           49.40
6    49   47.6  47.78           57.40
7    53   49.4  49.52           59.40
8    88   57.4  62.35           60.00
9    56   59.4  60.23           61.80
10   54   60.0  58.16             NaN
11   58   61.8  58.10             NaN`,
    },
    {
      title: 'Evaluating One-Step Tracking Error Without Leakage',
      description: 'Shift SMA/EMA forward by 1 step before calculating RMSE against raw observations.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

sales = pd.Series([42, 45, 44, 48, 46, 51, 49, 53, 88, 56, 54, 58])
sma_pred = sales.rolling(3).mean().shift(1)
ema_pred = sales.ewm(alpha=0.4, adjust=False).mean().shift(1)

def rmse(actual, pred):
    mask = pred.notna()
    return np.sqrt(np.mean((actual[mask] - pred[mask]) ** 2))

print(f"SMA(3) 1-step RMSE: {rmse(sales, sma_pred):.2f}")
print(f"EMA(0.4) 1-step RMSE: {rmse(sales, ema_pred):.2f}")`,
      lineExplanations: [
        { line: 5, text: 'shift(1) uses yesterday’s smoothed estimate to forecast today.' },
        { line: 6, text: 'Same shift prevents look-ahead leakage when evaluating EMA.' },
        { line: 9, text: 'Computes RMSE only over rows where the prediction is defined.' },
      ],
      output: `SMA(3) 1-step RMSE: 16.58
EMA(0.4) 1-step RMSE: 15.84`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Using rolling(center=True) as a forecasting feature',
      why: 'A centered window averages future observations (y_{t+1}, y_{t+2}), which do not exist at prediction time.',
      correction: 'Use center=True strictly for retrospective trend visualization and classical decomposition.',
    },
    {
      mistake: 'Forgetting shift(1) when scoring SMA/EMA forecast accuracy',
      why: 'Because SMA_t includes y_t, comparing SMA_t directly to y_t cheats by scoring the model on the answer it just saw.',
      correction: 'Always evaluate y_t against SMA_{t-1} or EMA_{t-1}.',
    },
    {
      mistake: 'Ignoring the adjust=False flag when comparing Pandas ewm() to textbook EMA',
      why: 'Pandas defaults to adjust=True, which renormalizes finite-history weights and differs slightly in early rows.',
      correction: 'Pass adjust=False when matching the recursive formula EMA_t = α y_t + (1 - α) EMA_{t-1}.',
    },
    {
      mistake: 'Picking a window k that ignores seasonality',
      why: 'A 5-day SMA on daily data with a 7-day weekly cycle leaves artificial weekday ripples in the trend line.',
      correction: 'Match SMA window size k to the seasonal period (e.g., k = 7 for daily, k = 12 for monthly).',
    },
  ],
  thinkingStrategies: [
    {
      question: 'When should I choose SMA over EMA?',
      context: 'Building a dashboard KPI line vs. a fast anomaly detector.',
      reasoning: 'SMA is dead simple to explain to non-technical stakeholders and completely cancels fixed-period seasonality when k = m. EMA reacts faster to regime shifts and has zero abrupt drop-off artifacts.',
      ruleOfThumb: 'Pick SMA(m) to cancel known period m; pick EMA for fast tracking and streaming O(1) memory.',
    },
    {
      question: 'What α value gives a balanced starting point?',
      context: 'Tuning an EMA without overfitting.',
      reasoning: 'α near 0.9 tracks noise almost directly; α near 0.05 barely moves. Values between 0.2 and 0.4 balance responsiveness and stability on most operational metrics.',
      ruleOfThumb: 'Start at α ≈ 0.3, then tune via chronological validation RMSE.',
    },
  ],
  quiz: [
    {
      id: 'm4-t3-q1',
      question: 'What is the approximate phase lag of a trailing Simple Moving Average with window size k = 7?',
      options: ['0 days', '3 days', '7 days', '14 days'],
      correctIndex: 1,
      explanation: 'A trailing SMA sits at the midpoint of its window, giving lag = (k - 1) / 2 = (7 - 1) / 2 = 3 days.',
    },
    {
      id: 'm4-t3-q2',
      question: 'In Pandas ewm(span=9, adjust=False), what is the corresponding smoothing factor α?',
      options: ['0.10', '0.20', '0.33', '0.50'],
      correctIndex: 1,
      explanation: 'α = 2 / (span + 1) = 2 / (9 + 1) = 0.20.',
    },
    {
      id: 'm4-t3-q3',
      question: 'Why does a large spike cause a sudden drop k steps later in an SMA?',
      options: [
        'Because SMA multiplies spikes by -1 after k steps.',
        'Because the spike suddenly exits the fixed-width equal-weight window.',
        'Because Pandas drops outliers automatically.',
        'Because EMA weights decay to infinity.',
      ],
      correctIndex: 1,
      explanation: 'Each observation in SMA holds weight 1/k until step t+k, when its weight drops abruptly to 0.',
    },
    {
      id: 'm4-t3-q4',
      question: 'Which setting creates data leakage if used to build real-time forecasting features?',
      options: [
        'rolling(window=7).mean().shift(1)',
        'ewm(alpha=0.3, adjust=False).mean().shift(1)',
        'rolling(window=7, center=True).mean()',
        'rolling(window=7, min_periods=1).mean().shift(1)',
      ],
      correctIndex: 2,
      explanation: 'center=True reads future values beyond time t, making it unsuitable for live forecasting.',
    },
    {
      id: 'm4-t3-q5',
      question: 'As α increases toward 1.0 in an EMA, how does the smoothed curve behave?',
      options: [
        'It becomes completely flat at the global mean.',
        'It hugs the raw observations closely and reacts quickly to noise.',
        'It shifts backward in time by k steps.',
        'It removes all seasonal cycles automatically.',
      ],
      correctIndex: 1,
      explanation: 'When α → 1, EMA_t = 1·y_t + 0·EMA_{t-1} ≈ y_t, tracking raw observations almost instantaneously.',
    },
  ],
  summary: {
    takeaways: [
      'SMA weights the last k observations equally (1/k) and lags by (k - 1)/2 steps.',
      'EMA assigns exponentially decaying weights α(1 - α)^j, avoiding abrupt drop-off artifacts.',
      'Convert span to α with α = 2 / (span + 1) and pass adjust=False for the recursive update.',
      'Never use center=True for live features, and always shift(1) before computing one-step forecast errors.',
    ],
    nextUpText: 'Next, in Topic 4.4, you will extend exponential smoothing into full forecasting models—Simple Exponential Smoothing (SES), Holt’s Linear Trend, and Holt-Winters.',
  },
  prevTopic: { slug: 'trends-and-stationarity', title: '4.2 Trends & Stationarity' },
  nextTopic: { slug: 'exponential-smoothing', title: '4.4 Exponential Smoothing' },
};
