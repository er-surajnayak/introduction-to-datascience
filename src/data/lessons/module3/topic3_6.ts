import { LessonContent } from '@/types/lesson';

export const topic3_6: LessonContent = {
  id: 'm3-t6',
  topicNumber: '3.6',
  slug: 'feature-analysis',
  moduleId: 'module-3',
  title: 'Feature Analysis',
  subtitle: 'Interrogating every column: three passes, cardinality, missingness, redundancy, and target leakage',
  estimatedMinutes: 40,
  difficulty: 'Intermediate',
  tags: [
    'Feature Analysis',
    'Exploratory Data Analysis',
    'Univariate Analysis',
    'Bivariate Analysis',
    'Multivariate Analysis',
    'Cardinality',
    'Near-Constant Features',
    'Missingness as Signal',
    'Target Leakage',
    'Multicollinearity',
    'Variance Inflation Factor',
    'Chi-Square Test',
    'ANOVA',
    'Feature Importance vs Causality',
    'Data Leakage',
  ],
  objectives: [
    'Analyse in three passes: univariate, bivariate (vs target), multivariate (vs each other).',
    'Classify columns by type; explain why identifiers are not features.',
    'Pick plots and tests from the type matrix: correlation, ANOVA, chi-square.',
    'Detect constant, near-constant, and high-cardinality columns via variance and unique ratio.',
    'Treat missingness as possible signal; diagnose redundancy with correlation and VIF.',
    'Recognise target leakage; separate importance from causality; write a feature audit.',
  ],
  hook: {
    title: 'The Placement Predictor That Was 100% Accurate and Completely Useless',
    story: 'An Indore college team predicted placement with 100% accuracy. Their mentor asked for the features: alongside CGPA and attendance sat offer_letter_received, filled in after offers were made — the model read the answer sheet. student_id was unique per row (memorisation); country said \'India\' for all 400 (no separation). Feature analysis catches all three before modelling.',
    analogy: 'Features are witnesses. Univariate: does each vary, or repeat one word? Bivariate: does testimony track the verdict? Multivariate: five witnesses, or one copied five times? Leakage: the witness who read judgement first, accurate but inadmissible.',
    realWorldImpact: 'Leakage, identifiers, and redundancy make models dazzle in notebooks and fail in production: discharge codes predicting readmission, cancellation-survey churn fields, post-transaction fraud flags. Audit first.',
  },
  coreConcept: {
    headline: 'Analyse Features in Three Passes, and Always Ask Whether the Information Would Exist at Prediction Time',
    explanation: 'Univariate: each feature alone: type, distribution, variance, cardinality, missingness. Bivariate: feature vs target via type matrix (scatter + correlation; box/violin + group means + ANOVA; contingency + chi-square). Multivariate: features vs each other; correlation matrix and VIF expose redundancy. Throughout ask: would this value exist at prediction time? Predictive is not permitted; important is not causal.',
    keyPillars: [
      {
        title: '1. Type Decides the Tool',
        description: 'Numeric, categorical, ordinal, datetime, identifier: each needs different summaries. Correlation on PIN codes is nonsense; the type matrix decides legitimate plots and tests.',
      },
      {
        title: '2. No Variation, No Information',
        description: 'Constant (country = India) cannot separate outcomes; near-constant (99% one value) barely can. Near-unique IDs invite memorisation instead.',
      },
      {
        title: '3. Redundancy Inflates and Destabilises',
        description: 'Strongly inter-predicting features split credit arbitrarily; coefficients swing. VIF = 1/(1 - R^2); above roughly 5-10, act.',
      },
      {
        title: '4. Leakage Beats Every Metric, Dishonestly',
        description: 'Leaked features give perfect scores that evaporate in production. Importance is not causality; availability at prediction time decides permission.',
      },
    ],
  },
  interactiveType: 'feature-analysis-lab',
  technicalExplanation: {
    title: 'The Three Passes and the Type Matrix: Plots, Tests, Cardinality, VIF, and Leakage',
    deepDive: '1. Pass 1 univariate: each column alone, before the target.\n• Numeric: mean, median, sd, variance, range, skew; histogram or box plot\n• Categorical: value counts, most-common share, cardinality, unique ratio = distinct/rows\n• Unique ratio near 1: identifier. Most-common share above ~0.95-0.99: near-constant\n• Missing % per column; test is_missing vs target (blank scholarship_amt may mean never applied)\n\n2. Pass 2 bivariate: the type matrix picks the tool.\n• Numeric vs numeric: scatter plot + Pearson/Spearman correlation\n• Categorical vs numeric: box/violin per category, group means + counts, ANOVA F\n• Numeric vs categorical target: feature box/violin split by class, class-wise means\n• Categorical vs categorical: contingency table, row percentages, chi-square\n\n3. Chi-square and ANOVA intuition: observed vs expected.\n• Expected under independence: E = row total x column total / grand total\n• Hostel vs pass [[30, 10], [10, 30]]: every E = 20; chi-square = 4 x (10^2/20) = 20, df 1\n• ANOVA F = between-group mean variance / within-group variance; F near 1 = noise-level gaps\n• Tiny groups (Delhi n = 2, mean 84.0 vs Pune 62.4, p = 0.243) make means and F unreliable\n\n4. Pass 3 multivariate: redundancy and VIF.\n• Inspect the feature-feature correlation matrix (Topics 3.4-3.5)\n• VIF_j = 1/(1 - R_j^2), regressing feature j on all other features\n• R^2 = 0.8 gives VIF 5; 0.9 gives 10; 0.95 gives 20\n• Example VIFs: study_hours 191.86, attendance 102.47, screen_time 36.47 — severe redundancy\n\n5. Leakage, causality, audit: strength is not permission.\n• Leakage forms: target copy, post-outcome field, future information\n• Ask when each value becomes known relative to the prediction moment\n• Importance = usefulness inside this dataset, not intervention effect\n• Audit each feature: type, cardinality, missingness, target link, redundancy, leakage risk, keep/drop\n\nClassify type → univariate audit → bivariate vs target → multivariate redundancy → leakage check → keep/drop audit',
    bulletPoints: [
      'Univariate: type, distribution, variance, cardinality, unique ratio, most-common share, missing % — before viewing target.',
      'Type matrix: numeric-numeric scatter + correlation; categorical-numeric box/violin + ANOVA; numeric-categorical class-split plots; categorical-categorical contingency + chi-square.',
      'Chi-square: sum (O-E)^2/E, E = row x column/grand total. ANOVA F: between/within variance. Report group sizes.',
      'Extremes fail: near-constant cannot separate; near-unique memorises. Missingness may signal: test is_missing before imputing/dropping.',
      'VIF = 1/(1 - R^2), feature regressed on others; above 5 warns (R^2 = 0.8), above 10 act (R^2 = 0.9).',
      'Leakage (copy, consequence, future information) must go, however predictive. Importance never proves causality.',
    ],
    equations: [
      '\\text{unique ratio} = \\frac{\\text{number of distinct values}}{\\text{number of rows}}, \\qquad \\text{missing \\%} = \\frac{\\text{missing count}}{\\text{number of rows}} \\times 100',
      'E_{ij} = \\frac{(\\text{row total}_i)(\\text{column total}_j)}{\\text{grand total}}, \\qquad \\chi^2 = \\sum_{i,j} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}',
      'F = \\frac{\\text{between-group variance of means}}{\\text{within-group variance}} \\quad \\text{(ANOVA: categorical feature, numeric target)}',
      '\\text{VIF}_j = \\frac{1}{1 - R_j^2}, \\qquad R_j^2 = \\text{variance of feature } j \\text{ explained by the other features}',
      'r_{\\text{leak}} \\approx \\pm 1 \\;\\text{or accuracy} \\approx 100\\% \\;\\Longrightarrow\\; \\text{suspect target leakage before celebrating}',
    ],
  },
  codeExamples: [
    {
      title: 'Pass 1 (Univariate): Type, Cardinality, Missingness, and Variance Audit',
      description: 'Univariate audit: dtype, cardinality, missing %, variances, most-common share.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "study_hours": [2, 3, 4, 5, 6, 3, 7, 8, 4, 6],
    "attendance_pct": [65, 70, 75, 80, 85, 72, 90, 95, 76, 88],
    "city": ["Pune", "Pune", "Mumbai", "Pune", "Delhi",
             "Mumbai", "Pune", "Delhi", "Pune", "Mumbai"],
    "country": ["India"] * 10,
    "scholarship_amt": [0, 0, 5000, np.nan, 10000, 0, np.nan, 15000, 0, 5000],
    "marks": [45, 52, 60, 68, 76, 55, 85, 92, 62, 79],
})

summary = pd.DataFrame({
    "dtype": df.dtypes.astype(str),
    "nunique": df.nunique(),
    "missing_pct": (df.isna().mean() * 100).round(1),
})
print(summary)

print("Numeric variances:")
print(df.select_dtypes(include="number").var().round(2))

print("Most common city share:", df["city"].value_counts(normalize=True).iloc[0])`,
      lineExplanations: [
        { line: 4, text: 'Builds the audit dataset: numeric, categorical, constant, and partly-missing columns plus the target marks.' },
        { line: 9, text: 'country is constant (India for all 10 students): cardinality 1, zero information for separating outcomes.' },
        { line: 10, text: 'scholarship_amt has 2 missing values out of 10; whether missing means "not applied" is a question to investigate, not just impute away.' },
        { line: 14, text: 'Assembles the univariate audit table: dtype, distinct count (cardinality), and missing percentage per column.' },
        { line: 21, text: 'Numeric variances expose scale differences; scholarship variance is huge only because rupees are large-numbered units.' },
        { line: 23, text: 'Most-common share for city is 0.5 (5 of 10 from Pune), far from near-constant territory near 0.95+.' },
      ],
      output: `                   dtype  nunique  missing_pct
study_hours        int64        7          0.0
attendance_pct     int64       10          0.0
city              object        3          0.0
country           object        1          0.0
scholarship_amt    float64        4          20.0
marks              int64       10          0.0
Numeric variances:
study_hours               3.73
attendance_pct           93.60
scholarship_amt    31696428.57
marks                   233.38
dtype: float64
Most common city share: 0.5`,
    },
    {
      title: 'Pass 2 (Bivariate): The Type Matrix in Code — Correlation, Group Means + ANOVA, Chi-Square',
      description: 'Type matrix in code: correlation, group means + ANOVA F, chi-square contingency.',
      language: 'python',
      code: `import pandas as pd
from scipy.stats import chi2_contingency, f_oneway

df = pd.DataFrame({
    "study_hours": [2, 3, 4, 5, 6, 3, 7, 8, 4, 6],
    "attendance_pct": [65, 70, 75, 80, 85, 72, 90, 95, 76, 88],
    "city": ["Pune", "Pune", "Mumbai", "Pune", "Delhi",
             "Mumbai", "Pune", "Delhi", "Pune", "Mumbai"],
    "marks": [45, 52, 60, 68, 76, 55, 85, 92, 62, 79],
})

# Numeric feature vs numeric target: correlation (scatter plot in practice)
print(df[["study_hours", "attendance_pct", "marks"]].corr().round(3))

# Categorical feature vs numeric target: group means + ANOVA preview
print(df.groupby("city")["marks"].agg(["count", "mean", "std"]).round(2))
groups = [g["marks"].to_numpy() for _, g in df.groupby("city")]
f_stat, p_value = f_oneway(*groups)
print(f"ANOVA F={f_stat:.3f}, p={p_value:.3f}")

# Categorical feature vs categorical target: contingency table + chi-square
obs = pd.DataFrame({"pass": [30, 10], "fail": [10, 30]},
                   index=["hostel", "day_scholar"])
chi2, p_chi, dof, expected = chi2_contingency(obs, correction=False)
print(obs)
print(f"Chi-square={chi2:.1f}, dof={dof}, p={p_chi:.2e}")
print("Expected under independence:")
print(expected)`,
      lineExplanations: [
        { line: 12, text: 'Numeric-numeric pairing: Pearson correlation matrix; in real EDA you would pair this with scatter plots.' },
        { line: 15, text: 'Categorical-numeric pairing: per-city count, mean, and std of marks; note Delhi has only 2 students, so its mean is fragile.' },
        { line: 16, text: 'Collects the marks array for each city group, as ANOVA expects one array per group.' },
        { line: 17, text: 'f_oneway computes the ANOVA F statistic comparing between-group and within-group variance.' },
        { line: 21, text: 'Categorical-categorical pairing: observed hostel/day-scholar by pass/fail counts.' },
        { line: 23, text: 'chi2_contingency returns the chi-square statistic, p-value, degrees of freedom, and expected counts under independence.' },
      ],
      output: `            study_hours  attendance_pct  marks
study_hours           1.000           0.994  0.997
attendance_pct     0.994           1.000  0.999
marks                 0.997           0.999  1.000
        count   mean   std
city
Delhi       2  84.00  11.31
Mumbai      3  64.67  12.66
Pune        5  62.40  15.44
ANOVA F=1.744, p=0.243
                pass  fail
hostel         30    10
day_scholar     10    30
Chi-square=20.0, dof=1, p=7.74e-06
Expected under independence:
[[20. 20.]
 [20. 20.]]`,
    },
    {
      title: 'Pass 3 (Multivariate): VIF for Redundancy and the Leakage Smell Test',
      description: 'VIF via regressing each feature on others; leaked total_marks shows r = 1.000.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "study_hours": [2, 3, 4, 5, 6, 3, 7, 8, 4, 6],
    "attendance": [65, 70, 75, 80, 85, 72, 90, 95, 76, 88],
    "screen_time": [8, 7, 6, 5, 4, 8, 3, 2, 7, 4],
    "total_marks": [45, 52, 60, 68, 76, 55, 85, 92, 62, 79],  # leaked copy
    "marks": [45, 52, 60, 68, 76, 55, 85, 92, 62, 79],        # target
})

def vif_table(frame):
    rows = {}
    for col in frame.columns:
        y = frame[col].to_numpy(dtype=float)
        others = frame.drop(columns=[col]).to_numpy(dtype=float)
        X = np.column_stack([np.ones(len(y)), others])  # intercept + others
        beta, *_ = np.linalg.lstsq(X, y, rcond=None)
        r2 = 1 - ((y - X @ beta) ** 2).sum() / ((y - y.mean()) ** 2).sum()
        rows[col] = {"R2_on_others": round(r2, 4), "VIF": round(1 / (1 - r2), 2)}
    return pd.DataFrame(rows).T

print(vif_table(df[["study_hours", "attendance", "screen_time"]]))

print(df.corr(numeric_only=True)["marks"].round(3))`,
      lineExplanations: [
        { line: 8, text: 'total_marks is an exact copy of the target marks: the textbook form of target leakage.' },
        { line: 12, text: 'Defines a small VIF calculator so the mechanics stay visible instead of hiding inside a library call.' },
        { line: 17, text: 'Builds the design matrix with an intercept column plus all other features.' },
        { line: 18, text: 'Least-squares fit of this feature on the others; beta holds the regression coefficients.' },
        { line: 19, text: 'R^2 is the share of this feature\'s variance explained by the other features.' },
        { line: 20, text: 'VIF = 1 / (1 - R^2); study_hours reaches 191.86 because the other features almost perfectly predict it.' },
        { line: 25, text: 'Correlation of every numeric column with the target; total_marks at exactly 1.000 is the leakage alarm bell.' },
      ],
      output: `             R2_on_others     VIF
study_hours        0.9948  191.86
attendance       0.9902  102.47
screen_time       0.9726   36.47
study_hours    0.997
attendance     0.999
screen_time   -0.970
total_marks    1.000
marks          1.000
Name: marks, dtype: float64`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Celebrating near-100% validation accuracy without inspecting which feature produced it.',
      why: 'Leakage looks perfect in validation, then vanishes at prediction time.',
      correction: 'Perfect score = leakage alarm: check importances, ask when the dominant column becomes known.',
    },
    {
      mistake: 'Keeping student_id (or roll number, phone number, PIN code) as a numeric feature because the dtype is int.',
      why: 'Unique ratio near 1: memorisation, plus fake ordering (PIN 411001 vs 110001).',
      correction: 'Classify by meaning, not dtype: drop identifiers; codes categorical only if categories repeat.',
      wrongCode: 'features = df.drop(columns=["marks"])  # student_id slips in as a feature',
      correctCode: 'features = df.drop(columns=["marks", "student_id", "country"])',
    },
    {
      mistake: 'Dropping every row or column with missing values before checking whether missingness itself predicts the target.',
      why: 'Missingness often comes from real processes correlating with the outcome.',
      correction: 'Report missing %; compare target rates missing vs present; test an is_missing indicator.',
    },
    {
      mistake: 'Computing Pearson correlation between a categorical feature encoded as 0/1/2 city codes and marks, then ranking cities by it.',
      why: 'Integer city codes impose fake ordering and spacing; renumbering changes correlation.',
      correction: 'Categorical vs numeric: group means, box/violin, ANOVA. Categorical vs categorical: contingency, chi-square.',
    },
    {
      mistake: 'Keeping study_hours, attendance, and screen_time together in a linear model and interpreting each coefficient separately, despite VIFs of 192, 102, and 36.',
      why: 'Near-perfect inter-prediction makes credit attribution impossible; coefficients flip sign easily.',
      correction: 'Drop or combine redundant features, or regularise; never interpret coefficients under severe multicollinearity.',
    },
    {
      mistake: 'Concluding "city causes higher marks" because Delhi\'s group mean (84.0) exceeds Pune\'s (62.4).',
      why: 'Delhi n = 2, ANOVA p = 0.243, confounders uncontrolled; gaps are not causality.',
      correction: 'Report group sizes and uncertainty; associations only — causal language needs a supporting design.',
    },
    {
      mistake: 'One-hot encoding a high-cardinality column with 900 distinct values in 1000 rows, creating 900 sparse dummy columns.',
      why: 'Near-unique categories cannot generalise; feature space explodes and rows get memorised.',
      correction: 'Check cardinality first: group rare categories, encode carefully, or drop identifier-like columns.',
    },
    {
      mistake: 'Analysing features only against the target (bivariate) and never against each other (multivariate).',
      why: 'Near-duplicate features each look great vs target; only feature-feature checks reveal it.',
      correction: 'Always three passes: univariate audit, bivariate type matrix, multivariate correlation + VIF.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'For any column, what three questions should you ask before letting it near a model?',
      context: 'New dataset: 60 columns from the college ERP export.',
      reasoning: 'Type decides legitimate analysis; variation/cardinality decides separability; timing decides leakage.',
      ruleOfThumb: 'What type really? How much variation/repetition? Exists at prediction time? Fail one: drop or fix.',
    },
    {
      question: 'A feature has correlation 0.999 with the target. Excitement or suspicion?',
      context: 'attendance r = 0.999 with marks (n = 10); total_marks r = 1.000 exactly.',
      reasoning: 'Real behavioural features are noisy; exact 1.000 means leaked target or formula-generated data.',
      ruleOfThumb: 'Closer to perfect, harder audit of provenance and timing; exact copies always removed.',
    },
    {
      question: 'How do you choose the bivariate tool without memorising a table?',
      context: 'New feature-target pair; choose a plot and a statistic.',
      reasoning: 'Count numeric variables: two means scatter + correlation; one, split by category; zero, count combinations.',
      ruleOfThumb: 'Numeric-numeric: scatter + r. Mixed: group summaries + ANOVA. Categorical-categorical: contingency + chi-square.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Which pairing correctly matches a bivariate analysis to its feature and target types?',
      options: [
        'Chi-square for study_hours (numeric) vs. marks (numeric).',
        'Scatter plot and Pearson correlation for study_hours (numeric) vs. marks (numeric).',
        'Group means for study_hours (numeric) vs. marks (numeric) with no grouping variable.',
        'Contingency table for attendance_pct (numeric) vs. marks (numeric).',
      ],
      correctIndex: 1,
      explanation: 'Numeric-numeric: scatter + correlation. Chi-square/contingency are categorical-categorical; group means need a grouping variable.',
    },
    {
      id: 'q2',
      question: 'A column country equals "India" for all 400 students. What is the correct feature-analysis verdict?',
      options: [
        'Keep it; constant features stabilise models.',
        'One-hot encode it into 400 columns.',
        'Drop it: cardinality 1 and zero variance mean it cannot separate any outcomes.',
        'Convert it to 1 for India and keep it as a numeric feature.',
      ],
      correctIndex: 2,
      explanation: 'Constant: variance 0, same value every row, zero information about target differences. Drop it.',
    },
    {
      id: 'q3',
      question: 'student_id has 398 distinct values in 400 rows. What is its unique ratio, and what does it suggest?',
      options: [
        '0.995; it is identifier-like and invites memorisation rather than learning.',
        '0.005; it is near-constant.',
        '1.99; it is a strong numeric feature.',
        '398; it should be one-hot encoded.',
      ],
      correctIndex: 0,
      explanation: 'Unique ratio = 398/400 = 0.995: an identifier, not a learnable pattern. Exclude from features.',
    },
    {
      id: 'q4',
      question: 'For the hostel vs. pass table [[30, 10], [10, 30]], every expected count under independence is 20. What is the chi-square statistic?',
      options: [
        '0',
        '5',
        '10',
        '20',
      ],
      correctIndex: 3,
      explanation: 'Each cell contributes (30-20)^2/20 = 5; chi-square = 4 x 5 = 20, df 1, against independence.',
    },
    {
      id: 'q5',
      question: 'ANOVA is the preview test for which pairing, and what does its F statistic compare?',
      options: [
        'Numeric feature vs. numeric target; F compares two correlations.',
        'Categorical feature vs. numeric target; F compares between-group variance of means with within-group variance.',
        'Categorical vs. categorical; F compares observed and expected counts.',
        'Any pairing; F compares the feature mean with the target mean.',
      ],
      correctIndex: 1,
      explanation: 'ANOVA: categorical feature, numeric target; F = between-group mean variance / within-group variance.',
    },
    {
      id: 'q6',
      question: 'Regressing attendance on the other features gives R^2 = 0.90. What is its VIF, and how should you react?',
      options: [
        'VIF = 0.10; no concern.',
        'VIF = 1.11; no concern.',
        'VIF = 10; serious redundancy, consider dropping, combining, or regularising.',
        'VIF = 90; the feature must be the target.',
      ],
      correctIndex: 2,
      explanation: 'VIF = 1/(1 - 0.90) = 10: severe multicollinearity; drop, combine, or regularise.',
    },
    {
      id: 'q7',
      question: 'Which column is target leakage for a model predicting exam marks before the exam?',
      options: [
        'study_hours logged during the semester.',
        'attendance_pct up to the week before the exam.',
        'total_marks copied from the result sheet after the exam.',
        'city of the student\'s hometown.',
      ],
      correctIndex: 2,
      explanation: 'total_marks is the target itself, known only after the exam. The others exist at prediction time.',
    },
    {
      id: 'q8',
      question: 'scholarship_amt is missing for 20% of students, and those students have noticeably lower marks on average. What is the best interpretation?',
      options: [
        'Missing values must always be deleted before analysis.',
        'Missingness itself may be a signal (e.g. never applied for a scholarship), so an is_missing indicator is worth testing.',
        'The column is leaked and must be dropped.',
        'Missing values should be replaced with the maximum scholarship.',
      ],
      correctIndex: 1,
      explanation: 'Missingness correlating with the target carries process information; keep an is_missing indicator, investigate before imputing.',
    },
    {
      id: 'q9',
      question: 'A feature ranks first in model importance. What can you legitimately conclude?',
      options: [
        'Changing this feature will change the outcome.',
        'The feature is useful for prediction within this dataset and model; causality is a separate question.',
        'The feature must be leaked.',
        'All other features can be dropped.',
      ],
      correctIndex: 1,
      explanation: 'Importance = predictive usefulness (correlation, confounding, proxy all possible). Causality needs design or assumptions.',
    },
    {
      id: 'q10',
      question: 'Delhi students average 84.0 marks (n = 2) vs. Pune 62.4 (n = 5), with ANOVA p = 0.243. What is the sound conclusion?',
      options: [
        'Delhi causes higher marks; recruit only from Delhi.',
        'The mean gap is large but based on tiny groups and is not statistically convincing; report it as a fragile association, not a finding.',
        'ANOVA proves city has exactly zero effect.',
        'Pune students should be given 21.6 extra marks for fairness.',
      ],
      correctIndex: 1,
      explanation: 'n = 2 mean is unstable and p = 0.243 fits noise. Report group sizes and uncertainty.',
    },
  ],
  summary: {
    takeaways: [
      'Three passes: univariate alone, bivariate vs target, multivariate vs each other.',
      'Classify by real type, not dtype; identifiers and constants are not features.',
      'Type matrix: scatter + correlation; box/violin + ANOVA; contingency + chi-square.',
      'Chi-square: observed vs independence-expected. ANOVA F: between/within variance. Report group sizes.',
      'Near-constant cannot separate outcomes; near-unique high-cardinality invites memorisation.',
      'Missingness can signal: measure %, test is_missing, then impute or drop.',
      'VIF = 1/(1 - R^2): above roughly 5 warn, above 10 act.',
      'Remove leakage however predictive it looks; importance never proves causality.',
    ],
    nextUpText:
      '3.7 Probability Distributions — Features are random variables in disguise. Next you will meet the named distributions (normal, binomial, Poisson, and friends) that describe how values spread, so statements like "unusually high" gain a precise probabilistic meaning.',
  },
  prevTopic: {
    slug: 'covariance-matrices',
    title: '3.5 Covariance Matrices',
  },
  nextTopic: {
    slug: 'probability-distributions',
    title: '3.7 Probability Distributions',
  },
};
