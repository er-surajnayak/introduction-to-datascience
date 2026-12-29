import { ModuleQuestionBank } from './module1';

export const module4QuestionBank: ModuleQuestionBank = {
  moduleId: 'module-4',
  moduleNumber: 4,
  title: 'Time Series and Trend Analysis',
  unitName: 'Unit 4 — Time Series and Trend Analysis',
  partAQuestions: [
    // Topic 4.1: Introduction to Time Series
    {
      id: 'm4-qa-1',
      questionNumber: 1,
      part: 'A',
      marks: 3,
      question: 'Define a time series. How does it differ from cross-sectional data?',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        shortSummary:
          'A time series is a chronologically ordered sequence of observations indexed by time {y_t : t = 1, ..., T}.',
        keyPoints: [
          'Temporal Dependence: Consecutive observations in a time series are autocorrelated and cannot be randomly shuffled.',
          'Cross-Sectional Comparison: Cross-sectional data observes many entities at a single point in time (e.g., exam marks of 200 students today).',
          'Examples: Hourly electricity load, daily closing stock prices, monthly rainfall totals.',
        ],
      },
    },
    {
      id: 'm4-qa-2',
      questionNumber: 2,
      part: 'A',
      marks: 3,
      question: 'State the four fundamental components of a time series with one example each.',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        keyPoints: [
          'Trend (T): Long-term upward or downward drift (e.g., rising annual smartphone adoption).',
          'Seasonality (S): Fixed-period calendar-locked waves (e.g., weekend spikes in café sales, summer AC demand).',
          'Cyclical (C): Variable-duration macro swings (e.g., 3–9 year economic boom/recession cycles).',
          'Irregular / Residual (R): Unpredictable random shocks (e.g., sudden server outage or flash flood).',
        ],
      },
    },
    {
      id: 'm4-qa-3',
      questionNumber: 3,
      part: 'A',
      marks: 3,
      question: 'Why must random train_test_split(shuffle=True) NOT be used for time series forecasting?',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        keyPoints: [
          'Look-Ahead Leakage: Random shuffling allows future observations to enter the training set while evaluating past points.',
          'Inflated Metrics: Produces unrealistically high validation accuracy that collapses in real future deployment.',
          'Correct Practice: Always perform chronological slicing (train strictly precedes test) or TimeSeriesSplit.',
        ],
      },
    },

    // Topic 4.2: Trends & Stationarity
    {
      id: 'm4-qa-4',
      questionNumber: 4,
      part: 'A',
      marks: 3,
      question: 'State the three mathematical conditions for weak (covariance) stationarity.',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        keyPoints: [
          'Constant Mean: E[Y_t] = μ for all t (no trend or seasonal mean shifts).',
          'Constant Finite Variance: Var(Y_t) = σ² < ∞ for all t (homoscedastic spread).',
          'Lag-Only Autocovariance: Cov(Y_t, Y_{t+k}) = γ_k depends solely on lag k, not calendar time t.',
        ],
      },
    },
    {
      id: 'm4-qa-5',
      questionNumber: 5,
      part: 'A',
      marks: 3,
      question: 'State the null and alternative hypotheses of the Augmented Dickey-Fuller (ADF) test and its decision rule.',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        keyPoints: [
          'Null Hypothesis (H₀): The series has a unit root (non-stationary).',
          'Alternative Hypothesis (H₁): The series does not have a unit root (stationary).',
          'Decision Rule: If p-value < 0.05 (and ADF statistic < 5% critical value), reject H₀ and treat the series as stationary.',
        ],
      },
    },
    {
      id: 'm4-qa-6',
      questionNumber: 6,
      part: 'A',
      marks: 3,
      question: 'Differentiate between a deterministic trend and a stochastic trend (random walk).',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        keyPoints: [
          'Deterministic Trend: Follows a fixed function of time (e.g., y_t = β₀ + β₁t + ε_t). Shocks are temporary; remove by detrending.',
          'Stochastic Trend: Accumulates random shocks permanently (e.g., y_t = y_{t-1} + ε_t). Variance grows as t·σ²; remove by differencing Δy_t.',
        ],
      },
    },

    // Topic 4.3: Moving Averages (SMA, EMA)
    {
      id: 'm4-qa-7',
      questionNumber: 7,
      part: 'A',
      marks: 3,
      question: 'Write the formula for a trailing Simple Moving Average SMA_t(k) and state its effective phase lag.',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        keyPoints: [
          'Formula: SMA_t(k) = (1/k) · Σ_{i=0}^{k-1} y_{t-i}, assigning equal weight 1/k to the last k observations.',
          'Phase Lag: Effective delay is (k − 1) / 2 time steps (e.g., a 7-day SMA lags by 3 days).',
        ],
      },
    },
    {
      id: 'm4-qa-8',
      questionNumber: 8,
      part: 'A',
      marks: 3,
      question: 'Convert a Pandas ewm(span=9, adjust=False) parameter into the EMA smoothing factor α and explain the meaning of α.',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        keyPoints: [
          'Formula: α = 2 / (span + 1) = 2 / (9 + 1) = 0.20.',
          'Interpretation: α ∈ (0, 1) controls weight on the newest observation. Larger α reacts faster to recent changes/noise; smaller α yields a smoother curve.',
        ],
      },
    },
    {
      id: 'm4-qa-9',
      questionNumber: 9,
      part: 'A',
      marks: 3,
      question: 'Why must a centered moving average (center=True) NOT be used as a live forecasting feature?',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        keyPoints: [
          'Future Data Leakage: A centered window reads observations y_{t+1}, y_{t+2}, ... that have not occurred yet at prediction time t.',
          'Proper Use: Restrict center=True strictly to retrospective visualization and classical decomposition.',
        ],
      },
    },

    // Topic 4.4: Exponential Smoothing
    {
      id: 'm4-qa-10',
      questionNumber: 10,
      part: 'A',
      marks: 3,
      question: 'Write the Simple Exponential Smoothing (SES) equation in both weighted-average and error-correction forms.',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        keyPoints: [
          'Weighted-Average Form: ℓ_t = α·y_t + (1 − α)·ℓ_{t-1}.',
          'Error-Correction Form: ℓ_t = ℓ_{t-1} + α·(y_t − ℓ_{t-1}), adjusting the prior level by α times the forecast error.',
          'Multi-step Forecast: ŷ_{t+h|t} = ℓ_t (flat horizontal line for all h ≥ 1).',
        ],
      },
    },
    {
      id: 'm4-qa-11',
      questionNumber: 11,
      part: 'A',
      marks: 3,
      question: 'Why does Simple Exponential Smoothing under-forecast a steadily rising time series?',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        keyPoints: [
          'Missing Trend State: SES tracks only the level ℓ_t and has no slope term b_t.',
          'Flat Projection: Its multi-step forecast remains constant at the last level, falling further behind with every horizon step h.',
          'Remedy: Use Holt’s Linear Trend method (Double Exponential Smoothing).',
        ],
      },
    },
    {
      id: 'm4-qa-12',
      questionNumber: 12,
      part: 'A',
      marks: 3,
      question: 'Match each smoothing parameter (α, β, γ) in Holt-Winters to the component it controls.',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        keyPoints: [
          'α (alpha): Controls smoothing of the Level component (ℓ_t).',
          'β (beta): Controls smoothing of the Trend / Slope component (b_t).',
          'γ (gamma): Controls smoothing of the Seasonal component (s_t).',
        ],
      },
    },

    // Topic 4.5: Seasonality & Cycle Analysis
    {
      id: 'm4-qa-13',
      questionNumber: 13,
      part: 'A',
      marks: 3,
      question: 'Distinguish between additive and multiplicative time series decomposition.',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        keyPoints: [
          'Additive (Y_t = T_t + S_t + R_t): Used when seasonal swing amplitude stays roughly constant regardless of trend level; seasonal indices sum to 0.',
          'Multiplicative (Y_t = T_t × S_t × R_t): Used when seasonal swings grow proportionally with the trend level; seasonal indices average to 1.',
        ],
      },
    },
    {
      id: 'm4-qa-14',
      questionNumber: 14,
      part: 'A',
      marks: 3,
      question: 'What is a seasonally adjusted time series and how is it computed?',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        keyPoints: [
          'Definition: The original series with recurring seasonal fluctuations removed so underlying trend-cycle and shocks become clear.',
          'Additive: Y_t^SA = Y_t − S_t.',
          'Multiplicative: Y_t^SA = Y_t / S_t.',
        ],
      },
    },
    {
      id: 'm4-qa-15',
      questionNumber: 15,
      part: 'A',
      marks: 3,
      question: 'Write the formula for Seasonal Strength (F_S) and interpret a value close to 1.0.',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        keyPoints: [
          'Formula: F_S = max(0, 1 − Var(R_t) / Var(S_t + R_t)).',
          'Interpretation: F_S near 1.0 indicates very strong, dominant seasonality explaining almost all detrended variance; near 0 indicates negligible seasonality.',
        ],
      },
    },

    // Topic 4.6: Autocorrelation & ACF/PACF
    {
      id: 'm4-qa-16',
      questionNumber: 16,
      part: 'A',
      marks: 3,
      question: 'Define sample autocorrelation ρ_k. Why is ρ₀ always equal to 1.0?',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        keyPoints: [
          'Definition: Sample autocorrelation ρ_k measures the linear correlation between y_t and its lagged copy y_{t-k}.',
          'Lag 0: At k = 0, every observation is paired with itself (y_t vs. y_t), yielding perfect positive correlation ρ₀ = 1.0.',
        ],
      },
    },
    {
      id: 'm4-qa-17',
      questionNumber: 17,
      part: 'A',
      marks: 3,
      question: 'For a white noise series of length n = 144, compute the approximate 95% ACF confidence band.',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        keyPoints: [
          'Formula: ±1.96 / √n.',
          'Calculation: ±1.96 / √144 = ±1.96 / 12 ≈ ±0.163.',
          'Interpretation: Spikes outside [−0.163, +0.163] at lags k ≥ 1 are statistically significant at the 5% level.',
        ],
      },
    },
    {
      id: 'm4-qa-18',
      questionNumber: 18,
      part: 'A',
      marks: 3,
      question: 'Contrast the ACF and PACF signatures of an AR(p) process versus an MA(q) process.',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        keyPoints: [
          'AR(p): ACF decays gradually (geometrically or damped sine); PACF cuts off sharply after lag p.',
          'MA(q): ACF cuts off sharply after lag q; PACF decays gradually.',
        ],
      },
    },
  ],

  partBQuestions: [
    // Topic 4.1: Introduction to Time Series
    {
      id: 'm4-qb-1',
      questionNumber: 1,
      part: 'B',
      marks: 5,
      question:
        'Hourly café sales over 4 hours are [10, 12, 14, 16] units and hourly temperature readings are [30, 32, 34, 36] °C. Resample both to a single 4-hour value, choosing the correct aggregation for each, and justify the choice.',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        shortSummary:
          'Flow variables accumulate over time and are summed; stock/level variables are snapshots and are averaged (or taken last).',
        keyPoints: [
          'Sales is a flow: total units sold in 4 hours = 10 + 12 + 14 + 16 = 52 units (resample with sum()).',
          'Temperature is a stock/level: mean temperature = (30 + 32 + 34 + 36) / 4 = 33 °C (resample with mean(); last() = 36 °C if only the latest reading matters).',
          'Summing temperature (132 °C) or averaging sales (13 units) would both be physically meaningless.',
          'Rule: ask "does the quantity accumulate over the interval?" — yes → sum (sales, rainfall); no → mean/last (price, temperature, inventory).',
        ],
      },
    },
    {
      id: 'm4-qb-2',
      questionNumber: 2,
      part: 'B',
      marks: 5,
      question:
        'For the daily series y = [100, 104, 103, 108, 112], construct the lag-1 feature column, state which rows are usable for training, and explain why shift(-1) would leak the future.',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        shortSummary:
          'shift(1) pulls yesterday into today’s row; shift(-1) pulls tomorrow in — information unavailable at prediction time.',
        keyPoints: [
          'lag_1 = y.shift(1) gives [NaN, 100, 104, 103, 108]: each row now carries the previous day’s value.',
          'The first row has no lag (NaN) and must be dropped, leaving 4 usable training rows.',
          'shift(-1) would give [104, 103, 108, 112, NaN] — tomorrow’s actual value as a feature, which cannot exist when forecasting today.',
          'Leakage inflates validation scores and collapses in deployment; always use positive shifts only, then split chronologically.',
        ],
      },
    },

    // Topic 4.2: Trends & Stationarity
    {
      id: 'm4-qb-3',
      questionNumber: 3,
      part: 'B',
      marks: 5,
      question:
        'An ADF test on monthly revenue gives p = 0.32; after first differencing it gives p = 0.001. Interpret both results and state what series you would model.',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        shortSummary:
          'ADF null hypothesis is a unit root (non-stationary): large p keeps it, small p rejects it.',
        keyPoints: [
          'Raw series: p = 0.32 > 0.05, fail to reject H₀ — revenue behaves like a non-stationary series with a unit root/trend.',
          'Differenced series: p = 0.001 < 0.05, reject H₀ — month-to-month changes Δy_t are stationary.',
          'Model the differenced series (e.g., ARIMA with d = 1), then integrate forecasts back to levels.',
          'Caution: difference only until stationary; extra differencing induces a spurious −0.5 lag-1 autocorrelation (over-differencing).',
        ],
      },
    },
    {
      id: 'm4-qb-4',
      questionNumber: 4,
      part: 'B',
      marks: 5,
      question:
        'For y = [100, 104, 103, 108, 112], compute the first differences and the approximate percentage changes using log differences. Why are log differences preferred for growing series?',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        shortSummary:
          'Differencing removes a stochastic trend; log differencing also stabilises variance and reads as percentage change.',
        keyPoints: [
          'First differences Δy = [4, −1, 5, 4].',
          'Log differences Δln(y) ≈ [+3.92%, −0.97%, +4.74%, +3.64%] (e.g., ln(104/100) = 0.0392).',
          'For small changes Δln(y_t) ≈ (y_t − y_{t−1}) / y_{t−1}, i.e. the proportional growth rate.',
          'Log first, then difference: converts multiplicative growth into additive changes with roughly constant variance, helping stationarity.',
        ],
      },
    },

    // Topic 4.3: Moving Averages (SMA, EMA)
    {
      id: 'm4-qb-5',
      questionNumber: 5,
      part: 'B',
      marks: 5,
      question:
        'Compute the trailing 3-day SMA for the series [12, 15, 14, 18, 20] wherever it is defined, and state the phase lag of this smoother.',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        shortSummary:
          'A trailing k-day SMA averages the last k values equally and lags turning points by (k − 1)/2 steps.',
        keyPoints: [
          'Day 3: (12 + 15 + 14) / 3 = 13.67.',
          'Day 4: (15 + 14 + 18) / 3 = 15.67.',
          'Day 5: (14 + 18 + 20) / 3 = 17.33. Days 1–2 are undefined (NaN) — the window is not yet full.',
          'Phase lag = (k − 1) / 2 = 1 day: the SMA reacts to a level shift one day late, the price of its noise reduction.',
        ],
      },
    },
    {
      id: 'm4-qb-6',
      questionNumber: 6,
      part: 'B',
      marks: 5,
      question:
        'An EMA uses span = 4. Find α, write the weights on the three most recent observations, and explain how EMA memory differs from an SMA window.',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        shortSummary:
          'EMA weights decay geometrically, α(1 − α)^j, giving infinite but fading memory in O(1) storage.',
        keyPoints: [
          'α = 2 / (span + 1) = 2 / 5 = 0.40.',
          'Weights: today α = 0.400, yesterday α(1 − α) = 0.240, two days ago α(1 − α)² = 0.144; the first three already sum to 0.784.',
          'Unlike an SMA, which drops observations abruptly after k steps, EMA never fully forgets — weights just decay toward zero.',
          'Larger α (smaller span) tracks recent changes faster but admits more noise; smaller α smooths more and lags more.',
        ],
      },
    },

    // Topic 4.4: Exponential Smoothing
    {
      id: 'm4-qb-7',
      questionNumber: 7,
      part: 'B',
      marks: 5,
      question:
        'Simple Exponential Smoothing has level ℓ = 50 and α = 0.3. New observations 58 and then 60 arrive. Update the level after each and give the 3-step-ahead forecast.',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        shortSummary:
          'SES corrects the level by α times the forecast error; its multi-step forecast is flat at the final level.',
        keyPoints: [
          'After y = 58: ℓ = 50 + 0.3 × (58 − 50) = 52.4.',
          'After y = 60: ℓ = 52.4 + 0.3 × (60 − 52.4) = 52.4 + 2.28 = 54.68.',
          'Forecasts ŷ_{t+1} = ŷ_{t+2} = ŷ_{t+3} = 54.68 — SES has no trend term, so the horizon path is horizontal.',
          'If the series is genuinely rising, SES will systematically under-forecast; switch to Holt’s method.',
        ],
      },
    },
    {
      id: 'm4-qb-8',
      questionNumber: 8,
      part: 'B',
      marks: 5,
      question:
        'A Holt model ends with level ℓ = 100 and trend b = 3 per period. Give forecasts for h = 1, 2, 3, then repeat with damped trend φ = 0.8 and explain the difference.',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        shortSummary:
          'Holt extrapolates ℓ + h·b; damping shrinks the trend contribution geometrically toward a flat asymptote.',
        keyPoints: [
          'Undamped: ŷ = 100 + 3h → h = 1: 103, h = 2: 106, h = 3: 109.',
          'Damped: ŷ = ℓ + (φ + φ² + … + φ^h)·b → h = 1: 100 + 0.8×3 = 102.40; h = 2: 100 + 1.44×3 = 104.32; h = 3: 100 + 1.952×3 = 105.86.',
          'Damping assumes trends fade rather than continue forever, avoiding unrealistic straight-line extrapolation at long horizons.',
          'As h → ∞ the damped forecast approaches ℓ + φb/(1 − φ) = 100 + 12 = 112, a ceiling the undamped line blows past.',
        ],
      },
    },

    // Topic 4.5: Seasonality & Cycle Analysis
    {
      id: 'm4-qb-9',
      questionNumber: 9,
      part: 'B',
      marks: 5,
      question:
        'Raw additive seasonal indices for four quarters are [−6, +2, +10, −4]. Normalise them, verify the constraint, and state the corresponding constraint for multiplicative indices.',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        shortSummary:
          'Additive indices must sum to zero over a full cycle; subtract their mean from each to enforce it.',
        keyPoints: [
          'Raw sum = −6 + 2 + 10 − 4 = +2, mean = +0.5 — seasonality would add +2 net per year, stealing from the trend.',
          'Normalised indices = raw − 0.5 = [−6.5, +1.5, +9.5, −4.5].',
          'Check: −6.5 + 1.5 + 9.5 − 4.5 = 0 ✓ — over a full year seasonality contributes nothing net.',
          'Multiplicative analogue: indices must average to 1 (sum to m), e.g. 1.20 means 20% above trend.',
        ],
      },
    },
    {
      id: 'm4-qb-10',
      questionNumber: 10,
      part: 'B',
      marks: 5,
      question:
        'August sales are 124 with seasonal index +18; September sales are 103 with seasonal index −6 (additive). Compare raw and seasonally adjusted month-to-month change and interpret.',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        shortSummary:
          'Seasonal adjustment (Y − S) removes the calendar effect so underlying growth can be compared fairly.',
        keyPoints: [
          'Raw change: (103 − 124) / 124 = −16.9% — looks like a collapse.',
          'Adjusted values: August 124 − 18 = 106; September 103 − (−6) = 109.',
          'Adjusted change: (109 − 106) / 106 = +2.8% — the business actually grew.',
          'Most of the raw drop was the predictable end-of-summer seasonal dip, not lost demand; decisions should use adjusted figures.',
        ],
      },
    },

    // Topic 4.6: Autocorrelation & ACF/PACF
    {
      id: 'm4-qb-11',
      questionNumber: 11,
      part: 'B',
      marks: 5,
      question:
        'An AR(1) process has φ = 0.8. Compute its theoretical ACF at lags 1–4, describe its PACF, and state how you would recognise this process from sample plots.',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        shortSummary:
          'AR(1) autocorrelation decays geometrically as ρ_k = φ^k while the PACF cuts off after lag 1.',
        keyPoints: [
          'ρ₁ = 0.8, ρ₂ = 0.8² = 0.64, ρ₃ = 0.8³ = 0.512, ρ₄ = 0.8⁴ ≈ 0.410.',
          'PACF: φ₁₁ = 0.8 at lag 1, then ≈ 0 for all lags ≥ 2 — lag 2 acts only through lag 1.',
          'Recognition: ACF tailing off smoothly + single PACF spike ⇒ AR(1).',
          'Memory half-life: ρ_k falls below 0.5 by lag 3–4, so shocks fade within a few periods (unlike a random walk).',
        ],
      },
    },
    {
      id: 'm4-qb-12',
      questionNumber: 12,
      part: 'B',
      marks: 5,
      question:
        'Residuals from a fitted model (n = 100) have r₁ = 0.30 and r₂ = 0.10. Compute the Ljung–Box Q statistic for h = 2 and test at the 5% level (χ²₂ critical value 5.99).',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        shortSummary:
          'Ljung–Box Q aggregates squared residual autocorrelations; for residuals, failing to reject white noise is the goal.',
        keyPoints: [
          'Q = n(n + 2) · [r₁²/(n − 1) + r₂²/(n − 2)] = 100 × 102 × [0.09/99 + 0.01/98].',
          'Q = 10200 × (0.000909 + 0.000102) = 10200 × 0.001011 ≈ 10.31.',
          'Q = 10.31 > 5.99, so reject H₀ (white noise) at 5% — significant autocorrelation remains in the residuals.',
          'The model has left predictable structure unexploited (mainly lag 1); add an AR/MA term and re-check until p > 0.05.',
        ],
      },
    },
  ],

  partCQuestions: [
    {
      id: 'm4-qc-1',
      questionNumber: 1,
      part: 'C',
      marks: 14,
      question:
        'Explain the complete workflow of preparing a raw time series dataset for analysis in Python. Cover DatetimeIndex parsing, missing timestamp detection, resampling (flow vs. stock metrics), lag/diff feature engineering, and leakage-free chronological splitting.',
      topicTag: '4.1 Introduction to Time Series',
      modelAnswer: {
        shortSummary:
          'Preparing temporal data demands strict chronological ordering, regular frequency enforcement, domain-appropriate aggregation, and leakage-free splits.',
        diagramOrSteps: [
          'Step 1: Parse date column with pd.to_datetime(), sort chronologically, and set as DatetimeIndex.',
          'Step 2: Call asfreq("D") (or relevant period) to expose hidden gaps as explicit NaN rows.',
          'Step 3: Impute gaps thoughtfully (time interpolation for smooth sensors; domain-aware ffill for state variables).',
          'Step 4: Downsample using sum() for flow variables (sales, rainfall) and mean()/last() for stock/level variables (temperature, price).',
          'Step 5: Construct lag features with shift(k) (positive k only!) and change features with diff(1).',
          'Step 6: Split strictly by date cutoff (iloc[:cutoff] / iloc[cutoff:]) or TimeSeriesSplit.',
        ],
        codeSnippet: `import pandas as pd

df = pd.DataFrame({
    "date": ["2026-01-01", "2026-01-02", "2026-01-04", "2026-01-05"],
    "sales": [120, 135, 148, 160],
})
df["date"] = pd.to_datetime(df["date"])
df = df.sort_values("date").set_index("date").asfreq("D")
df["sales"] = df["sales"].interpolate(method="time")
df["lag_1"] = df["sales"].shift(1)
df["diff_1"] = df["sales"].diff(1)

cutoff = int(len(df) * 0.75)
train, test = df.iloc[:cutoff], df.iloc[cutoff:]
print(train, "\\n\\n", test)`,
      },
    },
    {
      id: 'm4-qc-2',
      questionNumber: 2,
      part: 'C',
      marks: 14,
      question:
        'What is stationarity and why is it essential for classical time series modeling? Explain the Augmented Dickey-Fuller (ADF) test, spurious correlation, and the step-by-step transformation pipeline (log transform + differencing) to stationarize a growing seasonal series.',
      topicTag: '4.2 Trends & Stationarity',
      modelAnswer: {
        shortSummary:
          'Weak stationarity ensures mean, variance, and lag-autocovariance stay constant across time, preventing spurious correlations and enabling valid AR/MA inference.',
        detailedExplanation:
          'When two independent series share a trend (e.g., smartwatch sales and solar adoption), raw Pearson correlation approaches +0.97 purely due to shared drift (spurious correlation). A random walk y_t = y_{t-1} + ε_t accumulates shocks permanently, causing Var(y_t) = t·σ² to diverge. Transforming variance first (natural log / Box-Cox) and mean second (first/seasonal differencing) converts non-stationary levels into stationary changes.',
        diagramOrSteps: [
          '1. Plot raw series and rolling mean/std window to spot drift or fan-shaped heteroscedasticity.',
          '2. Run adfuller() on raw series (H₀: unit root / non-stationary).',
          '3. If variance grows with level, apply log transform: z_t = ln(y_t).',
          '4. Apply first differencing: Δz_t = z_t − z_{t-1} (and seasonal differencing Δ_m if repeating waves persist).',
          '5. Re-run adfuller() after .dropna() and confirm p < 0.05 without over-differencing.',
        ],
        codeSnippet: `import numpy as np
from statsmodels.tsa.stattools import adfuller

log_ret = np.log(series).diff().dropna()
stat, pval, _, _, crit, _ = adfuller(log_ret)
print(f"ADF={stat:.3f}, p={pval:.4f}, 5% crit={crit['5%']:.3f}")`,
      },
    },
    {
      id: 'm4-qc-3',
      questionNumber: 3,
      part: 'C',
      marks: 14,
      question:
        'Given the 6-day demand series [40, 44, 42, 48, 50, 46], calculate (a) the trailing 3-day SMA for days 3–6, (b) the recursive EMA with α = 0.5 initialized at y₁ = 40, and (c) evaluate one-step-ahead MAE and RMSE for both methods. Discuss the smoothness-vs-lag tradeoff.',
      topicTag: '4.3 Moving Averages (SMA, EMA)',
      modelAnswer: {
        shortSummary:
          'SMA weights recent k observations equally and lags by (k−1)/2, whereas EMA decays older shocks smoothly in O(1) memory.',
        diagramOrSteps: [
          'SMA(3) values: Day 3 = (40+44+42)/3 = 42.00; Day 4 = (44+42+48)/3 = 44.67; Day 5 = (42+48+50)/3 = 46.67; Day 6 = (48+50+46)/3 = 48.00.',
          'EMA(0.5) values: Day 1 = 40.00; Day 2 = 0.5(44)+0.5(40) = 42.00; Day 3 = 0.5(42)+0.5(42) = 42.00; Day 4 = 0.5(48)+0.5(42) = 45.00; Day 5 = 0.5(50)+0.5(45) = 47.50; Day 6 = 0.5(46)+0.5(47.5) = 46.75.',
          'One-step forecasts (using t−1 to predict t) on Days 4–6:',
          '  SMA(3) preds = [42.00, 44.67, 46.67] vs actual [48, 50, 46] → errors = [6.00, 5.33, −0.67].',
          '  EMA(0.5) preds = [42.00, 45.00, 47.50] vs actual [48, 50, 46] → errors = [6.00, 5.00, −1.50].',
          'MAE (Days 4–6): SMA = 4.00 | EMA = 4.17. RMSE (Days 4–6): SMA = 4.65 | EMA = 4.59.',
          'Tradeoff: Larger k (or smaller α) reduces noise jitter but increases lag during trend reversals and turning points.',
        ],
        codeSnippet: `import pandas as pd, numpy as np
s = pd.Series([40, 44, 42, 48, 50, 46])
sma = s.rolling(3).mean()
ema = s.ewm(alpha=0.5, adjust=False).mean()
print("SMA:", sma.round(2).tolist())
print("EMA:", ema.round(2).tolist())`,
      },
    },
    {
      id: 'm4-qc-4',
      questionNumber: 4,
      part: 'C',
      marks: 14,
      question:
        'Compare Simple Exponential Smoothing (SES), Holt’s Linear Trend, and Holt-Winters Triple Exponential Smoothing. Write the update and h-step forecast equations for each, and demonstrate how to select and fit the right model in Python.',
      topicTag: '4.4 Exponential Smoothing',
      modelAnswer: {
        shortSummary:
          'Choose the smoothing family matching the structural components present: Level only (SES), Level+Trend (Holt), Level+Trend+Seasonality (Holt-Winters).',
        diagramOrSteps: [
          'SES (α): ℓ_t = α·y_t + (1−α)·ℓ_{t-1}; Forecast ŷ_{t+h} = ℓ_t. Best for stationary non-seasonal data.',
          'Holt (α, β): ℓ_t = α·y_t + (1−α)(ℓ_{t-1}+b_{t-1}); b_t = β(ℓ_t−ℓ_{t-1}) + (1−β)b_{t-1}; Forecast ŷ_{t+h} = ℓ_t + h·b_t. Best for trending non-seasonal data.',
          'Holt-Winters Additive (α, β, γ): adds s_t = γ(y_t−ℓ_t) + (1−γ)s_{t-m}; Forecast ŷ_{t+h} = ℓ_t + h·b_t + s_{t+h−m(k+1)}.',
          'Damped Trend: multiplies h·b_t by (φ + φ² + ... + φ^h) to avoid unrealistic straight-line extrapolation on long horizons.',
          'Evaluation: Tune parameters via SSE minimization on training data and score out-of-sample with RMSE, MAE, and MAPE (avoid MAPE if zeros exist).',
        ],
        codeSnippet: `from statsmodels.tsa.holtwinters import ExponentialSmoothing

model = ExponentialSmoothing(
    train,
    trend="add",
    damped_trend=True,
    seasonal="add",
    seasonal_periods=12,
).fit()
forecast = model.forecast(6)`,
      },
    },
    {
      id: 'm4-qc-5',
      questionNumber: 5,
      part: 'C',
      marks: 14,
      question:
        'Describe the classical time series decomposition algorithm step by step for both additive and multiplicative models. Explain why a 2×m centered moving average is needed for even periods, contrast classical decomposition with STL, and explain Trend/Seasonal strength metrics.',
      topicTag: '4.5 Seasonality & Cycle Analysis',
      modelAnswer: {
        shortSummary:
          'Classical decomposition splits Y_t into Trend T_t (centered MA), fixed Seasonal indices S_t, and Residual R_t; STL generalizes this with robust LOESS smoothing.',
        diagramOrSteps: [
          'Step 1 (Trend T_t): Compute centered MA of order m (odd) or 2×m centered MA (even, e.g., m=4 or 12) to align the average squarely on timestamp t.',
          'Step 2 (Detrend): Subtract Y_t − T_t (additive) or divide Y_t / T_t (multiplicative).',
          'Step 3 (Seasonal Indices S_t): Average detrended values by seasonal slot i ∈ {0..m−1}. Normalize additive indices to sum to 0 (multiplicative to average 1).',
          'Step 4 (Residuals R_t): R_t = Y_t − T_t − S_t (additive) or R_t = Y_t / (T_t·S_t) (multiplicative).',
          'Step 5 (Strength): F_T = max(0, 1 − Var(R)/Var(T+R)) and F_S = max(0, 1 − Var(R)/Var(S+R)).',
          'Classical vs. STL: Classical leaves m/2 NaNs at both edges and forces identical seasonal shapes every year. STL estimates all timestamps, allows evolving seasonality, and resists outliers via robust=True.',
        ],
        codeSnippet: `from statsmodels.tsa.seasonal import seasonal_decompose, STL

res = seasonal_decompose(y, model="additive", period=12)
sa_series = y - res.seasonal

stl = STL(y, period=12, robust=True).fit()
print(stl.resid.std())`,
      },
    },
    {
      id: 'm4-qc-6',
      questionNumber: 6,
      part: 'C',
      marks: 14,
      question:
        'Explain Autocorrelation (ACF) and Partial Autocorrelation (PACF) with their mathematical definitions and confidence bands. Show how to use ACF/PACF correlograms to diagnose white noise, random walks, AR(p), MA(q), and seasonal periodicity, and how the Ljung-Box test validates model residuals.',
      topicTag: '4.6 Autocorrelation & ACF/PACF',
      modelAnswer: {
        shortSummary:
          'ACF measures total linear dependence at lag k (direct + indirect), while PACF isolates direct lag-k dependence. Together with ±1.96/√n bands and Ljung-Box, they guide AR/MA identification and residual validation.',
        diagramOrSteps: [
          'Sample ACF: ρ̂_k = Σ_{t=k+1}^n (y_t − ȳ)(y_{t−k} − ȳ) / Σ_{t=1}^n (y_t − ȳ)². Note ρ̂₀ = 1 always.',
          'Sample PACF: Correlation between y_t and y_{t−k} after regressing out intermediate lags y_{t−1}, ..., y_{t−k+1} (computed via Durbin-Levinson recursion).',
          '95% Significance Band: Under white noise, spikes fall within ±1.96/√n roughly 95% of the time.',
          'Diagnostic Signatures:',
          '  • White Noise: All lags k ≥ 1 inside ±1.96/√n.',
          '  • Random Walk / Trend: ACF stays near +1 and decays very slowly → difference first.',
          '  • AR(p): ACF decays geometrically; PACF cuts off sharply after lag p.',
          '  • MA(q): ACF cuts off sharply after lag q; PACF decays geometrically.',
          '  • Seasonal (period m): Repeating spikes at lags m, 2m, 3m.',
          'Residual Validation: Run acorr_ljungbox(resid) — a p-value > 0.05 confirms no predictable autocorrelation remains.',
        ],
        codeSnippet: `from statsmodels.tsa.stattools import acf, pacf
from statsmodels.stats.diagnostic import acorr_ljungbox

print("ACF:", acf(y_diff, nlags=10).round(3))
print("PACF:", pacf(y_diff, nlags=10, method="ywm").round(3))
print(acorr_ljungbox(residuals, lags=[10], return_df=True))`,
      },
    },
  ],
};
