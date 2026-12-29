import { QuestionBankItem, ModuleQuestionBank } from './module1';

export const module3QuestionBank: ModuleQuestionBank = {
  moduleId: 'module-3',
  moduleNumber: 3,
  title: 'Exploratory Data Analysis',
  unitName: 'Unit 3 — Exploratory Data Analysis',
  partAQuestions: [
    {
      id: 'm3-qa-1',
      questionNumber: 1,
      part: 'A',
      marks: 3,
      question: "Define mean, median and mode. When is the median preferred over the mean?",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Mean = sum of values / n; median = middle value after sorting; mode = most frequent value.",
          "Median is preferred for skewed data or data with outliers (e.g. salaries) because it is resistant to extreme values, while the mean is pulled toward them.",
        ],
      },
    },
    {
      id: 'm3-qa-2',
      questionNumber: 2,
      part: 'A',
      marks: 3,
      question: "What do variance and standard deviation measure? Why is standard deviation easier to interpret?",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Both measure spread around the mean; variance is the average squared deviation, standard deviation is its square root.",
          "Standard deviation is in the original units of the data, variance is in squared units.",
        ],
      },
    },
    {
      id: 'm3-qa-3',
      questionNumber: 3,
      part: 'A',
      marks: 3,
      question: "State the five-number summary and the IQR outlier rule.",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Five numbers: minimum, Q1, median (Q2), Q3, maximum.",
          "IQR = Q3 - Q1. Points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR are flagged as potential outliers.",
        ],
      },
    },
    {
      id: 'm3-qa-4',
      questionNumber: 4,
      part: 'A',
      marks: 3,
      question: "What is a distribution? Differentiate symmetric, right-skewed and left-skewed distributions.",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "A distribution describes how values of a variable are spread across possible outcomes.",
          "Symmetric: mean = median; right-skewed (long right tail): mean > median, e.g. income; left-skewed: mean < median, e.g. age at retirement.",
        ],
      },
    },
    {
      id: 'm3-qa-5',
      questionNumber: 5,
      part: 'A',
      marks: 3,
      question: "What is skewness? What does positive and negative skewness indicate?",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "Skewness measures asymmetry of a distribution.",
          "Positive: long tail on the right; negative: long tail on the left; near zero: roughly symmetric.",
        ],
      },
    },
    {
      id: 'm3-qa-6',
      questionNumber: 6,
      part: 'A',
      marks: 3,
      question: "Differentiate unimodal, bimodal and multimodal distributions with examples.",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "Unimodal: one peak (heights of students).",
          "Bimodal: two peaks (marks of two merged sections with different difficulty).",
          "Multimodal: three or more peaks; often signals mixed subgroups.",
        ],
      },
    },
    {
      id: 'm3-qa-7',
      questionNumber: 7,
      part: 'A',
      marks: 3,
      question: "Why is data visualization important in EDA? Give two reasons.",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "Reveals patterns, trends, clusters and outliers that summary numbers hide (Anscombe's quartet).",
          "Communicates findings quickly to non-technical stakeholders.",
        ],
      },
    },
    {
      id: 'm3-qa-8',
      questionNumber: 8,
      part: 'A',
      marks: 3,
      question: "Which chart suits: (a) trend over time (b) comparing categories (c) relationship between two numeric variables?",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "(a) Line chart.",
          "(b) Bar chart.",
          "(c) Scatter plot.",
        ],
      },
    },
    {
      id: 'm3-qa-9',
      questionNumber: 9,
      part: 'A',
      marks: 3,
      question: "Differentiate Matplotlib and Seaborn.",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "Matplotlib: low-level, full control, verbose.",
          "Seaborn: high-level statistical plots on top of Matplotlib, works directly with DataFrames, better defaults.",
        ],
      },
    },
    {
      id: 'm3-qa-10',
      questionNumber: 10,
      part: 'A',
      marks: 3,
      question: "Define Pearson correlation. What is its range and what do the extremes mean?",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "Pearson r measures direction and strength of linear association between two numeric variables.",
          "Range -1 to +1: +1 perfect positive linear, -1 perfect negative linear, 0 no linear association.",
        ],
      },
    },
    {
      id: 'm3-qa-11',
      questionNumber: 11,
      part: 'A',
      marks: 3,
      question: "Why does correlation not imply causation? Give an example.",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "A third confounding variable, reverse causation or coincidence can create association.",
          "Example: ice-cream sales and drowning correlate because hot weather drives both.",
        ],
      },
    },
    {
      id: 'm3-qa-12',
      questionNumber: 12,
      part: 'A',
      marks: 3,
      question: "Differentiate Pearson and Spearman correlation.",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "Pearson: linear association on raw values, sensitive to outliers.",
          "Spearman: monotonic association on ranks, robust to outliers and curvature.",
        ],
      },
    },
    {
      id: 'm3-qa-13',
      questionNumber: 13,
      part: 'A',
      marks: 3,
      question: "Define covariance. What does its sign tell you, and what does its magnitude not tell you?",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Cov(X,Y) = average product of paired deviations from means: E[(X-meanX)(Y-meanY)].",
          "Sign: positive = move together, negative = move oppositely. Magnitude depends on units/scale, so it cannot be compared across variable pairs directly.",
        ],
      },
    },
    {
      id: 'm3-qa-14',
      questionNumber: 14,
      part: 'A',
      marks: 3,
      question: "Differentiate sample and population covariance.",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Population: divide sum of cross-products by N.",
          "Sample: divide by n-1 (Bessel correction) for an unbiased estimate of population covariance.",
        ],
      },
    },
    {
      id: 'm3-qa-15',
      questionNumber: 15,
      part: 'A',
      marks: 3,
      question: "What are the diagonal and off-diagonal entries of a covariance matrix?",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Diagonal: variance of each variable with itself.",
          "Off-diagonal (i,j): covariance between variable i and j; matrix is symmetric.",
        ],
      },
    },
    {
      id: 'm3-qa-16',
      questionNumber: 16,
      part: 'A',
      marks: 3,
      question: "What is feature analysis? Name its three levels.",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "Studying each input variable's distribution, quality and relationship with target/other features before modelling.",
          "Levels: univariate, bivariate, multivariate.",
        ],
      },
    },
    {
      id: 'm3-qa-17',
      questionNumber: 17,
      part: 'A',
      marks: 3,
      question: "What is data leakage in feature analysis? Give an example.",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "A feature contains information unavailable at prediction time or derived from the target.",
          "Example: predicting loan default using 'collections_calls_after_default' - perfect in training, absent in production.",
        ],
      },
    },
    {
      id: 'm3-qa-18',
      questionNumber: 18,
      part: 'A',
      marks: 3,
      question: "Why check cardinality of a categorical feature?",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "Very high cardinality (IDs, pincodes) causes sparse one-hot columns, overfitting and memorisation.",
          "Low cardinality (2-10 levels) suits one-hot; high cardinality needs target/frequency encoding or grouping rare levels.",
        ],
      },
    },
    {
      id: 'm3-qa-19',
      questionNumber: 19,
      part: 'A',
      marks: 3,
      question: "Differentiate PMF, PDF and CDF.",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "PMF: P(X=x) for discrete X; values sum to 1.",
          "PDF: density for continuous X; probability = area under curve over an interval, height can exceed 1.",
          "CDF: F(x)=P(X<=x) for both; non-decreasing from 0 to 1.",
        ],
      },
    },
    {
      id: 'm3-qa-20',
      questionNumber: 20,
      part: 'A',
      marks: 3,
      question: "When do you use Binomial vs Poisson distribution?",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "Binomial: fixed n independent trials, success probability p; count of successes.",
          "Poisson: count of events in a fixed time/space interval with average rate lambda, no fixed trial count.",
        ],
      },
    },
    {
      id: 'm3-qa-21',
      questionNumber: 21,
      part: 'A',
      marks: 3,
      question: "State mean and variance of Normal, Binomial and Poisson distributions.",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "Normal: mean mu, variance sigma^2.",
          "Binomial: mean np, variance np(1-p).",
          "Poisson: mean = variance = lambda.",
        ],
      },
    },
    {
      id: 'm3-qa-22',
      questionNumber: 22,
      part: 'A',
      marks: 3,
      question: "Define null and alternative hypotheses with an example.",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "H0: default/no-effect claim assumed true for the test (e.g. new teaching method does not change mean marks).",
          "H1: claim we seek evidence for (mean marks differ / increase).",
        ],
      },
    },
    {
      id: 'm3-qa-23',
      questionNumber: 23,
      part: 'A',
      marks: 3,
      question: "What is a p-value? State one common misinterpretation.",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "P-value = probability of data at least as extreme as observed, assuming H0 is true.",
          "Misinterpretation: it is NOT the probability that H0 is true.",
        ],
      },
    },
    {
      id: 'm3-qa-24',
      questionNumber: 24,
      part: 'A',
      marks: 3,
      question: "Differentiate Type I and Type II errors.",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "Type I: reject true H0 (false alarm), probability alpha.",
          "Type II: fail to reject false H0 (missed effect), probability beta; power = 1-beta.",
        ],
      },
    },
    {
      id: 'm3-qa-25',
      questionNumber: 25,
      part: 'A',
      marks: 3,
      question: "What does ANOVA test, and why not run many t-tests instead?",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "ANOVA tests whether several group means are all equal, in one test.",
          "Many pairwise t-tests inflate family-wise Type I error: 10 tests at 5% give ~40% chance of a false positive.",
        ],
      },
    },
    {
      id: 'm3-qa-26',
      questionNumber: 26,
      part: 'A',
      marks: 3,
      question: "Define SSB, SSW and the F statistic.",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "SSB: between-group sum of squares (group means vs grand mean).",
          "SSW: within-group sum of squares (points vs own group mean).",
          "F = (SSB/dfB)/(SSW/dfW) = MSB/MSW; large F argues group means differ.",
        ],
      },
    },
    {
      id: 'm3-qa-27',
      questionNumber: 27,
      part: 'A',
      marks: 3,
      question: "State assumptions of one-way ANOVA.",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "Independent observations.",
          "Residuals approximately normal within groups.",
          "Homogeneity of variance across groups (equal population variances).",
        ],
      },
    },
    {
      id: 'm3-qa-28',
      questionNumber: 28,
      part: 'A',
      marks: 3,
      question: "Define a 95% confidence interval. Give the correct interpretation.",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "Interval estimate = estimate +/- margin of error, built so the procedure captures the true parameter in 95% of repeated samples.",
          "Correct: 95% refers to the long-run procedure, not a 95% probability for this specific interval.",
        ],
      },
    },
    {
      id: 'm3-qa-29',
      questionNumber: 29,
      part: 'A',
      marks: 3,
      question: "What three factors control CI width?",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "Sample size n (larger -> narrower, via SE = sd/sqrt(n)).",
          "Variability sd (larger -> wider).",
          "Confidence level (higher confidence -> wider).",
        ],
      },
    },
    {
      id: 'm3-qa-30',
      questionNumber: 30,
      part: 'A',
      marks: 3,
      question: "How are CIs and p-values related?",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "A 95% CI excluding the null value corresponds to two-tailed p < 0.05 for the matching test.",
          "CI adds magnitude/precision information the p-value alone hides.",
        ],
      },
    },
    {
      id: 'm3-qa-31',
      questionNumber: 31,
      part: 'A',
      marks: 3,
      question: "What is a statistical model? Explain signal + noise.",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "A mathematical description linking inputs to an outcome with estimated parameters.",
          "Outcome = systematic signal f(X) + irreducible/random noise; modelling estimates f.",
        ],
      },
    },
    {
      id: 'm3-qa-32',
      questionNumber: 32,
      part: 'A',
      marks: 3,
      question: "Differentiate overfitting and underfitting.",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "Underfitting: too simple, high bias, poor train and test performance.",
          "Overfitting: memorises training noise, great train, poor test performance.",
        ],
      },
    },
    {
      id: 'm3-qa-33',
      questionNumber: 33,
      part: 'A',
      marks: 3,
      question: "What is the bias-variance tradeoff?",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "Total error = bias^2 + variance + irreducible noise.",
          "Simpler models: high bias, low variance; complex models reverse this; optimum balances both.",
        ],
      },
    },
  ],
  partBQuestions: [
    {
      id: 'm3-qb-1',
      questionNumber: 1,
      part: 'B',
      marks: 5,
      question: "Explain measures of central tendency and dispersion with suitable examples.",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Central tendency: mean, median, mode - where the centre lies.",
          "Dispersion: range, IQR, variance, standard deviation - how spread out values are.",
          "Example: two classes with mean 70 but SD 5 vs 20 need different teaching interventions; centre alone hides this.",
          "Use median+IQR for skewed data, mean+SD for roughly symmetric data.",
        ],
      },
    },
    {
      id: 'm3-qb-2',
      questionNumber: 2,
      part: 'B',
      marks: 5,
      question: "A dataset has values 4, 8, 6, 5, 3. Compute mean, variance (sample) and standard deviation.",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Mean = 26/5 = 5.2.",
          "Deviations: -1.2, 2.8, 0.8, -0.2, -2.2; squared sum = 1.44+7.84+0.64+0.04+4.84 = 14.8.",
          "Sample variance = 14.8/(5-1) = 3.7; sample SD = sqrt(3.7) = 1.92.",
        ],
      },
    },
    {
      id: 'm3-qb-3',
      questionNumber: 3,
      part: 'B',
      marks: 5,
      question: "Explain histograms: how bin width affects interpretation, with an example.",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "Histogram bars show frequency of values in bins; shape reveals centre, spread, skew, modality.",
          "Too few bins hide structure (bimodality disappears); too many bins make noise look like structure.",
          "Try several bin widths (e.g. Freedman-Diaconis) and check conclusions are stable.",
        ],
      },
    },
    {
      id: 'm3-qb-4',
      questionNumber: 4,
      part: 'B',
      marks: 5,
      question: "Explain the empirical rule for a normal distribution.",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "For a normal distribution approx. 68% of values lie within 1 SD of the mean.",
          "Approx. 95% within 2 SD and 99.7% within 3 SD.",
          "Useful for spotting unusual values: beyond 3 SD is rare under normality.",
        ],
      },
    },
    {
      id: 'm3-qb-5',
      questionNumber: 5,
      part: 'B',
      marks: 5,
      question: "Explain the anatomy of a good chart: title, axes, labels, legend, scale.",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "Title states the message; axis labels carry units; legend only when multiple series.",
          "Scales start sensibly (bar charts from zero), no chartjunk, colour encodes meaning consistently.",
          "Annotate key points instead of forcing readers to guess values.",
        ],
      },
    },
    {
      id: 'm3-qb-6',
      questionNumber: 6,
      part: 'B',
      marks: 5,
      question: "Explain box plots and violin plots. When is each preferred?",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "Box plot: median, quartiles, whiskers, outlier points - compact group comparison.",
          "Violin: box plus KDE shape - shows modality and density.",
          "Prefer violin when shape matters and sample size is adequate; box for small samples/clarity.",
        ],
      },
    },
    {
      id: 'm3-qb-7',
      questionNumber: 7,
      part: 'B',
      marks: 5,
      question: "Explain correlation matrices and heatmaps in feature analysis.",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "Matrix holds pairwise r for all numeric features; diagonal = 1, symmetric.",
          "Heatmap with diverging palette (coolwarm, vmin=-1, vmax=1) spots redundant feature pairs and target associations.",
          "High |r| between inputs signals multicollinearity risk; low |r| with target does not prove uselessness (nonlinear effects).",
        ],
      },
    },
    {
      id: 'm3-qb-8',
      questionNumber: 8,
      part: 'B',
      marks: 5,
      question: "Compute Pearson r for X=[1,2,3,4,5], Y=[2,4,5,4,5]. Interpret.",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "Means: x=3, y=4. Deviations x: -2,-1,0,1,2; y: -2,0,1,0,1.",
          "Cross-products sum = 4+0+0+0+2 = 6; sum sq x = 10, sum sq y = 6.",
          "r = 6/sqrt(60) = 0.775: strong positive linear association.",
        ],
      },
    },
    {
      id: 'm3-qb-9',
      questionNumber: 9,
      part: 'B',
      marks: 5,
      question: "Explain covariance vs correlation with a units example.",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Correlation = Cov(X,Y)/(sdX*sdY): dimensionless, bounded [-1,1].",
          "Covariance carries product units (e.g. hour-marks); converting hours to minutes multiplies covariance by 60, r unchanged.",
          "Use covariance when scale matters (portfolio risk, PCA); correlation for comparing association strength.",
        ],
      },
    },
    {
      id: 'm3-qb-10',
      questionNumber: 10,
      part: 'B',
      marks: 5,
      question: "For X=[2,4,6], Y=[3,5,7] compute sample covariance and correlation.",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Means x=4, y=5. Deviations x: -2,0,2; y: -2,0,2.",
          "Cross-products: 4,0,4 sum=8; sample cov = 8/(3-1) = 4.",
          "sdX = sdY = 2, so r = 4/(2*2) = 1: perfect positive linear relationship.",
        ],
      },
    },
    {
      id: 'm3-qb-11',
      questionNumber: 11,
      part: 'B',
      marks: 5,
      question: "Match analysis method to variable types: numeric-numeric, categorical-numeric, categorical-categorical.",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "Numeric-numeric: scatter, Pearson/Spearman correlation.",
          "Categorical-numeric: box/violin by group, group means, ANOVA/t-test.",
          "Categorical-categorical: cross-tab proportions, chi-square test, Cramer's V.",
        ],
      },
    },
    {
      id: 'm3-qb-12',
      questionNumber: 12,
      part: 'B',
      marks: 5,
      question: "Explain near-constant and high-missingness features: keep or drop?",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "Near-constant: almost no variance, little signal, can break scaling; usually drop or investigate.",
          "High missingness: check if missingness itself is informative (add indicator) before dropping; >60-70% missing rarely helps.",
          "Decide with target relationship + domain meaning, not a blind threshold.",
        ],
      },
    },
    {
      id: 'm3-qb-13',
      questionNumber: 13,
      part: 'B',
      marks: 5,
      question: "Explain choosing a probability distribution for a scenario, with three examples.",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "Count of defective items in 100 trials -> Binomial.",
          "Calls per hour at a call centre -> Poisson.",
          "Measurement errors/heights -> Normal; waiting time between events -> Exponential.",
          "Check support (counts vs continuous), bounds, and mean-variance relationship against data.",
        ],
      },
    },
    {
      id: 'm3-qb-14',
      questionNumber: 14,
      part: 'B',
      marks: 5,
      question: "A fair coin is tossed 10 times. Find P(exactly 6 heads) and expected heads.",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "Binomial n=10, p=0.5. P(X=6)=C(10,6)(0.5)^10=210/1024=0.205.",
          "Expected heads = np = 5; variance = np(1-p)=2.5.",
        ],
      },
    },
    {
      id: 'm3-qb-15',
      questionNumber: 15,
      part: 'B',
      marks: 5,
      question: "Explain z-test vs t-test: when is each used?",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "Z-test: population SD known (or very large n), normal statistic.",
          "T-test: SD estimated from sample; t distribution with n-1 df accounts for extra uncertainty; standard choice in practice.",
          "Variants: one-sample, two-sample (independent), paired.",
        ],
      },
    },
    {
      id: 'm3-qb-16',
      questionNumber: 16,
      part: 'B',
      marks: 5,
      question: "Explain one-tailed vs two-tailed tests and alpha.",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "Two-tailed: H1 is 'different in either direction'; alpha split across both tails.",
          "One-tailed: direction pre-specified; all alpha in one tail - more power that way, blind the other way.",
          "Alpha (often 0.05) is the tolerated Type I error rate, fixed before seeing data.",
        ],
      },
    },
    {
      id: 'm3-qb-17',
      questionNumber: 17,
      part: 'B',
      marks: 5,
      question: "Explain post-hoc tests after a significant ANOVA.",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "ANOVA says at least one mean differs, not which pairs.",
          "Post-hoc (Tukey HSD) compares all pairs controlling family-wise error.",
          "Report pairwise differences with adjusted p-values/CIs plus effect size eta-squared.",
        ],
      },
    },
    {
      id: 'm3-qb-18',
      questionNumber: 18,
      part: 'B',
      marks: 5,
      question: "Three groups n=5 each: SSB=90, SSW=60. Compute F and interpret qualitatively.",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "dfB=2, dfW=12. MSB=45, MSW=5.",
          "F=45/5=9.0 - between-group variation 9x within; strong evidence means differ (compare F crit approx 3.89 at 5%).",
        ],
      },
    },
    {
      id: 'm3-qb-19',
      questionNumber: 19,
      part: 'B',
      marks: 5,
      question: "Sample mean 50, sd 12, n=36. Build a 95% CI for the mean (z approx).",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "SE = 12/sqrt(36) = 2.",
          "Margin = 1.96*2 = 3.92.",
          "95% CI = (46.08, 53.92).",
        ],
      },
    },
    {
      id: 'm3-qb-20',
      questionNumber: 20,
      part: 'B',
      marks: 5,
      question: "Explain standard error vs standard deviation.",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "SD: spread of individual observations.",
          "SE: spread of the sample mean across repeated samples = sd/sqrt(n); shrinks with n.",
          "Use SD to describe data, SE/CI to describe estimate precision.",
        ],
      },
    },
    {
      id: 'm3-qb-21',
      questionNumber: 21,
      part: 'B',
      marks: 5,
      question: "Explain train/test split and cross-validation.",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "Hold out test data untouched during fitting to estimate generalisation.",
          "K-fold CV rotates validation folds for stabler estimates, especially small data.",
          "Never tune repeatedly on test set - it becomes training data (leakage).",
        ],
      },
    },
    {
      id: 'm3-qb-22',
      questionNumber: 22,
      part: 'B',
      marks: 5,
      question: "Explain residuals and why we plot them.",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "Residual = observed - predicted.",
          "Residual plots reveal nonlinearity, heteroscedasticity, outliers that metrics average away.",
          "Random scatter around zero = assumptions plausible; patterns = model misspecified.",
        ],
      },
    },
  ],
  partCQuestions: [
    {
      id: 'm3-qc-1',
      questionNumber: 1,
      part: 'C',
      marks: 14,
      question: "Discuss descriptive statistics as the first step of EDA: what questions does it answer, which summaries suit which data types, and how do outliers distort them? Illustrate with a student-marks example and Pandas describe().",
      topicTag: "3.1 Descriptive Statistics",
      modelAnswer: {
        keyPoints: [
          "Purpose: understand centre, spread, shape, missingness before modelling.",
          "Numeric: mean/median, SD/IQR, percentiles; categorical: counts, mode, proportions.",
          "Outliers inflate mean and SD, barely move median/IQR - compare both to detect them.",
          "df.describe() gives count, mean, SD, min, quartiles, max per numeric column; pair with histograms/box plots.",
          "Worked example: marks with one 100 among 40s - mean jumps, median stable, conclusion changes.",
        ],
      },
    },
    {
      id: 'm3-qc-2',
      questionNumber: 2,
      part: 'C',
      marks: 14,
      question: "Explain distribution shape analysis in EDA: histograms, KDE, skewness, kurtosis, modality and outliers. How do you decide a transformation (log, sqrt) is needed? Use income or house-price data as the running example.",
      topicTag: "3.2 Distributions",
      modelAnswer: {
        keyPoints: [
          "Plot first: histogram + KDE overlay; read centre, spread, tails, peaks.",
          "Quantify: skewness, kurtosis, quartiles; check mean vs median gap.",
          "Right-skewed positive data (income, prices): log transform compresses tail, stabilises variance.",
          "Validate after transforming: re-plot, re-check skew; remember to interpret/model on transformed scale or back-transform predictions.",
          "Outliers vs long tail: genuine tail values are data, not errors - do not delete blindly.",
        ],
      },
    },
    {
      id: 'm3-qc-3',
      questionNumber: 3,
      part: 'C',
      marks: 14,
      question: "Design an EDA dashboard for student performance data (marks, attendance, study hours, branch, gender): choose charts for each question, justify each choice, and list misleading-chart traps you would avoid.",
      topicTag: "3.3 Data Visualization",
      modelAnswer: {
        keyPoints: [
          "Distributions: histograms/KDE per numeric variable; box plots by branch.",
          "Relationships: scatter study hours vs marks with hue=branch; correlation heatmap for numeric block.",
          "Comparisons: bar chart of mean marks by branch with error bars; count plot for gender/branch sizes.",
          "Traps: truncated y-axis on bars, pie with many slices, dual axes, rainbow palette, overplotting without alpha.",
          "Story order: overview, then drill-down, then conclusion with annotated insights.",
        ],
      },
    },
    {
      id: 'm3-qc-4',
      questionNumber: 4,
      part: 'C',
      marks: 14,
      question: "Explain multicollinearity: causes, detection (correlation matrix, VIF), effects on linear models, and remedies. Illustrate with housing features area_sqft and area_sqm.",
      topicTag: "3.4 Correlation",
      modelAnswer: {
        keyPoints: [
          "Cause: one feature is a linear combination/conversion of others (sqft vs sqm, r=1).",
          "Detection: pairwise |r| near 1, VIF > 5-10, unstable coefficients/sign flips.",
          "Effects: inflated coefficient variance, unreliable interpretation; predictions may still be fine.",
          "Remedies: drop one redundant feature, combine features, regularisation (Ridge), PCA.",
          "Always check domain meaning before dropping - keep the more interpretable/available feature.",
        ],
      },
    },
    {
      id: 'm3-qc-5',
      questionNumber: 5,
      part: 'C',
      marks: 14,
      question: "Explain covariance matrices end-to-end: construction from a data matrix, properties (symmetry, positive semidefinite), reading a 3x3 example, NumPy/Pandas computation, and why PCA is built on the covariance matrix.",
      topicTag: "3.5 Covariance Matrices",
      modelAnswer: {
        keyPoints: [
          "Centre columns; Sigma = Xc^T Xc/(n-1); entry (i,j) = cov of features i,j.",
          "Symmetric; diagonal = variances; PSD so eigenvalues >= 0.",
          "np.cov(data, rowvar=False); df.cov() pairwise, watch NaN handling.",
          "PCA: eigenvectors of Sigma are principal axes, eigenvalues = variance along each axis.",
          "Scale sensitivity: standardise features first unless units are comparable/meaningful.",
        ],
      },
    },
    {
      id: 'm3-qc-6',
      questionNumber: 6,
      part: 'C',
      marks: 14,
      question: "Design a complete feature-analysis workflow for a churn dataset (numeric, categorical, date and ID columns): univariate checks, bivariate vs target, redundancy, leakage audit and final keep/drop/transform decisions.",
      topicTag: "3.6 Feature Analysis",
      modelAnswer: {
        keyPoints: [
          "Inventory types; drop IDs; parse dates into tenure/recency features.",
          "Univariate: distributions, missing %, cardinality, near-constant flags.",
          "Bivariate vs churn: correlation/box plots numeric; churn rate by category with counts.",
          "Redundancy: correlation matrix/VIF; keep interpretable one of a collinear pair.",
          "Leakage audit: any post-churn fields removed; validate with time-based split.",
          "Document every decision; re-check after encoding/scaling.",
        ],
      },
    },
    {
      id: 'm3-qc-7',
      questionNumber: 7,
      part: 'C',
      marks: 14,
      question: "Explain theoretical probability distributions vs empirical distributions from data (Topic 3.2): random variables, PMF/PDF/CDF, Binomial/Poisson/Normal/Exponential with parameters and use-cases, and scipy.stats workflow (pmf/pdf/cdf/ppf/rvs) with a worked normal-probability example.",
      topicTag: "3.7 Probability Distributions",
      modelAnswer: {
        keyPoints: [
          "Empirical = observed frequencies; theoretical = model with parameters fitted/assumed.",
          "Discrete: PMF; continuous: PDF area; CDF unifies both; ppf inverts CDF for percentiles.",
          "Families by scenario: trials->Binomial, rates->Poisson, symmetric noise->Normal, waiting times->Exponential.",
          "scipy: stats.binom.pmf, poisson.pmf, norm.cdf/ppf, expon.pdf, rvs for simulation.",
          "Example: marks ~ N(70,10): P(X>85)=1-Phi(1.5)=0.0668.",
        ],
      },
    },
    {
      id: 'm3-qc-8',
      questionNumber: 8,
      part: 'C',
      marks: 14,
      question: "A coaching institute claims a new method raises mean marks from 65. Sample of 25 students: mean 69, SD 10. Test at 5% level (two-tailed), interpret p-value, effect size and assumptions. Show SciPy code.",
      topicTag: "3.8 Hypothesis Testing",
      modelAnswer: {
        keyPoints: [
          "H0 mu=65, H1 mu!=65. SE = 10/sqrt(25) = 2; t = (69-65)/2 = 2.0, df=24.",
          "Critical t(0.975,24)=2.064; |t|<critical, fail to reject at 5%; p approx 0.057.",
          "Effect size Cohen d = 4/10 = 0.4 (medium) - borderline significance is a sample-size issue.",
          "Assumptions: independent observations, roughly normal marks/no extreme outliers.",
          "Code: scipy.stats.ttest_1samp(scores, 65).",
        ],
      },
    },
    {
      id: 'm3-qc-9',
      questionNumber: 9,
      part: 'C',
      marks: 14,
      question: "Explain one-way ANOVA end-to-end with a teaching-method example (3 methods, marks): hypotheses, ANOVA table construction, F test, assumptions checks, post-hoc and effect size, with SciPy/statsmodels code.",
      topicTag: "3.9 ANOVA",
      modelAnswer: {
        keyPoints: [
          "H0: all method means equal; H1: at least one differs.",
          "Table: sources Between/Within/Total, SS, df, MS, F, p.",
          "scipy.stats.f_oneway(a,b,c); statsmodels OLS + anova_lm for full table.",
          "Check residuals normality + Levene test for equal variances; Kruskal-Wallis if violated.",
          "Tukey HSD for pairs; eta-squared = SSB/SST for practical importance.",
        ],
      },
    },
    {
      id: 'm3-qc-10',
      questionNumber: 10,
      part: 'C',
      marks: 14,
      question: "Discuss estimation with CIs vs testing with p-values: construction for means and proportions, interpretation traps, sample-size planning for a target margin, and bootstrap CIs. Illustrate with a survey example.",
      topicTag: "3.10 Confidence Intervals & P-values",
      modelAnswer: {
        keyPoints: [
          "Mean CI: xbar +/- t*sd/sqrt(n); proportion: phat +/- z*sqrt(phat(1-phat)/n).",
          "Traps: '95% chance parameter inside', overlapping-CI eyeballing, ignoring bias/nonresponse.",
          "Planning: n = (z*sd/margin)^2 - halving margin needs 4x sample.",
          "Bootstrap: resample with replacement, percentile interval; no normality assumption.",
          "Report estimate + CI + n, not p alone.",
        ],
      },
    },
    {
      id: 'm3-qc-11',
      questionNumber: 11,
      part: 'C',
      marks: 14,
      question: "Explain the statistical modelling workflow from question to validated model: descriptive vs predictive vs inferential goals, assumptions, estimation (least squares/MLE intuition), validation, model selection (AIC/BIC/CV) and communication. Bridge to linear regression (Module 5).",
      topicTag: "3.11 Statistical Modelling",
      modelAnswer: {
        keyPoints: [
          "Goal decides method: describe, predict, or infer effects with uncertainty.",
          "Specify form + assumptions; estimate parameters (OLS minimises squared residuals; MLE maximises likelihood).",
          "Validate: held-out/CV error, residual diagnostics, calibration.",
          "Select: CV error for prediction; AIC/BIC penalise complexity for parsimony.",
          "Communicate assumptions, uncertainty (CIs), limits; regression is the first full example.",
        ],
      },
    },
  ],
};
