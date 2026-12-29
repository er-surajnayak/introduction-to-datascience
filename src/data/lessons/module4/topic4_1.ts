import { LessonContent } from '@/types/lesson';

export const topic4_1: LessonContent = {
  id: 'm4-t1',
  topicNumber: '4.1',
  slug: 'introduction-to-time-series',
  moduleId: 'module-4',
  title: 'Introduction to Time Series',
  subtitle:
    'Understanding Temporal Order, DateTime Indexing, Resampling, Frequency, Lag Operations, and the Four Core Components of Time-Indexed Data',
  estimatedMinutes: 30,
  difficulty: 'Intermediate',
  tags: [
    'Time Series',
    'Temporal Data',
    'DatetimeIndex',
    'Resampling',
    'Lag Features',
    'Trend',
    'Seasonality',
    'Cyclic',
    'Residual',
    'Pandas',
    'Time Series Forecasting',
  ],
  objectives: [
    'Explain why chronological order fundamentally changes how data must be stored, split, and analyzed compared to cross-sectional datasets.',
    'Differentiate between cross-sectional data, time series data, and panel (longitudinal) data with engineering examples.',
    'Identify the four canonical components of a time series: Trend (T), Seasonality (S), Cyclical (C), and Irregular/Residual noise (I or R).',
    'Distinguish regular vs. irregular timestamps and apply Pandas DatetimeIndex, asfreq(), and resample() correctly.',
    'Compute lag features (shift) and first differences (diff) to capture temporal dependence without introducing future data leakage.',
    'Design leakage-free chronological train/test splits instead of random shuffling.',
  ],
  hook: {
    title: 'Why Shuffling a Campus Café Ledger Destroyed the Forecast',
    story:
      'A student analytics team tried to predict Monday coffee sales for the campus café. They loaded 12 months of daily sales into a DataFrame, ran train_test_split(..., shuffle=True), and celebrated a 94% R² score. Then Monday arrived—and their model missed actual demand by 38%. Why? Because random shuffling let the model peek at Tuesday’s exam-week spike to "predict" Monday. Cross-sectional rows can be shuffled like cards; time series rows are frames of a movie. Reorder the frames and you destroy the plot.',
    analogy:
      'A cross-sectional dataset is a photograph of 100 students taken at the exact same instant. A time series is a time-lapse video of a single student’s heart rate across 24 hours. In the video, every frame depends on the frame right before it—and playing it out of order turns signal into nonsense.',
    realWorldImpact:
      'From electricity grid load balancing and hospital ICU vitals monitoring to cloud auto-scaling and algorithmic trading, temporal modeling powers real-time engineering decisions wherever past behavior shapes future demand.',
  },
  coreConcept: {
    headline: 'Time Is Not Just Another Column—It Is the Structural Spine of Your Data',
    explanation:
      'A time series is an ordered sequence of observations indexed by time: {y_t : t = 1, 2, …, T}. Unlike IID (independent and identically distributed) tabular samples, consecutive observations in a time series are correlated (autocorrelated). Before modeling, an engineer inspects sampling frequency, missing timestamps, resampling aggregation rules, and the four structural components: Trend, Seasonality, Cycles, and Irregular Residuals.',
    keyPillars: [
      {
        title: '1. Strict Chronological Order',
        description:
          'Observations cannot be randomly shuffled during validation. Always split chronologically so training strictly precedes testing.',
      },
      {
        title: '2. Regular Frequency & Indexing',
        description:
          'Converting raw strings to a Pandas DatetimeIndex unlocks calendar slicing, gap detection, resampling (upsampling/downsampling), and rolling windows.',
      },
      {
        title: '3. The Four Components (T, S, C, R)',
        description:
          'Every time series combines long-term direction (Trend), fixed-calendar repetition (Seasonality), variable-length waves (Cycles), and random shocks (Residuals).',
      },
      {
        title: '4. Lags & Differences',
        description:
          'The shift(k) operator aligns y_{t-k} beside y_t to quantify memory, while diff(1) computes period-over-period change y_t - y_{t-1}.',
      },
    ],
  },
  interactiveType: 'time-series-lab',
  technicalExplanation: {
    title: 'Formal Notation, Data Structures, and Decomposition Preview',
    deepDive:
      'A discrete univariate time series is written as a sequence indexed by equally spaced timestamps t ∈ {1, 2, …, T}:\n\n$$Y_t = f(T_t, S_t, C_t, R_t)$$\n\nIn classical additive form, $Y_t = T_t + S_t + R_t$ (where cyclical behavior is often absorbed into the smooth trend-cycle $T_t$). In multiplicative form, $Y_t = T_t \\times S_t \\times R_t$, appropriate when seasonal swings grow proportionally with the overall level.',
    bulletPoints: [
      'Cross-Sectional Data: Many entities, one timestamp (e.g., exam scores of 200 students today).',
      'Univariate Time Series: One entity, many timestamps (e.g., daily power load of one city for 5 years).',
      'Multivariate Time Series: Multiple synchronized variables over time (e.g., CPU, RAM, and latency per minute).',
      'Downsampling vs. Upsampling: Resampling daily -> weekly (sum/mean) reduces resolution; hourly -> 15-min requires interpolation or forward-fill.',
      'Lag Operator (Backshift B): B y_t = y_{t-1}, and B^k y_t = y_{t-k}.',
    ],
    equations: [
      'Y_t = T_t + S_t + R_t \\quad (\\text{Additive Form})',
      'Y_t = T_t \\times S_t \\times R_t \\quad (\\text{Multiplicative Form})',
      '\\Delta Y_t = Y_t - Y_{t-1} = (1 - B) Y_t',
      '\\text{Train} = \\{Y_1, \\dots, Y_{t_0}\\}, \\quad \\text{Test} = \\{Y_{t_0+1}, \\dots, Y_T\\}',
    ],
  },
  codeExamples: [
    {
      title: 'Pandas DatetimeIndex, Frequency & Resampling Pipeline',
      description: 'Parse timestamps, enforce regular daily frequency, inspect gaps, and resample to weekly totals.',
      language: 'python',
      code: `import pandas as pd

raw = {
    "date": ["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-05", "2026-01-06"],
    "cups_sold": [118, 132, 129, 156, 94],
}
df = pd.DataFrame(raw)
df["date"] = pd.to_datetime(df["date"])
df = df.sort_values("date").set_index("date")

# Enforce daily frequency to expose missing 2026-01-04
daily = df.asfreq("D")
print("Missing dates:\\n", daily[daily["cups_sold"].isna()])

# Create lag-1 and first difference features
daily["lag_1"] = daily["cups_sold"].shift(1)
daily["diff_1"] = daily["cups_sold"].diff(1)
print("\\nWith lag and diff:\\n", daily)

# Resample to 3-day rolling average summary
weekly_mean = daily["cups_sold"].resample("3D").mean()
print("\\n3-Day Mean:\\n", weekly_mean.round(1))`,
      lineExplanations: [
        { line: 8, text: 'Converts string dates into proper pandas datetime64 objects.' },
        { line: 9, text: 'Sorts chronologically and promotes date to the DataFrame index.' },
        { line: 12, text: 'asfreq("D") explicitly inserts NaN rows for missing calendar days.' },
        { line: 16, text: 'shift(1) aligns yesterday’s sales with today without leakage.' },
        { line: 17, text: 'diff(1) computes day-over-day change y_t - y_{t-1}.' },
        { line: 21, text: 'resample("3D").mean() aggregates observations into 3-day buckets.' },
      ],
      output: `Missing dates:
             cups_sold
date                 
2026-01-04        NaN

With lag and diff:
             cups_sold  lag_1  diff_1
date                                
2026-01-01      118.0    NaN     NaN
2026-01-02      132.0  118.0    14.0
2026-01-03      129.0  132.0    -3.0
2026-01-04        NaN  129.0     NaN
2026-01-05      156.0    NaN     NaN
2026-01-06       94.0  156.0   -62.0

3-Day Mean:
date
2026-01-01    126.3
2026-01-04    125.0
Freq: 3D, Name: cups_sold, dtype: float64`,
    },
    {
      title: 'Chronological Train-Test Split (No Data Leakage)',
      description: 'Split a time series strictly by cutoff index rather than random shuffling.',
      language: 'python',
      code: `import pandas as pd

dates = pd.date_range("2026-01-01", periods=10, freq="D")
sales = pd.Series([118, 132, 129, 141, 156, 94, 86, 124, 139, 135], index=dates)

split_idx = int(len(sales) * 0.8)
train = sales.iloc[:split_idx]
test = sales.iloc[split_idx:]

print("Train period:", train.index.min().date(), "to", train.index.max().date(), f"({len(train)} days)")
print("Test period: ", test.index.min().date(), "to", test.index.max().date(), f"({len(test)} days)")`,
      lineExplanations: [
        { line: 3, text: 'Generates 10 consecutive daily timestamps starting Jan 1, 2026.' },
        { line: 6, text: 'Computes the 80% chronological cutoff index.' },
        { line: 7, text: 'First 80% of timeline forms the strictly past training window.' },
        { line: 8, text: 'Final 20% forms the strictly future evaluation window.' },
      ],
      output: `Train period: 2026-01-01 to 2026-01-08 (8 days)
Test period:  2026-01-09 to 2026-01-10 (2 days)`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Using random train_test_split() on time series data',
      why: 'Random shuffling leaks future observations into the training set, inflating validation accuracy while failing catastrophically on real future data.',
      correction: 'Always split chronologically using index slicing or sklearn.model_selection.TimeSeriesSplit.',
      wrongCode: `from sklearn.model_selection import train_test_split
train, test = train_test_split(df, test_size=0.2, shuffle=True)`,
      correctCode: `cutoff = int(len(df) * 0.8)
train, test = df.iloc[:cutoff], df.iloc[cutoff:]`,
    },
    {
      mistake: 'Ignoring missing timestamps before calling shift(1)',
      why: 'If 2026-01-04 is missing from the table, shift(1) silently pairs Jan 5 with Jan 3 instead of exposing the gap.',
      correction: 'Sort by date, set a DatetimeIndex, and call asfreq() to surface missing periods explicitly.',
      wrongCode: `df["prev"] = df["cups_sold"].shift(1)`,
      correctCode: `df = df.sort_index().asfreq("D")
df["prev"] = df["cups_sold"].shift(1)`,
    },
    {
      mistake: 'Confusing seasonality with business cycles',
      why: 'Seasonality repeats at a fixed, known calendar period (every 7 days, 12 months). Cycles fluctuate in duration and amplitude (e.g., recessions every 3–9 years).',
      correction: 'Model fixed periods with seasonal components and variable macro swings as trend-cycle.',
    },
    {
      mistake: 'Using negative shift(-k) as a model feature',
      why: 'shift(-1) pulls tomorrow’s value into today’s row, creating blatant look-ahead leakage.',
      correction: 'Reserve shift(-k) strictly for target label alignment, never as an input feature.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Should I sum or average when downsampling this metric?',
      context: 'You are converting daily observations into monthly summaries.',
      reasoning: 'Flow quantities (sales, rainfall, pageviews) accumulate over time and should be summed. State quantities (temperature, CPU %, stock closing price) represent snapshots and should be averaged or last-sampled.',
      ruleOfThumb: 'Flow → sum(). Stock/Level/Rate → mean() or last().',
    },
    {
      question: 'Is this repeating wave seasonal or cyclical?',
      context: 'You see recurring peaks in your line plot.',
      reasoning: 'Check whether the spacing between peaks stays locked to a calendar interval (e.g., always December or always Monday). Fixed period = seasonal; drifting period = cyclical.',
      ruleOfThumb: 'If you can mark the peak on a wall calendar next year, it is seasonal.',
    },
    {
      question: 'Do I have enough history to detect a pattern?',
      context: 'A stakeholder wants annual seasonality forecasts from 8 months of data.',
      reasoning: 'To separate a recurring annual cycle from a one-off trend or shock, you generally need at least 2 full seasonal cycles.',
      ruleOfThumb: 'Collect ≥ 2 full periods before modeling seasonality.',
    },
  ],
  quiz: [
    {
      id: 'm4-t1-q1',
      question: 'Why does random shuffling break train/test evaluation for time series?',
      options: [
        'It makes the DataFrame unsorted alphabetically.',
        'It leaks future information into the training set and breaks temporal dependence.',
        'It converts datetime indexes into strings.',
        'It removes seasonal patterns from the target column.',
      ],
      correctIndex: 1,
      explanation: 'Shuffling lets the model train on future points surrounding a test point, producing unrealistically optimistic accuracy.',
    },
    {
      id: 'm4-t1-q2',
      question: 'Which component captures fixed, calendar-locked patterns like weekend retail spikes?',
      options: ['Trend', 'Seasonality', 'Cyclical', 'Residual'],
      correctIndex: 1,
      explanation: 'Seasonality repeats with a fixed, known period tied to the calendar (hourly, daily, weekly, monthly, quarterly).',
    },
    {
      id: 'm4-t1-q3',
      question: 'What does df.asfreq("D") accomplish before creating lag features?',
      options: [
        'It removes all weekend rows automatically.',
        'It calculates a 7-day rolling mean.',
        'It enforces a regular daily grid, exposing missing dates as NaN.',
        'It interpolates missing values using cubic splines.',
      ],
      correctIndex: 2,
      explanation: 'asfreq("D") inserts missing timestamps as NaN rows so shift(1) truly means 1 day earlier rather than 1 row earlier.',
    },
    {
      id: 'm4-t1-q4',
      question: 'When downsampling daily revenue to monthly revenue, which aggregation is correct?',
      options: ['mean()', 'sum()', 'std()', 'diff()'],
      correctIndex: 1,
      explanation: 'Revenue is a flow variable accumulated across days, so monthly revenue is the sum of daily revenues.',
    },
    {
      id: 'm4-t1-q5',
      question: 'What is the backshift/lag operator expression for the first difference Δy_t?',
      options: ['y_t + y_{t-1}', 'y_t - y_{t-1}', 'y_t / y_{t-1}', 'y_{t+1} - y_t'],
      correctIndex: 1,
      explanation: 'The first difference subtracts the immediately preceding observation: Δy_t = y_t - y_{t-1} = (1 - B)y_t.',
    },
  ],
  summary: {
    takeaways: [
      'Time series observations are chronologically ordered and temporally dependent; never shuffle them.',
      'Decompose mental models into four components: Trend (T), Seasonality (S), Cyclical (C), and Residual noise (R).',
      'Always parse timestamps into a sorted DatetimeIndex and run asfreq() to surface missing periods.',
      'Use shift(k) for lag features, diff(1) for changes, and chronological splits to prevent look-ahead leakage.',
    ],
    nextUpText: 'Next, in Topic 4.2, you will test whether a time series has constant mean and variance over time—the critical foundation known as Stationarity.',
  },
  prevTopic: { slug: '../module-3/statistical-modelling', title: '3.11 Introduction to Statistical Modelling' },
  nextTopic: { slug: 'trends-and-stationarity', title: '4.2 Trends & Stationarity' },
};
