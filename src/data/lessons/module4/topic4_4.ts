import { LessonContent } from '@/types/lesson';

export const topic4_4: LessonContent = {
  id: 'm4-t4',
  topicNumber: '4.4',
  slug: 'exponential-smoothing',
  moduleId: 'module-4',
  title: 'Exponential Smoothing',
  subtitle:
    'Forecasting Level, Trend & Seasonality: Simple Exponential Smoothing (SES), Holt’s Linear Trend Method, Holt-Winters Triple Smoothing, and Parameter Tuning',
  estimatedMinutes: 45,
  difficulty: 'Advanced',
  tags: [
    'Exponential Smoothing',
    'SES',
    'Holt Linear Trend',
    'Holt-Winters',
    'Forecasting',
    'Statsmodels',
    'RMSE',
    'MAPE',
  ],
  objectives: [
    'Formulate Simple Exponential Smoothing (SES) in both weighted-average and forecast-error update forms.',
    'Explain why SES produces a flat horizontal multi-step forecast and fails systematically on trending data.',
    'Implement Holt’s Double Exponential Smoothing using level (α) and trend (β) equations to project linear slopes forward.',
    'Choose between Simple, Holt, and Holt-Winters (triple exponential smoothing with γ) based on trend and seasonality presence.',
    'Evaluate multi-step forecasts with RMSE, MAE, and MAPE using statsmodels ExponentialSmoothing.',
  ],
  hook: {
    title: 'Why the SaaS Capacity Team Under-Provisioned Servers Every Single Month',
    story:
      'A growing college SaaS platform added ~4,000 active students every month. Their ops team plugged historical traffic into Simple Exponential Smoothing (SES) to reserve cloud servers 5 months ahead. Every single month, their forecast was a flat horizontal line equal to last month’s count—so they under-provisioned capacity five times in a row and suffered slowdowns during midterms. Adding a single trend smoothing equation (Holt’s Linear Trend, β = 0.3) tracked the climbing slope immediately and cut forecast RMSE by more than 65%.',
    analogy:
      'Simple Exponential Smoothing knows WHERE the car is (level ℓ_t). Holt’s Linear Trend knows WHERE it is AND how fast it is moving (slope b_t). Holt-Winters adds a third compass for recurring hills and valleys along the road (seasonality s_t).',
    realWorldImpact:
      'Retail inventory planners, airline seat-pricing engines, and cloud resource allocators rely heavily on Holt-Winters (ETS) because it is fast, interpretable, requires minimal tuning, and remains surprisingly competitive against deep neural models on medium-length business series.',
  },
  coreConcept: {
    headline: 'Match the Smoothing Equations to the Components Present in Your Series',
    explanation:
      'Exponential smoothing builds forecasts recursively from unobserved state components that adapt over time. Every update blends the newest observation (or surprise error) with the previous estimate using smoothing constants bounded in (0, 1). Rather than storing the entire history, the model updates only 1 state (level), 2 states (level + trend), or 3 states (level + trend + seasonality).',
    keyPillars: [
      {
        title: '1. Simple Exponential Smoothing (Level Only: α)',
        description:
          'Best for stationary, non-seasonal series fluctuating around a shifting level. Produces flat multi-step forecasts ŷ_{t+h} = ℓ_t.',
      },
      {
        title: '2. Holt’s Linear Trend (Level + Trend: α, β)',
        description:
          'Tracks both level ℓ_t and slope b_t. Multi-step forecasts extend linearly: ŷ_{t+h} = ℓ_t + h·b_t.',
      },
      {
        title: '3. Holt-Winters (Level + Trend + Season: α, β, γ)',
        description:
          'Adds a seasonal index s_t with period m in either additive or multiplicative form to forecast recurring peaks and troughs.',
      },
      {
        title: '4. Error-Correction Intuition',
        description:
          'SES simplifies to ℓ_t = ℓ_{t-1} + α(y_t - ℓ_{t-1}): next level equals old level plus α times the forecast surprise.',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'State-Space Update Equations: SES, Holt, and Holt-Winters',
    deepDive:
      '**Simple Exponential Smoothing (SES)**:\n$$\\ell_t = \\alpha y_t + (1 - \\alpha)\\ell_{t-1}, \\quad \\hat{y}_{t+h|t} = \\ell_t$$\n\n**Holt’s Linear Trend Method (Double Exponential Smoothing)**:\n$$\\ell_t = \\alpha y_t + (1 - \\alpha)(\\ell_{t-1} + b_{t-1})$$\n$$b_t = \\beta (\\ell_t - \\ell_{t-1}) + (1 - \\beta) b_{t-1}$$\n$$\\hat{y}_{t+h|t} = \\ell_t + h \\cdot b_t$$\n\n**Holt-Winters Additive Method (Triple Exponential Smoothing, period m)**:\n$$\\ell_t = \\alpha (y_t - s_{t-m}) + (1 - \\alpha)(\\ell_{t-1} + b_{t-1})$$\n$$b_t = \\beta (\\ell_t - \\ell_{t-1}) + (1 - \\beta) b_{t-1}$$\n$$s_t = \\gamma (y_t - \\ell_t) + (1 - \\gamma) s_{t-m}$$\n$$\\hat{y}_{t+h|t} = \\ell_t + h b_t + s_{t + h - m(k+1)}$$',
    bulletPoints: [
      'Parameter range: 0 < α, β, γ < 1. Higher values react faster to recent changes but risk chasing noise.',
      'Damped trend option: Replacing h·b_t with (φ + φ² + … + φ^h)b_t prevents runaway straight-line extrapolations over long horizons.',
      'Optimization: statsmodels optimizes (α, β, γ) automatically by minimizing Sum of Squared Errors (SSE) via maximum likelihood / L-BFGS.',
      'Forecast uncertainty: Prediction intervals widen with horizon h (approximately proportional to √h · RMSE for SES).',
    ],
    equations: [
      '\\ell_t = \\alpha y_t + (1 - \\alpha)\\ell_{t-1} \\quad (\\text{SES Level})',
      'b_t = \\beta (\\ell_t - \\ell_{t-1}) + (1 - \\beta)b_{t-1} \\quad (\\text{Holt Trend})',
      '\\hat{y}_{t+h|t} = \\ell_t + h b_t \\quad (\\text{Holt Forecast})',
      '\\text{MAPE} = \\frac{100\\%}{n}\\sum_{t=1}^n \\left|\\frac{y_t - \\hat{y}_t}{y_t}\\right|',
    ],
  },
  codeExamples: [
    {
      title: 'SES vs. Holt Linear Trend with statsmodels',
      description: 'Fit Simple and Holt models on growing SaaS traffic and compare 4-step forecasts.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
from statsmodels.tsa.holtwinters import SimpleExpSmoothing, Holt

users = pd.Series([42, 46, 49, 53, 55, 60, 64, 67, 72, 76, 80, 85, 88, 93])
train, test = users.iloc[:-4], users.iloc[-4:]

# 1. Simple Exponential Smoothing (flat forecast)
ses_fit = SimpleExpSmoothing(train, initialization_method="estimated").fit(
    smoothing_level=0.45, optimized=False
)
ses_fc = ses_fit.forecast(4)

# 2. Holt's Linear Trend (tracks slope)
holt_fit = Holt(train, initialization_method="estimated").fit(
    smoothing_level=0.45, smoothing_trend=0.30, optimized=False
)
holt_fc = holt_fit.forecast(4)

print("Actual: ", test.values.tolist())
print("SES:    ", np.round(ses_fc.values, 1).tolist())
print("Holt:   ", np.round(holt_fc.values, 1).tolist())`,
      lineExplanations: [
        { line: 5, text: 'Defines 14 monthly active-user observations (in thousands).' },
        { line: 6, text: 'Holds out the final 4 periods chronologically for evaluation.' },
        { line: 9, text: 'Fits SES with fixed α = 0.45 to illustrate flat projection.' },
        { line: 15, text: 'Fits Holt Linear Trend with α = 0.45 and β = 0.30.' },
        { line: 17, text: 'Generates 4-step-ahead out-of-sample forecasts.' },
      ],
      output: `Actual:  [80, 85, 88, 93]
SES:     [72.6, 72.6, 72.6, 72.6]
Holt:    [79.9, 84.1, 88.3, 92.5]`,
    },
    {
      title: 'Holt-Winters Triple Exponential Smoothing (Additive)',
      description: 'Automatically optimize α, β, and γ on a trending, seasonal quarterly series.',
      language: 'python',
      code: `import pandas as pd
from statsmodels.tsa.holtwinters import ExponentialSmoothing

# 3 years of quarterly energy demand
y = pd.Series([42, 65, 58, 45, 48, 72, 63, 50, 54, 79, 70, 56])
model = ExponentialSmoothing(
    y,
    trend="add",
    seasonal="add",
    seasonal_periods=4,
    initialization_method="estimated",
).fit()

print("Fitted params:", {k: round(v, 3) for k, v in model.params.items() if "smoothing" in k})
print("Next 4 quarters:", model.forecast(4).round(1).tolist())`,
      lineExplanations: [
        { line: 6, text: 'Instantiates Holt-Winters with additive trend and additive seasonality.' },
        { line: 10, text: 'Specifies seasonal_periods=4 for quarterly repetition.' },
        { line: 14, text: 'Inspects the optimized α, β, and γ smoothing constants.' },
      ],
      output: `Fitted params: {'smoothing_level': 0.512, 'smoothing_trend': 0.081, 'smoothing_seasonal': 0.002}
Next 4 quarters: [60.2, 85.4, 76.1, 61.9]`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Using Simple Exponential Smoothing on a series with a clear trend',
      why: 'SES has no slope term, so every multi-step forecast stays flat at the last estimated level and systematically lags behind the trend.',
      correction: 'Switch to Holt’s Linear Trend (or damped trend) whenever a persistent upward/downward slope exists.',
    },
    {
      mistake: 'Using multiplicative Holt-Winters on data containing zeros or negatives',
      why: 'Multiplicative seasonality divides by seasonal indices and trend levels, causing division-by-zero or NaN errors.',
      correction: 'Use additive seasonality when values can be ≤ 0, or shift/clean the series first.',
    },
    {
      mistake: 'Using MAPE when actual values are zero or near zero',
      why: 'Dividing by y_t = 0 produces infinite or wildly distorted percentage errors.',
      correction: 'Report RMSE or MAE (or sMAPE) when series contain zeros.',
    },
    {
      mistake: 'Evaluating long-horizon forecasts using un-damped linear trends blindly',
      why: 'Extrapolating a steep slope 24+ months forward often overshoots realistic business ceilings.',
      correction: 'Enable damped_trend=True in statsmodels ExponentialSmoothing for longer horizons.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Which smoothing model should I try first?',
      context: 'You just plotted a new business KPI.',
      reasoning: 'Check for two visual features: Trend? Seasonality? No/No → SES. Yes/No → Holt. Yes/Yes → Holt-Winters.',
      ruleOfThumb: 'Match parameters to components: (α) for level, (+β) for trend, (+γ) for seasonality.',
    },
    {
      question: 'Why did statsmodels set β or γ to almost 0.00?',
      context: 'Automatic fitting returns smoothing_seasonal ≈ 0.',
      reasoning: 'A near-zero γ means the seasonal pattern is remarkably stable across years, so the optimizer trusts the long-run average seasonal shape instead of chasing noisy single-year peaks.',
      ruleOfThumb: 'Small γ = rock-solid repeating seasons; large γ = evolving seasonal shape.',
    },
  ],
  quiz: [
    {
      id: 'm4-t4-q1',
      question: 'What shape does the multi-step forecast (h = 1, 2, 3, 4) from Simple Exponential Smoothing (SES) always take?',
      options: ['Exponential curve', 'Sloped straight line', 'Flat horizontal line', 'Sinusoidal wave'],
      correctIndex: 2,
      explanation: 'SES estimates only a level ℓ_t without trend or seasonality, so ŷ_{t+h|t} = ℓ_t for all horizons h ≥ 1.',
    },
    {
      id: 'm4-t4-q2',
      question: 'Which smoothing parameter in Holt’s Linear Trend controls how quickly the estimated slope reacts to recent changes?',
      options: ['α (alpha)', 'β (beta)', 'γ (gamma)', 'm (period)'],
      correctIndex: 1,
      explanation: 'α updates the level ℓ_t, β updates the trend slope b_t, and γ updates seasonality s_t in Holt-Winters.',
    },
    {
      id: 'm4-t4-q3',
      question: 'In error-correction form, SES updates the level as ℓ_t = ℓ_{t-1} + α(y_t - ℓ_{t-1}). What happens when α = 0.2 and actual y_t is 10 units above ℓ_{t-1}?',
      options: [
        'The level increases by 2 units.',
        'The level increases by 8 units.',
        'The level increases by 10 units.',
        'The level decreases by 2 units.',
      ],
      correctIndex: 0,
      explanation: 'α × error = 0.2 × 10 = +2 units added to the previous level.',
    },
    {
      id: 'm4-t4-q4',
      question: 'When should you prefer damped trend over pure linear trend in Holt’s method?',
      options: [
        'When forecasting very long horizons where constant straight-line growth is unrealistic.',
        'When the series is pure white noise.',
        'When the series contains zero values.',
        'When seasonal_periods equals 1.',
      ],
      correctIndex: 0,
      explanation: 'Damping gradually flattens the projected slope over long horizons, avoiding unrealistic runaway forecasts.',
    },
    {
      id: 'm4-t4-q5',
      question: 'Which accuracy metric blows up to infinity if any actual observation y_t equals 0?',
      options: ['RMSE', 'MAE', 'MAPE', 'SSE'],
      correctIndex: 2,
      explanation: 'MAPE divides by |y_t|, so zero actuals cause division by zero.',
    },
  ],
  summary: {
    takeaways: [
      'SES (α) forecasts level only and produces flat multi-step projections.',
      'Holt’s Linear Trend (α, β) tracks slope and projects ŷ_{t+h} = ℓ_t + h·b_t.',
      'Holt-Winters (α, β, γ) adds additive or multiplicative seasonality of period m.',
      'Always hold out a chronological test window and prefer RMSE/MAE when series contain zeros.',
    ],
    nextUpText: 'Next, in Topic 4.5, you will isolate Trend, Seasonality, and Residual components rigorously using classical and STL decomposition.',
  },
  prevTopic: { slug: 'moving-averages', title: '4.3 Moving Averages (SMA, EMA)' },
  nextTopic: { slug: 'seasonality-and-cycle-analysis', title: '4.5 Seasonality & Cycle Analysis' },
};
