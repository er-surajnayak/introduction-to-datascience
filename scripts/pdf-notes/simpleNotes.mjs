// Friendly, plain-English explanations, relatable everyday examples, and memory tricks
// for all 37 topics (1.1–5.6) used in the concise A4 exam study PDFs.
export const SIMPLE_NOTES = {
  // ===== MODULE 1 =====
  '1.1': {
    plain: 'Data science is turning messy everyday numbers into smart decisions using simple math, code, and common sense.',
    example: 'A food-delivery app checks which rainy evenings cause late orders, finds kitchens get overloaded at 8 PM, and pre-assigns extra riders before the rush.',
    trick: 'Think: Raw Data → Clean Info → Useful Insight → Smart Decision.',
  },
  '1.2': {
    plain: 'A data team works like a restaurant kitchen: each person has a clear job so raw ingredients become a finished dish.',
    example: 'Data Engineer brings groceries (builds pipelines), Analyst checks daily sales (dashboards), Scientist invents new recipes (models), ML Engineer keeps the stove running 24/7 (deployment).',
    trick: 'DE moves data · DA explains past · DS predicts future · MLE runs it live.',
  },
  '1.3': {
    plain: 'Variables are labeled boxes that store values (numbers, text, True/False) so your program can remember and reuse them.',
    example: 'Saving marks = 84, name = "Aisha", passed = True is just like writing a student’s details on a sticky note.',
    trick: 'Use str for IDs/codes ("0042"), int/float for math, bool for yes/no flags.',
  },
  '1.4': {
    plain: 'Control structures let code make decisions (if/else) and repeat steps automatically (for/while) without copy-pasting.',
    example: 'Checking 500 exam papers: if marks >= 40 print "Pass", else print "Fail" — and skip corrupted -1 entries with continue.',
    trick: 'for = known list · while = until condition stops · continue = skip one item.',
  },
  '1.5': {
    plain: 'Functions are reusable mini-machines: put inputs in, get a clean answer back — write once, use everywhere.',
    example: 'A coffee machine button ("Latte") hides boiling, grinding, and pouring inside one simple call.',
    trick: 'Always return values instead of just printing, so other code can reuse them.',
  },
  '1.6': {
    plain: 'Jupyter Notebook mixes live code, charts, and plain-English notes in one interactive lab report.',
    example: 'Like a physics lab record where your formula, graph, and explanation sit right next to each other on the same page.',
    trick: 'Before submitting, always hit Restart & Run All to catch out-of-order bugs.',
  },
  '1.7': {
    plain: 'NumPy lets you run math on entire lists of numbers at once — way faster and cleaner than writing Python loops.',
    example: 'Adding +5 grace marks to 500 students takes one line (scores + 5) instead of flipping through 500 rows one by one.',
    trick: 'axis=0 goes DOWN columns · axis=1 goes ACROSS rows.',
  },

  // ===== MODULE 2 =====
  '2.1': {
    plain: 'An API is a safe digital waiter that lets your program request live data from another app without seeing its database.',
    example: 'When your phone shows Bengaluru weather, it calls a weather API and receives a neat JSON reply like {"temp": 26}.',
    trick: 'Status 200 = OK · 404 = Not found · 429 = Too many requests (slow down).',
  },
  '2.2': {
    plain: 'Web scraping reads public webpage HTML to pull out structured tables or lists when no official API exists.',
    example: 'Checking laptop prices across 10 product pages automatically into one spreadsheet instead of copying by hand.',
    trick: 'Always check robots.txt and prefer official APIs whenever available.',
  },
  '2.3': {
    plain: 'Different kinds of data need different math: you can average heights, not pin codes or T-shirt colors.',
    example: 'Rating "Good/Better/Best" is ordinal (has order), city "Pune/Delhi" is nominal (no order), temperature 36.6°C is continuous.',
    trick: 'Never average IDs, phone numbers, or category codes.',
  },
  '2.4': {
    plain: 'Real datasets always have blanks; you decide whether to fill them smartly (impute) or remove them based on why they are missing.',
    example: 'If one friend forgets to write their salary in a group survey, filling with the median is safer than assuming ₹0 or letting one billionaire skew the average.',
    trick: 'Skewed numbers → Median · Symmetric → Mean · Categories → Mode.',
  },
  '2.5': {
    plain: 'Outliers are extreme values that stick far out from the crowd — either genuine rare events or simple typing mistakes.',
    example: 'A student’s height entered as 1750 cm instead of 175 cm is a typo; a cricket score of 200* is rare but real.',
    trick: 'Always investigate outliers first — never blindly delete them.',
  },
  '2.6': {
    plain: 'Formatting makes messy text, dates, and units consistent so computers treat identical things as identical.',
    example: '"UPI", "upi", and " Upi " look like 3 different payment modes to Python until you clean them into "UPI".',
    trick: 'Strip spaces, fix casing, standardize units, and parse dates into ISO YYYY-MM-DD.',
  },
  '2.7': {
    plain: 'Pandas is Excel on steroids for Python — filter, group, join, and summarize millions of rows in a few readable lines.',
    example: 'Grouping 10,000 Swiggy orders by city to see average delivery time and total revenue in one groupby() line.',
    trick: 'Use .loc for labels, .iloc for integer positions, and groupby() for summaries.',
  },

  // ===== MODULE 3 =====
  '3.1': {
    plain: 'Descriptive statistics summarize an entire pile of numbers into a few snapshots: typical value (center) and spread.',
    example: 'Knowing average class marks is 70 tells half the story; knowing the spread is 5 vs 25 tells whether everyone scored alike or split wildly.',
    trick: 'Center (mean/median/mode) + Spread (range/IQR/SD) together tell the whole story.',
  },
  '3.2': {
    plain: 'A distribution shows the shape of your data — whether values cluster smoothly in the middle or stretch into a long tail.',
    example: 'Adult heights form a neat bell curve; household incomes stretch far to the right because a few people earn way more.',
    trick: 'Right tail (skew > 0) → Mean > Median. Symmetric bell → Mean ≈ Median.',
  },
  '3.3': {
    plain: 'Good charts make hidden patterns jump out in 2 seconds — pick the chart that matches the question you are asking.',
    example: 'A line chart shows exam scores rising over months; a bar chart compares subjects; a scatter plot checks study hours vs marks.',
    trick: 'Trend → Line · Category → Bar · Relationship → Scatter · Distribution → Histogram.',
  },
  '3.4': {
    plain: 'Correlation measures how tightly two variables move together on a clean scale from −1 to +1.',
    example: 'Ice-cream sales and sunburns rise together in summer — strong correlation, NOT because ice cream causes sunburns (hot weather drives both!).',
    trick: 'Sign = direction (+/−) · Size = strength · Correlation ≠ Causation.',
  },
  '3.5': {
    plain: 'Covariance checks if two variables move together just like correlation, but keeps the original units (not scaled to −1..+1).',
    example: 'Changing height from meters to centimeters multiplies covariance by 100, whereas correlation stays exactly the same.',
    trick: 'Diagonal of covariance matrix = variance of each feature.',
  },
  '3.6': {
    plain: 'Feature analysis picks the columns that genuinely help predict the answer and drops noisy or duplicate ones.',
    example: 'Predicting flat rent: area in sqft and location help a lot; the flat’s house number is pure noise.',
    trick: 'Keep high-signal, low-redundancy features before modeling.',
  },
  '3.7': {
    plain: 'Probability distributions model the math behind randomness — coin flips, waiting times, and natural measurements.',
    example: 'Binomial counts how many of 10 cold-calls say yes; Normal models exam marks; Poisson counts emails arriving per hour.',
    trick: 'Binomial = yes/no count · Poisson = events/time · Normal = bell measurements.',
  },
  '3.8': {
    plain: 'Hypothesis testing is a courtroom trial for data: assume "no difference" (H₀) until strong evidence proves otherwise.',
    example: 'Checking if a new tutoring method truly raised exam scores by +6 marks — or if it just happened by lucky random chance.',
    trick: 'p < 0.05 → reject H₀ (evidence is strong enough).',
  },
  '3.9': {
    plain: 'ANOVA tests whether 3 or more group averages are truly different in ONE test instead of risking false alarms with many t-tests.',
    example: 'Comparing average daily sales across Store Layouts A, B, and C to see if at least one layout genuinely sells more.',
    trick: 'Large F-ratio = big gap between groups compared to noise inside groups.',
  },
  '3.10': {
    plain: 'A confidence interval gives a realistic range around an estimate instead of pretending one single number is exact.',
    example: 'Saying "average delivery takes 28–32 minutes (95% CI)" is far more honest than claiming "exactly 30.0 minutes."',
    trick: 'Bigger sample size n → narrower, sharper confidence interval.',
  },
  '3.11': {
    plain: 'A statistical model splits what you see into Signal (real pattern) + Noise (random wiggle), judged on fresh unseen data.',
    example: 'Like tailoring a shirt: ignore tiny wrinkles (noise) so the shirt fits comfortably when the person moves.',
    trick: 'Observed = Signal f(x) + Noise ε.',
  },

  // ===== MODULE 4 =====
  '4.1': {
    plain: 'Time series data is ordered by clock or calendar — shuffling rows destroys the story, like shuffling frames of a movie.',
    example: 'Daily campus café sales depend on yesterday’s sales and the day of the week (Mondays ≠ Sundays).',
    trick: 'Never randomly shuffle time series when splitting train and test.',
  },
  '4.2': {
    plain: 'A stationary series keeps roughly the same average and wiggle over time, so past patterns stay trustworthy.',
    example: 'Raw stock prices wander up and down (non-stationary); daily percentage returns hover steadily around 0% (stationary).',
    trick: 'ADF p < 0.05 = stationary! Fix trend with diff(), growing spread with log().',
  },
  '4.3': {
    plain: 'Moving averages smooth out bumpy noise by averaging recent days so the real direction stands out clearly.',
    example: 'One festival flash-sale spikes daily café sales, so a 7-day moving average reveals true steady demand.',
    trick: 'SMA = equal weights (lags by (k−1)/2) · EMA = recent days matter more.',
  },
  '4.4': {
    plain: 'Exponential smoothing forecasts the future by blending your last guess with how wrong it just was.',
    example: 'If your monthly bike fuel budget was ₹200 too low, nudge next month’s forecast up by a fraction α of ₹200.',
    trick: 'Level only → SES · +Trend → Holt · +Season → Holt-Winters.',
  },
  '4.5': {
    plain: 'Decomposition splits a bumpy time series into three clean layers: long-term Trend, repeating Seasonality, and leftover Noise.',
    example: 'AC electricity bills jump every May (seasonality) and climb yearly as more rooms get ACs (trend).',
    trick: 'Constant wave height → Additive (T+S+R) · Growing funnel → Multiplicative (T×S×R).',
  },
  '4.6': {
    plain: 'Autocorrelation checks how strongly today resembles yesterday, last week, or last year.',
    example: 'Hourly power demand at 2 PM today looks almost identical to 2 PM yesterday — a big spike at lag 24!',
    trick: 'PACF cuts off → AR(p) · ACF cuts off → MA(q) · Slow decay → difference first.',
  },

  // ===== MODULE 5 =====
  '5.1': {
    plain: 'Simple linear regression draws the single best straight line through scattered dots by making squared misses as small as possible.',
    example: 'Predicting exam marks from study hours: every +1 extra hour adds about +4.5 marks on average.',
    trick: 'OLS line always passes through (x̄, ȳ), and residuals sum to 0.',
  },
  '5.2': {
    plain: 'Multiple regression uses several clues at once to predict one outcome, measuring each clue’s effect while holding others fixed.',
    example: 'Predicting house price from area (sqft), bedrooms, and age together gives a much sharper price than area alone.',
    trick: 'Interpret each slope "holding all other features constant."',
  },
  '5.3': {
    plain: 'Feature scaling puts big numbers and small numbers on a fair playing field so giant units do not bully the model.',
    example: 'Comparing salary (₹5,00,000) and age (25) without scaling lets salary drown out age in distance and gradient steps.',
    trick: 'Fit scaler on TRAIN only, then .transform() on TEST.',
  },
  '5.4': {
    plain: 'Overfitting is memorizing practice questions without understanding — great score on training, poor score on the real exam.',
    example: 'A wiggly degree-9 curve hits every past point perfectly yet predicts crazy numbers for new students.',
    trick: 'High train + low test = Overfit (use Ridge or CV) · Both low = Underfit.',
  },
  '5.5': {
    plain: 'Residuals are the model’s leftovers (actual − predicted). Clean random crumbs mean you can trust the line; shapes mean trouble.',
    example: 'If delivery-time errors form a widening cone on longer trips, your model needs a curve or log transform.',
    trick: 'Plain R² never drops on extra junk columns — check Adjusted R² too.',
  },
  '5.6': {
    plain: 'Scikit-learn gives every ML algorithm the exact same simple buttons: .fit(), .predict(), and .score().',
    example: 'Like a standard power socket — swap LinearRegression for Ridge or Lasso in one line without rewiring your pipeline.',
    trick: 'Always pass 2D X (n, p), chain steps in a Pipeline, save the whole Pipeline with joblib.',
  },
};
