// Friendly, plain-English explanations, exam-ready key definitions,
// relatable everyday examples, and memory tricks for all 37 topics (1.1–5.6).
export const SIMPLE_NOTES = {
  // ===== MODULE 1 =====
  '1.1': {
    plain: 'Data science is turning messy everyday numbers into smart decisions using simple math, code, and common sense.',
    defs: [
      ['Data', 'Raw, unorganized recorded facts such as numbers, text, timestamps, or sensor readings.'],
      ['Data Science', 'An interdisciplinary field combining programming, statistics, and domain knowledge to extract decisions from data.'],
      ['Insight', 'A meaningful pattern discovered from summarized data that explains why something happens or guides action.'],
    ],
    example: 'A food-delivery app checks which rainy evenings cause late orders, finds kitchens get overloaded at 8 PM, and pre-assigns extra riders before the rush.',
    trick: 'Think: Raw Data → Clean Info → Useful Insight → Smart Decision.',
  },
  '1.2': {
    plain: 'A data team works like a restaurant kitchen: each person has a clear job so raw ingredients become a finished dish.',
    defs: [
      ['Data Engineer (DE)', 'Builds and maintains automated pipelines, databases, and ETL workflows so clean data is always ready.'],
      ['Data Analyst (DA)', 'Explores historical data, tracks KPIs, and builds dashboards to explain what happened and why.'],
      ['ML Engineer (MLE)', 'Packages trained models into reliable, low-latency production APIs with monitoring.'],
    ],
    example: 'Data Engineer brings groceries (builds pipelines), Analyst checks daily sales (dashboards), Scientist invents new recipes (models), ML Engineer keeps the stove running 24/7 (deployment).',
    trick: 'DE moves data · DA explains past · DS predicts future · MLE runs it live.',
  },
  '1.3': {
    plain: 'Variables are labeled boxes that store values (numbers, text, True/False) so your program can remember and reuse them.',
    defs: [
      ['Variable', 'A named reference bound to an object stored in memory (e.g., marks = 84).'],
      ['Dynamic Typing', 'Python assigns a variable’s data type automatically at runtime based on the value stored.'],
      ['Mutable vs Immutable', 'Mutable objects (list, dict) can change in place; immutable objects (int, str, tuple) cannot.'],
    ],
    example: 'Saving marks = 84, name = "Aisha", passed = True is just like writing a student’s details on a sticky note.',
    trick: 'Use str for IDs/codes ("0042"), int/float for math, bool for yes/no flags.',
  },
  '1.4': {
    plain: 'Control structures let code make decisions (if/else) and repeat steps automatically (for/while) without copy-pasting.',
    defs: [
      ['Conditional (if/elif/else)', 'A branching block that executes code only when a Boolean expression evaluates to True.'],
      ['Iteration (for / while)', 'Repeating a block across items in a sequence (for) or while a guard condition remains True (while).'],
      ['break vs continue', 'break exits the loop immediately; continue skips the current iteration and moves to the next.'],
    ],
    example: 'Checking 500 exam papers: if marks >= 40 print "Pass", else print "Fail" — and skip corrupted -1 entries with continue.',
    trick: 'for = known list · while = until condition stops · continue = skip one item.',
  },
  '1.5': {
    plain: 'Functions are reusable mini-machines: put inputs in, get a clean answer back — write once, use everywhere.',
    defs: [
      ['Function', 'A named, reusable block of code that performs one specific task and optionally returns a value.'],
      ['Parameter vs Argument', 'A parameter is the variable name in def f(x); an argument is the actual value passed in f(5).'],
      ['Scope', 'The region of code where a variable name is visible (local inside a function vs global outside).'],
    ],
    example: 'A coffee machine button ("Latte") hides boiling, grinding, and pouring inside one simple call.',
    trick: 'Always return values instead of just printing, so other code can reuse them.',
  },
  '1.6': {
    plain: 'Jupyter Notebook mixes live code, charts, and plain-English notes in one interactive lab report.',
    defs: [
      ['Kernel', 'The background Python process that executes code cells and holds variables in memory.'],
      ['Code vs Markdown Cell', 'Code cells run Python and show outputs; Markdown cells hold formatted notes, headings, and formulas.'],
      ['Reproducibility', 'Running a notebook from scratch (Restart & Run All) produces the exact same results on another machine.'],
    ],
    example: 'Like a physics lab record where your formula, graph, and explanation sit right next to each other on the same page.',
    trick: 'Before submitting, always hit Restart & Run All to catch out-of-order bugs.',
  },
  '1.7': {
    plain: 'NumPy lets you run math on entire lists of numbers at once — way faster and cleaner than writing Python loops.',
    defs: [
      ['ndarray', 'A fast, homogeneous, fixed-type N-dimensional array stored in contiguous memory.'],
      ['Vectorization', 'Applying operations across whole arrays simultaneously in compiled C code instead of Python loops.'],
      ['Broadcasting', 'NumPy’s rule for automatically stretching compatible smaller arrays to match larger shapes during math.'],
    ],
    example: 'Adding +5 grace marks to 500 students takes one line (scores + 5) instead of flipping through 500 rows one by one.',
    trick: 'axis=0 goes DOWN columns · axis=1 goes ACROSS rows.',
  },

  // ===== MODULE 2 =====
  '2.1': {
    plain: 'An API is a safe digital waiter that lets your program request live data from another app without seeing its database.',
    defs: [
      ['REST API', 'An HTTP-based interface allowing software to request or send resources using URLs and methods (GET, POST).'],
      ['JSON', 'A lightweight, human-readable text format storing data as key-value pairs and lists.'],
      ['Data Stream', 'Continuous, real-time flow of event records (e.g., stock ticks or IoT readings) arriving sequentially.'],
    ],
    example: 'When your phone shows Bengaluru weather, it calls a weather API and receives a neat JSON reply like {"temp": 26}.',
    trick: 'Status 200 = OK · 404 = Not found · 429 = Too many requests (slow down).',
  },
  '2.2': {
    plain: 'Web scraping reads public webpage HTML to pull out structured tables or lists when no official API exists.',
    defs: [
      ['Web Scraping', 'Automated extraction of structured information from HTML web pages using parsers like BeautifulSoup.'],
      ['DOM Tree', 'The hierarchical tree representation of HTML tags (html → body → div → table) inside a webpage.'],
      ['robots.txt', 'A site file specifying which paths automated bots and scrapers are allowed or disallowed to access.'],
    ],
    example: 'Checking laptop prices across 10 product pages automatically into one spreadsheet instead of copying by hand.',
    trick: 'Always check robots.txt and prefer official APIs whenever available.',
  },
  '2.3': {
    plain: 'Different kinds of data need different math: you can average heights, not pin codes or T-shirt colors.',
    defs: [
      ['Nominal vs Ordinal', 'Nominal labels have no order (city, color); ordinal categories have a ranked order (low/medium/high).'],
      ['Discrete vs Continuous', 'Discrete takes countable integer values (orders); continuous can take any real value (height, temp).'],
      ['Structured vs Unstructured', 'Structured fits fixed rows/columns (SQL/CSV); unstructured lacks a schema (images, free text, audio).'],
    ],
    example: 'Rating "Good/Better/Best" is ordinal (has order), city "Pune/Delhi" is nominal (no order), temperature 36.6°C is continuous.',
    trick: 'Never average IDs, phone numbers, or category codes.',
  },
  '2.4': {
    plain: 'Real datasets always have blanks; you decide whether to fill them smartly (impute) or remove them based on why they are missing.',
    defs: [
      ['Imputation', 'Replacing missing values (NaN) with reasoned estimates such as mean, median, mode, or forward-fill.'],
      ['MCAR / MAR / MNAR', 'Three missingness mechanisms: completely random, linked to observed columns, or linked to the missing value itself.'],
      ['Sentinel Value', 'A fake placeholder like -1 or 999 used to denote missing data that must be converted to NaN first.'],
    ],
    example: 'If one friend forgets to write their salary in a group survey, filling with the median is safer than assuming ₹0 or letting one billionaire skew the average.',
    trick: 'Skewed numbers → Median · Symmetric → Mean · Categories → Mode.',
  },
  '2.5': {
    plain: 'Outliers are extreme values that stick far out from the crowd — either genuine rare events or simple typing mistakes.',
    defs: [
      ['Outlier', 'An observation that deviates markedly from the rest of a dataset, either from error or genuine rarity.'],
      ['IQR Rule (Tukey Fences)', 'Flags values outside [Q1 − 1.5×IQR, Q3 + 1.5×IQR] as potential outliers without assuming normality.'],
      ['Z-Score', 'Measures how many standard deviations a value lies from the mean: z = (x − μ) / σ (commonly |z| > 3).'],
    ],
    example: 'A student’s height entered as 1750 cm instead of 175 cm is a typo; a cricket score of 200* is rare but real.',
    trick: 'Always investigate outliers first — never blindly delete them.',
  },
  '2.6': {
    plain: 'Formatting makes messy text, dates, and units consistent so computers treat identical things as identical.',
    defs: [
      ['Data Standardization (Formatting)', 'Enforcing consistent casing, whitespace, units, data types, and date formats (ISO 8601).'],
      ['Min-Max Normalization', 'Rescaling numeric values linearly into a fixed [0, 1] range: (x − min) / (max − min).'],
      ['Type Casting', 'Converting a column’s storage type (e.g., string "$120.50" → float 120.5) so math operations work.'],
    ],
    example: '"UPI", "upi", and " Upi " look like 3 different payment modes to Python until you clean them into "UPI".',
    trick: 'Strip spaces, fix casing, standardize units, and parse dates into ISO YYYY-MM-DD.',
  },
  '2.7': {
    plain: 'Pandas is Excel on steroids for Python — filter, group, join, and summarize millions of rows in a few readable lines.',
    defs: [
      ['Series vs DataFrame', 'A Series is a single labeled 1D column; a DataFrame is a 2D labeled table of columns.'],
      ['loc vs iloc', '.loc selects rows/columns by label name; .iloc selects strictly by integer position.'],
      ['GroupBy (Split-Apply-Combine)', 'Splits data into groups by a key, applies an aggregation (mean/sum), and combines the summary.'],
    ],
    example: 'Grouping 10,000 Swiggy orders by city to see average delivery time and total revenue in one groupby() line.',
    trick: 'Use .loc for labels, .iloc for integer positions, and groupby() for summaries.',
  },

  // ===== MODULE 3 =====
  '3.1': {
    plain: 'Descriptive statistics summarize an entire pile of numbers into a few snapshots: typical value (center) and spread.',
    defs: [
      ['Mean, Median, Mode', 'Mean is the arithmetic average; median is the middle sorted value; mode is the most frequent value.'],
      ['Variance & Std Dev', 'Variance averages squared deviations from the mean; standard deviation is its square root in original units.'],
      ['IQR (Interquartile Range)', 'The middle 50% spread (Q3 − Q1), robust against extreme outliers.'],
    ],
    example: 'Knowing average class marks is 70 tells half the story; knowing the spread is 5 vs 25 tells whether everyone scored alike or split wildly.',
    trick: 'Center (mean/median/mode) + Spread (range/IQR/SD) together tell the whole story.',
  },
  '3.2': {
    plain: 'A distribution shows the shape of your data — whether values cluster smoothly in the middle or stretch into a long tail.',
    defs: [
      ['Histogram', 'A chart grouping continuous values into adjacent bins to visualize frequency density and shape.'],
      ['Skewness', 'Measures asymmetry: positive skew has a long right tail (mean > median); negative has a long left tail.'],
      ['Modality', 'Number of distinct peaks in a distribution (unimodal = 1 peak, bimodal = 2 peaks).'],
    ],
    example: 'Adult heights form a neat bell curve; household incomes stretch far to the right because a few people earn way more.',
    trick: 'Right tail (skew > 0) → Mean > Median. Symmetric bell → Mean ≈ Median.',
  },
  '3.3': {
    plain: 'Good charts make hidden patterns jump out in 2 seconds — pick the chart that matches the question you are asking.',
    defs: [
      ['Scatter Plot', 'Plots paired numerical variables (x, y) as dots to reveal correlation, clusters, and outliers.'],
      ['Box Plot', 'Compact 5-number summary showing min, Q1, median, Q3, max, and potential outliers.'],
      ['Heatmap', 'A color-coded matrix grid commonly used to inspect pairwise correlations across many features.'],
    ],
    example: 'A line chart shows exam scores rising over months; a bar chart compares subjects; a scatter plot checks study hours vs marks.',
    trick: 'Trend → Line · Category → Bar · Relationship → Scatter · Distribution → Histogram.',
  },
  '3.4': {
    plain: 'Correlation measures how tightly two variables move together on a clean scale from −1 to +1.',
    defs: [
      ['Pearson Correlation (r)', 'Normalized measure of linear association bounded in [−1, +1]; sensitive to outliers and curvature.'],
      ['Spearman Rank (ρₛ)', 'Correlation computed on ordinal ranks, capturing monotonic curved relationships robustly.'],
      ['Multicollinearity', 'High correlation between two or more input features, causing unstable regression coefficients.'],
    ],
    example: 'Ice-cream sales and sunburns rise together in summer — strong correlation, NOT because ice cream causes sunburns (hot weather drives both!).',
    trick: 'Sign = direction (+/−) · Size = strength · Correlation ≠ Causation.',
  },
  '3.5': {
    plain: 'Covariance checks if two variables move together just like correlation, but keeps the original units (not scaled to −1..+1).',
    defs: [
      ['Covariance', 'Expected product of deviations from the means: positive means move together, negative means move opposite.'],
      ['Covariance Matrix (Σ)', 'A symmetric p×p matrix with variances on the diagonal and pairwise covariances off the diagonal.'],
      ['Scale Dependence', 'Multiplying a variable by constant c multiplies its covariance by c, unlike dimensionless correlation.'],
    ],
    example: 'Changing height from meters to centimeters multiplies covariance by 100, whereas correlation stays exactly the same.',
    trick: 'Diagonal of covariance matrix = variance of each feature.',
  },
  '3.6': {
    plain: 'Feature analysis picks the columns that genuinely help predict the answer and drops noisy or duplicate ones.',
    defs: [
      ['Feature Selection', 'Choosing the most informative subset of input variables to improve generalization and simplicity.'],
      ['Feature Redundancy', 'When two features carry nearly identical information (e.g., height_cm and height_m).'],
      ['Leakage Feature', 'An input column containing future or target-derived information unavailable at prediction time.'],
    ],
    example: 'Predicting flat rent: area in sqft and location help a lot; the flat’s house number is pure noise.',
    trick: 'Keep high-signal, low-redundancy features before modeling.',
  },
  '3.7': {
    plain: 'Probability distributions model the math behind randomness — coin flips, waiting times, and natural measurements.',
    defs: [
      ['PMF vs PDF', 'PMF gives exact probabilities for discrete outcomes; PDF gives density whose area gives continuous probability.'],
      ['Normal Distribution', 'Symmetric bell curve fully defined by mean μ and standard deviation σ (68–95–99.7 rule).'],
      ['Binomial & Poisson', 'Binomial counts successes in n independent trials; Poisson counts rare events per fixed interval.'],
    ],
    example: 'Binomial counts how many of 10 cold-calls say yes; Normal models exam marks; Poisson counts emails arriving per hour.',
    trick: 'Binomial = yes/no count · Poisson = events/time · Normal = bell measurements.',
  },
  '3.8': {
    plain: 'Hypothesis testing is a courtroom trial for data: assume "no difference" (H₀) until strong evidence proves otherwise.',
    defs: [
      ['Null Hypothesis (H₀)', 'The default baseline claim of "no effect" or "no difference" assumed true until evidence rejects it.'],
      ['p-Value', 'Probability of seeing data at least as extreme as observed, assuming H₀ is actually true.'],
      ['Type I vs Type II Error', 'Type I (α): false positive (rejecting true H₀). Type II (β): false negative (missing true effect).'],
    ],
    example: 'Checking if a new tutoring method truly raised exam scores by +6 marks — or if it just happened by lucky random chance.',
    trick: 'p < 0.05 → reject H₀ (evidence is strong enough).',
  },
  '3.9': {
    plain: 'ANOVA tests whether 3 or more group averages are truly different in ONE test instead of risking false alarms with many t-tests.',
    defs: [
      ['One-Way ANOVA', 'A statistical test comparing means across 3+ groups by testing variance between vs within groups.'],
      ['F-Statistic', 'Ratio of between-group mean square to within-group mean square (F = MS_between / MS_within).'],
      ['Post-Hoc Test (Tukey HSD)', 'Follow-up comparison used after ANOVA rejects H₀ to identify which specific group pairs differ.'],
    ],
    example: 'Comparing average daily sales across Store Layouts A, B, and C to see if at least one layout genuinely sells more.',
    trick: 'Large F-ratio = big gap between groups compared to noise inside groups.',
  },
  '3.10': {
    plain: 'A confidence interval gives a realistic range around an estimate instead of pretending one single number is exact.',
    defs: [
      ['Confidence Interval (95%)', 'An interval procedure that captures the true population parameter in 95% of repeated random samples.'],
      ['Margin of Error', 'Half-width of the interval (z* · SE), controlling how tightly the estimate is bounded.'],
      ['Statistical vs Practical Significance', 'Tiny p-value means an effect is likely non-zero; effect size tells whether it actually matters.'],
    ],
    example: 'Saying "average delivery takes 28–32 minutes (95% CI)" is far more honest than claiming "exactly 30.0 minutes."',
    trick: 'Bigger sample size n → narrower, sharper confidence interval.',
  },
  '3.11': {
    plain: 'A statistical model splits what you see into Signal (real pattern) + Noise (random wiggle), judged on fresh unseen data.',
    defs: [
      ['Statistical Model', 'Mathematical approximation y = f(x) + ε capturing predictable signal f(x) separately from noise ε.'],
      ['Parameter vs Estimate', 'Parameters (β) are unknown population truths; estimates (β̂) are values computed from sample data.'],
      ['AIC / BIC', 'Information criteria balancing goodness-of-fit against parameter count penalty (lower is better).'],
    ],
    example: 'Like tailoring a shirt: ignore tiny wrinkles (noise) so the shirt fits comfortably when the person moves.',
    trick: 'Observed = Signal f(x) + Noise ε.',
  },

  // ===== MODULE 4 =====
  '4.1': {
    plain: 'Time series data is ordered by clock or calendar — shuffling rows destroys the story, like shuffling frames of a movie.',
    defs: [
      ['Time Series', 'A chronologically ordered sequence of observations indexed by time {y_t : t = 1, …, T}.'],
      ['Resampling', 'Aggregating a time series to a coarser/finer frequency (e.g., daily sales summed to monthly totals).'],
      ['Lag Feature', 'A shifted past value y_{t−k} aligned with time t to quantify temporal memory without leakage.'],
    ],
    example: 'Daily campus café sales depend on yesterday’s sales and the day of the week (Mondays ≠ Sundays).',
    trick: 'Never randomly shuffle time series when splitting train and test.',
  },
  '4.2': {
    plain: 'A stationary series keeps roughly the same average and wiggle over time, so past patterns stay trustworthy.',
    defs: [
      ['Weak Stationarity', 'Constant mean E[y_t] = μ, constant variance Var(y_t) = σ², and lag-only autocovariance.'],
      ['Unit Root (Random Walk)', 'A non-stationary process y_t = y_{t−1} + ε_t where random shocks accumulate permanently.'],
      ['ADF Test', 'Augmented Dickey-Fuller test evaluating H₀: unit root (non-stationary). p < 0.05 confirms stationarity.'],
    ],
    example: 'Raw stock prices wander up and down (non-stationary); daily percentage returns hover steadily around 0% (stationary).',
    trick: 'ADF p < 0.05 = stationary! Fix trend with diff(), growing spread with log().',
  },
  '4.3': {
    plain: 'Moving averages smooth out bumpy noise by averaging recent days so the real direction stands out clearly.',
    defs: [
      ['SMA (Simple Moving Average)', 'Unweighted mean of the last k observations; lags behind turns by (k − 1) / 2 steps.'],
      ['EMA (Exponential Moving Average)', 'Weighted recursive average giving exponentially higher weight α(1 − α)^j to recent points.'],
      ['Span ↔ Alpha', 'Mapping between Pandas span s and smoothing constant α: α = 2 / (s + 1).'],
    ],
    example: 'One festival flash-sale spikes daily café sales, so a 7-day moving average reveals true steady demand.',
    trick: 'SMA = equal weights (lags by (k−1)/2) · EMA = recent days matter more.',
  },
  '4.4': {
    plain: 'Exponential smoothing forecasts the future by blending your last guess with how wrong it just was.',
    defs: [
      ['SES (Simple ES)', 'Tracks level ℓ_t only (parameter α), producing a flat horizontal multi-step forecast.'],
      ['Holt’s Linear Trend', 'Adds a slope state b_t (parameter β) to project linear upward or downward trends forward.'],
      ['Holt-Winters (Triple ES)', 'Adds seasonal index s_t (parameter γ, period m) to forecast level, trend, and seasonality.'],
    ],
    example: 'If your monthly bike fuel budget was ₹200 too low, nudge next month’s forecast up by a fraction α of ₹200.',
    trick: 'Level only → SES · +Trend → Holt · +Season → Holt-Winters.',
  },
  '4.5': {
    plain: 'Decomposition splits a bumpy time series into three clean layers: long-term Trend, repeating Seasonality, and leftover Noise.',
    defs: [
      ['Additive vs Multiplicative', 'Additive (T+S+R) fits constant wave height; multiplicative (T×S×R) fits swings scaling with trend.'],
      ['Seasonal Adjustment', 'Removing estimated seasonality (Y − S or Y / S) to expose true underlying growth.'],
      ['Cycle vs Seasonality', 'Seasonality repeats at a fixed calendar period; cycles fluctuate in duration and amplitude.'],
    ],
    example: 'AC electricity bills jump every May (seasonality) and climb yearly as more rooms get ACs (trend).',
    trick: 'Constant wave height → Additive (T+S+R) · Growing funnel → Multiplicative (T×S×R).',
  },
  '4.6': {
    plain: 'Autocorrelation checks how strongly today resembles yesterday, last week, or last year.',
    defs: [
      ['ACF (Autocorrelation)', 'Total linear correlation between y_t and y_{t−k}, including indirect chains via intermediate lags.'],
      ['PACF (Partial ACF)', 'Direct correlation between y_t and y_{t−k} after removing the effects of lags 1 through k−1.'],
      ['White Noise', 'Uncorrelated random errors centered at zero; all lags k ≥ 1 lie inside ±1.96/√n bands.'],
    ],
    example: 'Hourly power demand at 2 PM today looks almost identical to 2 PM yesterday — a big spike at lag 24!',
    trick: 'PACF cuts off → AR(p) · ACF cuts off → MA(q) · Slow decay → difference first.',
  },

  // ===== MODULE 5 =====
  '5.1': {
    plain: 'Simple linear regression draws the single best straight line through scattered dots by making squared misses as small as possible.',
    defs: [
      ['OLS (Ordinary Least Squares)', 'Method choosing β₀ and β₁ that minimize the Sum of Squared Residuals (SSE).'],
      ['Residual (eᵢ)', 'Signed prediction error on an observation: actual minus predicted (eᵢ = yᵢ − ŷᵢ).'],
      ['Gradient Descent', 'Iterative optimization algorithm stepping downhill opposite the loss gradient using learning rate η.'],
    ],
    example: 'Predicting exam marks from study hours: every +1 extra hour adds about +4.5 marks on average.',
    trick: 'OLS line always passes through (x̄, ȳ), and residuals sum to 0.',
  },
  '5.2': {
    plain: 'Multiple regression uses several clues at once to predict one outcome, measuring each clue’s effect while holding others fixed.',
    defs: [
      ['Multiple Linear Regression', 'Models y as a linear combination of p features: ŷ = β₀ + β₁x₁ + … + βₚxₚ.'],
      ['Normal Equation', 'Closed-form matrix solution β̂ = (XᵀX)⁻¹Xᵀy yielding exact OLS weights.'],
      ['VIF (Variance Inflation Factor)', 'Measures multicollinearity severity per feature: VIFⱼ = 1 / (1 − Rⱼ²).'],
    ],
    example: 'Predicting house price from area (sqft), bedrooms, and age together gives a much sharper price than area alone.',
    trick: 'Interpret each slope "holding all other features constant."',
  },
  '5.3': {
    plain: 'Feature scaling puts big numbers and small numbers on a fair playing field so giant units do not bully the model.',
    defs: [
      ['Standardization (Z-Score)', 'Centers a feature to mean 0 and standard deviation 1: z = (x − μ) / σ.'],
      ['Min-Max Scaling', 'Rescales values linearly into [0, 1] using (x − min) / (max − min); sensitive to outliers.'],
      ['Robust Scaler', 'Scales using median and IQR, staying unaffected by extreme outlier spikes.'],
    ],
    example: 'Comparing salary (₹5,00,000) and age (25) without scaling lets salary drown out age in distance and gradient steps.',
    trick: 'Fit scaler on TRAIN only, then .transform() on TEST.',
  },
  '5.4': {
    plain: 'Overfitting is memorizing practice questions without understanding — great score on training, poor score on the real exam.',
    defs: [
      ['Bias–Variance Tradeoff', 'Test MSE = Bias² + Variance + σ². Too simple → high bias; too complex → high variance.'],
      ['K-Fold Cross-Validation', 'Rotates the held-out validation fold K times and averages scores for reliable model selection.'],
      ['Ridge (L2) Regularization', 'Adds penalty α·Σwⱼ² to shrink large weights and tame overfitting variance.'],
    ],
    example: 'A wiggly degree-9 curve hits every past point perfectly yet predicts crazy numbers for new students.',
    trick: 'High train + low test = Overfit (use Ridge or CV) · Both low = Underfit.',
  },
  '5.5': {
    plain: 'Residuals are the model’s leftovers (actual − predicted). Clean random crumbs mean you can trust the line; shapes mean trouble.',
    defs: [
      ['Heteroscedasticity', 'Non-constant residual variance (funnel shape) violating OLS constant-spread assumptions.'],
      ['R² vs Adjusted R²', 'R² = 1 − RSS/TSS measures variance explained; Adjusted R² penalizes useless extra features p.'],
      ['High Leverage Point', 'An observation with an extreme x value far from x̄ capable of strongly tilting the OLS slope.'],
    ],
    example: 'If delivery-time errors form a widening cone on longer trips, your model needs a curve or log transform.',
    trick: 'Plain R² never drops on extra junk columns — check Adjusted R² too.',
  },
  '5.6': {
    plain: 'Scikit-learn gives every ML algorithm the exact same simple buttons: .fit(), .predict(), and .score().',
    defs: [
      ['Estimator & Transformer', 'Estimators learn targets (.fit/.predict/.score); transformers reshape features (.fit/.transform).'],
      ['Pipeline', 'Chains preprocessing steps and an estimator into one atomic, leakage-proof object.'],
      ['GridSearchCV', 'Exhaustively evaluates combinations of hyperparameters using K-fold cross-validation.'],
    ],
    example: 'Like a standard power socket — swap LinearRegression for Ridge or Lasso in one line without rewiring your pipeline.',
    trick: 'Always pass 2D X (n, p), chain steps in a Pipeline, save the whole Pipeline with joblib.',
  },
};
