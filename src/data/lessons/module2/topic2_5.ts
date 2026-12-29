import { LessonContent } from '@/types/lesson';

export const topic2_5: LessonContent = {
  id: 'm2-t5',
  topicNumber: '2.5',
  slug: 'outliers-detection-and-treatment',
  moduleId: 'module-2',
  title: 'Outliers Detection & Treatment',
  subtitle: 'Diagnosing Anomalous Observations: Five-Number Summary, IQR Rule, Z-Scores, Univariate vs Multivariate, and Contextual Treatment (Keep, Correct, Remove, Cap, Transform)',
  estimatedMinutes: 35,
  difficulty: 'Intermediate',
  tags: [
    'Outliers',
    'Data Cleaning',
    'Five-Number Summary',
    'Quartiles',
    'IQR (Interquartile Range)',
    '1.5 × IQR Rule',
    'Z-Score',
    'Box Plots',
    'Mean vs Median',
    'Winsorization / Capping',
    'Multivariate Outliers',
    'Contextual Treatment',
  ],
  objectives: [
    'Define outliers as investigation signals, not automatic errors; know six origins.',
    'Compute the five-number summary and IQR = Q3 − Q1 (middle-50% spread).',
    'Flag with Tukey fences Q1 − 1.5·IQR and Q3 + 1.5·IQR via quantile().',
    'Compute z = (x − μ)/σ; explain masking and IQR\'s robustness advantage.',
    'Separate univariate vs multivariate outliers; let context decide error vs signal.',
    'Apply keep / correct / remove / cap / transform, then validate the result.',
  ],
  hook: {
    title: 'The Exam Score of 3: Terrible Mistake or Tragic Reality?',
    story:
      'Auditing 1,000 engineering students\' marks, almost everyone sits between 72 and 81 — then two values jump out: 95 and 3. A script that deletes anything unusual wipes both students. But 95 may be a programming prodigy who aced the paper, and 3 a student who had an asthma attack ten minutes in. An outlier is a signal to investigate, not an instruction to delete.',
    analogy:
      'An outlier is a smoke detector blaring. Burnt toast means noise; an electrical-room fire means that extreme reading is the most valuable data point in the building. Deleting outliers unexamined is pulling out the detector\'s batteries to sleep while it burns.',
    realWorldImpact:
      'A ₹4,50,000 jewellery purchase at 3 AM in Dubai, among ₹250 coffees, is the fraud alert banks pay billions to catch — while NASA once discarded real ozone-hole data as "impossible errors".',
  },
  coreConcept: {
    headline: 'The Outlier Lifecycle: Detect, Measure, Investigate, Treat & Validate',
    explanation:
      'Outliers are not mathematical pests to be erased. They are empirical observations that reside far from the central tendency of the data. Professional data scientists diagnose whether an anomaly is a genuine real-world extreme, a measurement artifact, or a catastrophic data-entry mistake before choosing an evidence-based treatment.',
    keyPillars: [
      {
        title: '1. Spot & Measure (IQR & Z-Score)',
        description:
          'Use the Five-Number Summary, Box Plot visual fences (Q1 - 1.5×IQR, Q3 + 1.5×IQR), and standardized Z-scores to mathematically flag potential anomalies.',
      },
      {
        title: '2. Investigate Context & Mechanisms',
        description:
          'Audit the data source, units of measurement, physical constraints, and correlated variables to determine if the observation is a valid extreme or a corrupted error.',
      },
      {
        title: '3. Strategic Decision Framework',
        description:
          'Choose between Keeping (rare real events), Correcting (clerical fixes), Removing (provably invalid population entries), Capping/Winsorizing (extreme tails), or Transforming (log scale).',
      },
      {
        title: '4. Post-Treatment Epistemic Audit',
        description:
          'Always re-verify summary statistics, distribution shapes, sample size loss, and downstream machine learning model sensitivity after applying outlier treatments.',
      },
    ],
  },
  interactiveType: 'outlier-lab',
  technicalExplanation: {
    title: 'The Theory, Detection, and Strategic Treatment of Outliers in Data Science',
    deepDive:
      '1. What an outlier is — and is not.\n• An observation abnormally far from the rest; not automatically an error\n• Origins: natural extremes (Olympians), typos (1500 for 15.00), sensor failure (-999°C), unit mismatches (lb vs kg), mixed populations (B2B + B2C), fraud\n• They distort mean, variance, regression and chart scales — investigate first\n\n2. Five-number summary.\n• Minimum, Q1 (25th percentile), median (50th), Q3 (75th), maximum\n• Read them off box plots; histograms and scatter plots show shape and isolation visually\n\n3. IQR and Tukey fences.\n• IQR = Q3 − Q1: spread of the middle 50%, immune to single extremes\n• Lower fence = Q1 − 1.5×IQR; upper fence = Q3 + 1.5×IQR\n• Outside a fence = potential outlier flagged for review — never proof of error\n• Worked check (Example 1): Q1 = 14, Q3 = 16, IQR = 2, fences 11 and 19 → 95 and 2 flagged\n\n4. Z-scores, and their weakness.\n• z = (x − μ)/σ: standard deviations from the mean; |z| > 2 mildly unusual (~5% under normality), |z| > 3 potential outlier (~0.27%)\n• Masking: μ and σ are dragged by extremes, hiding other outliers; median/IQR resist to a 50% breakdown point\n\n5. Univariate vs multivariate.\n• Univariate: extreme on one variable (salary ₹10 crore)\n• Multivariate: normal alone, impossible together (age 19 with 25 years of experience)\n• Context is decisive: same value, error in one dataset, breakthrough in another\n\n6. Five treatments, chosen after investigation.\n• Keep: verified real extremes (fraud, whales, rare weather)\n• Correct: verified typos (1500 cm → 150 cm). Remove: proven defects or out-of-population rows only\n• Cap/Winsorize: clip to percentile bounds (99th) — keeps the row, limits leverage. Transform: np.log1p(x) compresses right tails\n\n7. Validate afterwards.\n• Sample size, variance shift, min/max plausibility, and whether real signals survived\n\nRaw data → visual inspection → five-number summary → IQR / z-score flags → investigate (error vs signal) → treat → validate',
    bulletPoints: [
      'An outlier is an observation far from the central tendency—it is NOT automatically an error.',
      'Origins of outliers: natural variation, human typos, sensor dropouts, unit mismatches, multi-population mixtures, and fraud/malice.',
      'The Five-Number Summary (Min, Q1, Median, Q3, Max) provides a robust description of spread independent of extreme values.',
      'Interquartile Range: IQR = Q3 - Q1 represents the spread of the middle 50% of sorted observations.',
      'Tukey Fences: Lower Fence = Q1 - 1.5×IQR, Upper Fence = Q3 + 1.5×IQR flag potential outliers for human review.',
      'Z-Scores (z = (x - μ) / σ) measure standard deviation distance from the mean, but suffer from masking in skewed datasets.',
      'The mean is sensitive to extreme values; the median is resistant and robust up to a 50% breakdown point.',
      'Univariate outliers are extreme in one dimension; Multivariate outliers are impossible combinations across multiple features.',
      'The 5 Treatment Strategies: Keep (valid extremes), Correct (verified typos), Remove (defective records), Cap/Winsorize (clip extreme tails), and Transform (log scale).',
      'Always validate record counts, variance shifts, and model sensitivity after outlier remediation.',
    ],
    equations: [
      'IQR = Q_3 - Q_1',
      '\\text{Lower Fence} = Q_1 - 1.5 \\times \\text{IQR}',
      '\\text{Upper Fence} = Q_3 + 1.5 \\times \\text{IQR}',
      'z = \\frac{x - \\mu}{\\sigma}',
      'y = \\ln(1 + x)',
    ],
  },
  codeExamples: [
    {
      title: '1. Programmatic IQR Outlier Detection with Pandas',
      description: 'Calculate Q1, Q3, IQR, and filter potential outliers using boolean indexing.',
      language: 'python',
      code: `import pandas as pd
import numpy as np

# Sample dataset: Daily retail store sales in thousands (₹)
sales_data = pd.Series([12, 14, 15, 14, 16, 15, 13, 17, 14, 15, 16, 95, 2])

# Step 1: Calculate First (Q1) and Third (Q3) Quartiles
Q1 = sales_data.quantile(0.25)
Q3 = sales_data.quantile(0.75)

# Step 2: Compute Interquartile Range (IQR)
IQR = Q3 - Q1

# Step 3: Compute Tukey's Inner Fences
lower_fence = Q1 - 1.5 * IQR
upper_fence = Q3 + 1.5 * IQR

print(f"Five-Number Quartiles: Q1 = {Q1}, Q3 = {Q3}, IQR = {IQR}")
print(f"Outlier Fences: Lower = {lower_fence:.2f}, Upper = {upper_fence:.2f}")

# Step 4: Flag and extract potential outliers
outliers = sales_data[(sales_data < lower_fence) | (sales_data > upper_fence)]
print(f"\\nIdentified Potential Outliers:\\n{outliers}")`,
      lineExplanations: [
        { line: 8, text: 'quantile(0.25) calculates the 25th percentile (Q1) of the sorted values.' },
        { line: 9, text: 'quantile(0.75) calculates the 75th percentile (Q3) of the sorted values.' },
        { line: 12, text: 'IQR is the difference between Q3 and Q1, representing the middle 50% spread.' },
        { line: 15, text: 'Lower fence = Q1 - 1.5 * IQR. Values below this threshold are flagged.' },
        { line: 16, text: 'Upper fence = Q3 + 1.5 * IQR. Values above this threshold are flagged.' },
        { line: 22, text: 'Boolean OR (|) filters all records falling outside either boundary fence.' },
      ],
      output: `Five-Number Quartiles: Q1 = 14.0, Q3 = 16.0, IQR = 2.0
Outlier Fences: Lower = 11.00, Upper = 19.00

Identified Potential Outliers:
11    95
12     2
dtype: int64`,
    },
    {
      title: '2. Z-Score Outlier Detection Using SciPy & Pandas',
      description: 'Compute standardized Z-scores to identify observations beyond 3 standard deviations.',
      language: 'python',
      code: `import pandas as pd
import numpy as np
from scipy import stats

# Exam marks for a class of students
df = pd.DataFrame({
    "student_id": [101, 102, 103, 104, 105, 106, 107, 108],
    "marks": [72, 75, 78, 81, 79, 77, 74, 3]  # Notice 3 is severely low
})

# Step 1: Calculate Mean and Standard Deviation
mean_val = df["marks"].mean()
std_val = df["marks"].std()

# Step 2: Compute Z-Score for each observation: z = (x - mean) / std
df["z_score"] = (df["marks"] - mean_val) / std_val

# Step 3: Flag observations where absolute z-score > 2.0
df["is_outlier"] = df["z_score"].abs() > 2.0

print("--- Computed Z-Scores & Outlier Flags ---")
print(df[["student_id", "marks", "z_score", "is_outlier"]])`,
      lineExplanations: [
        { line: 12, text: 'Compute arithmetic mean (note: 3 drags the mean down from 76.5 to 67.3).' },
        { line: 13, text: 'Compute sample standard deviation (inflated heavily by the outlier).' },
        { line: 16, text: 'Calculate the standardized z-score measuring standard deviations from the mean.' },
        { line: 19, text: 'abs() > 2.0 checks both extreme upper and extreme lower tails.' },
      ],
      output: `--- Computed Z-Scores & Outlier Flags ---
   student_id  marks   z_score  is_outlier
0         101     72  0.176733       False
1         102     75  0.291370       False
2         103     78  0.406008       False
3         104     81  0.520646       False
4         105     79  0.444221       False
5         106     77  0.367795       False
6         107     74  0.253158       False
7         108      3 -2.459931        True`,
    },
    {
      title: '3. Outlier Treatment: Capping (Winsorization) & Log Transformation',
      description: 'Apply Winsorization with np.clip() and non-linear log transformation.',
      language: 'python',
      code: `import pandas as pd
import numpy as np

# Highly skewed customer transaction amounts (₹)
df = pd.DataFrame({
    "customer": ["A", "B", "C", "D", "E", "F", "G"],
    "amount": [450, 520, 480, 510, 600, 490, 85000]  # ₹85,000 is an extreme spike
})

# Treatment Strategy A: Winsorization (Capping at 5th and 95th Percentiles)
lower_pct = df["amount"].quantile(0.05)
upper_pct = df["amount"].quantile(0.95)

# np.clip replaces values < lower with lower, and values > upper with upper
df["amount_capped"] = df["amount"].clip(lower=lower_pct, upper=upper_pct)

# Treatment Strategy B: Log Transformation (Compresses exponential orders of magnitude)
df["amount_log"] = np.log1p(df["amount"])

print("--- Comparison of Original, Capped, and Log-Transformed Values ---")
print(df[["customer", "amount", "amount_capped", "amount_log"]].round(2))`,
      lineExplanations: [
        { line: 11, text: 'Calculate the 5th percentile lower boundary for clipping.' },
        { line: 12, text: 'Calculate the 95th percentile upper boundary for clipping.' },
        { line: 15, text: 'clip() replaces extreme tail values without deleting the records.' },
        { line: 18, text: 'np.log1p(x) computes log(1 + x), compressing ₹85,000 to 11.35.' },
      ],
      output: `--- Comparison of Original, Capped, and Log-Transformed Values ---
  customer  amount  amount_capped  amount_log
0        A     450            459        6.11
1        B     520            520        6.26
2        C     480            480        6.18
3        D     510            510        6.24
4        E     600            600        6.40
5        F     490            490        6.20
6        G   85000          59680       11.35`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Assuming every outlier is "bad data" and immediately deleting it with drop().',
      why: 'In cybersecurity, healthcare, astronomy, and finance, outliers represent fraud alerts, rare diseases, supernova events, and high-net-worth customers. Deleting them destroys the primary analytical objective.',
      correction: 'Investigate the data-generating mechanism first. Keep valid real-world events, and only delete records that are provably corrupt or outside the study population.',
      wrongCode: 'df_cleaned = df[df["income"] < 1000000] # Blindly deletes all high-income users',
      correctCode: '# Audit if user is verified high-net-worth or fraudulent\nif is_valid_population(record):\n    pass # Keep record or use robust model\nelse:\n    df = df.drop(index)',
    },
    {
      mistake: 'Believing the 1.5 × IQR rule is a universal, infallible mathematical proof of error.',
      why: 'Tukey’s 1.5 × IQR rule is a heuristic designed to flag potential candidates for human review. In skewed or non-normal distributions, standard bounds flag 1-5% of perfectly valid data points as outliers.',
      correction: 'Treat 1.5 × IQR as an exploratory filter to prioritize data inspection, never as an automated executioner.',
    },
    {
      mistake: 'Using Z-Scores to detect outliers on heavily skewed or multi-modal datasets.',
      why: 'The Z-score formula assumes the underlying distribution is roughly symmetric and bell-shaped. Furthermore, extreme outliers distort the mean (μ) and blow up standard deviation (σ), causing "masking".',
      correction: 'Use rank-based methods like IQR and percentiles for skewed distributions. Reserve Z-scores for approximately normal, standardized features.',
    },
    {
      mistake: 'Assuming the median is 100% immune to outliers in every conceivable circumstance.',
      why: 'While the median is vastly more robust than the mean, if you introduce multiple extreme values that cross the 50th percentile rank, the median will shift.',
      correction: 'Understand that median is robust up to a 50% breakdown point, but always inspect the full Five-Number Summary.',
    },
    {
      mistake: 'Thinking outliers can only exist as extraordinarily huge numbers.',
      why: 'Outliers can be extraordinarily small (e.g. a student score of 3, a temperature of -40°C, or a transaction of ₹0.001).',
      correction: 'Always check both the lower fence (Q1 - 1.5×IQR) and upper fence (Q3 + 1.5×IQR).',
    },
    {
      mistake: 'Believing that Capping / Winsorization discovers the "true" underlying value.',
      why: 'Capping simply replaces extreme numbers with threshold percentiles to stabilize linear regression weights. It modifies the dataset and creates artificial clusters at the fences.',
      correction: 'Document that capped records are modified approximations, not ground-truth measurements.',
    },
    {
      mistake: 'Ignoring multivariate outliers because individual column values look normal in isolation.',
      why: 'A patient with Height = 190 cm (normal) and Weight = 25 kg (normal for a child) is physically impossible in the same adult record.',
      correction: 'Cross-examine correlated features and multidimensional relationships before declaring data clean.',
    },
    {
      mistake: 'Applying outlier treatments without validating pre- and post-cleaning statistical distributions.',
      why: 'Removing rows can inadvertently discard 20% of your training sample or drastically distort category ratios.',
      correction: 'Always run df.shape, df.describe(), and plot distributions before and after treatment.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Is this unusual value a data-entry corruption or a legitimate extreme phenomenon?',
      context: 'You encounter a transaction of ₹5,00,000 in an ecommerce store where the average basket size is ₹600.',
      reasoning:
        'Check customer metadata: did a verified corporate enterprise buyer purchase 500 units in bulk for Diwali gifting? If yes, the value is 100% legitimate and represents a high-value B2B segment. If a guest user placed 20 orders in 3 seconds with stolen cards, it is fraud.',
      ruleOfThumb:
        'Never ask "Is this number big?" Ask "Could this number physically and legitimately occur in this domain?"',
    },
    {
      question: 'Should I use IQR or Z-Score to measure extremity?',
      context: 'You are preprocessing customer annual incomes, which are heavily right-skewed with a few billionaire outliers.',
      reasoning:
        'In right-skewed data, extreme billionaires inflate the mean and standard deviation, distorting Z-scores. IQR uses rank percentiles (Q1, Q3) which are unaffected by the magnitude of the billionaires.',
      ruleOfThumb:
        'Skewed or heavy-tailed distribution → Use IQR. Symmetric normal distribution → Z-score is acceptable.',
    },
    {
      question: 'When is Capping (Winsorization) superior to Row Deletion?',
      context: 'You have 5,000 patient records in a clinical study. 15 patients have unusually high blood pressure readings (210 mmHg) that would distort a linear regression model.',
      reasoning:
        'Deleting the 15 patients discards all their other medical biomarkers (cholesterol, age, genetic tests). Capping their blood pressure at the 99th percentile (e.g. 185 mmHg) preserves their records while preventing numerical explosion in gradient descent.',
      ruleOfThumb:
        'Valuable multi-feature record with extreme tail → Cap / Winsorize. Purely corrupted single measurement → Delete or correct.',
    },
    {
      question: 'How do I detect Multivariate Outliers that pass univariate checks?',
      context: 'A loan applicant dataset where Age = 20 (normal) and Years in Current Job = 15 (normal).',
      reasoning:
        'Individually, 20 is a valid age and 15 years in a job is valid. But 20 - 15 = 5 years old when starting the job. Cross-feature arithmetic rules catch multivariate impossibilities.',
      ruleOfThumb:
        'Formulate domain constraint rules: (Feature_A - Feature_B > Physical_Limit).',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Which of the following statements best describes an outlier in Data Science?',
      options: [
        'An outlier is always a coding bug or human typographical error that must be erased.',
        'An outlier is an observation that lies unusually far from other values in the dataset and warrants investigation.',
        'An outlier is any value that equals zero or is missing in a Pandas DataFrame.',
        'An outlier is the exact mathematical mean of the middle 50% of sorted numbers.',
      ],
      correctIndex: 1,
      explanation:
        'An outlier is an observation unusually distant from the central distribution. It can be a genuine extreme event, an error, or a vital signal; it is NOT automatically bad data.',
    },
    {
      id: 'q2',
      question: 'Given a sorted dataset with Q1 = 30 and Q3 = 70, what is the Interquartile Range (IQR)?',
      options: [
        'IQR = 50',
        'IQR = 100',
        'IQR = 40',
        'IQR = 20',
      ],
      correctIndex: 2,
      explanation:
        'The Interquartile Range is calculated as IQR = Q3 - Q1 = 70 - 30 = 40.',
    },
    {
      id: 'q3',
      question: 'Using the 1.5 × IQR rule with Q1 = 30 and Q3 = 70 (IQR = 40), what are the Lower and Upper Outlier Fences?',
      options: [
        'Lower Fence = -30, Upper Fence = 130',
        'Lower Fence = 0, Upper Fence = 100',
        'Lower Fence = 10, Upper Fence = 90',
        'Lower Fence = -40, Upper Fence = 140',
      ],
      correctIndex: 0,
      explanation:
        'Lower Fence = Q1 - (1.5 × IQR) = 30 - (1.5 × 40) = 30 - 60 = -30. Upper Fence = Q3 + (1.5 × IQR) = 70 + (1.5 × 40) = 70 + 60 = 130.',
    },
    {
      id: 'q4',
      question: 'In a dataset of 5 values: [10, 11, 12, 13, 14], the mean is 12. If an outlier of 100 is added ([10, 11, 12, 13, 14, 100]), how do the Mean and Median respond?',
      options: [
        'Both the Mean and the Median jump to 50.',
        'The Mean jumps dramatically from 12 to 26.67, while the Median shifts only slightly from 12 to 12.5.',
        'The Median jumps to 100 while the Mean stays exactly at 12.',
        'Neither the Mean nor the Median changes at all.',
      ],
      correctIndex: 1,
      explanation:
        'The arithmetic mean incorporates the magnitude of every point and is heavily distorted (26.67). The median depends on rank order and shifts minimally (from 12 to (12+13)/2 = 12.5), demonstrating its robustness.',
    },
    {
      id: 'q5',
      question: 'What is a major mathematical weakness of using Z-Score (z = (x - μ) / σ) for outlier detection in skewed datasets?',
      options: [
        'Z-scores can only be computed for text strings, not numbers.',
        'Both the mean (μ) and standard deviation (σ) are inflated by the extreme outliers, masking their true abnormality.',
        'Z-scores always return zero regardless of the input data.',
        'Z-scores require the dataset to have exactly 100 rows.',
      ],
      correctIndex: 1,
      explanation:
        'Extreme outliers artificially pull the mean towards themselves and blow up standard deviation, causing other true outliers to have smaller z-scores than they deserve (masking effect).',
    },
    {
      id: 'q6',
      question: 'In credit card transaction processing, why should you NOT automatically delete an outlier purchase of ₹4,50,000?',
      options: [
        'Because deleting numbers in Python causes a computer memory leak.',
        'Because that single outlier transaction may be the exact credit card fraud event you are building a model to detect.',
        'Because the 1.5 × IQR rule strictly forbids deleting positive numbers.',
        'Because credit card transactions must always have a normal bell-shaped distribution.',
      ],
      correctIndex: 1,
      explanation:
        'In fraud and security domains, the extreme outliers are the primary target of interest. Deleting them eliminates the exact fraud patterns you need to detect.',
    },
    {
      id: 'q7',
      question: 'What is a "Multivariate Outlier"?',
      options: [
        'A value that is missing across multiple columns simultaneously.',
        'A record where individual variable values look normal in isolation, but their combination across features is highly improbable.',
        'A column that contains more than 50% categorical strings.',
        'An outlier that occurs in more than 10 different CSV files.',
      ],
      correctIndex: 1,
      explanation:
        'A multivariate outlier is an unusual combination of features (e.g. Age = 19 with 25 years of work experience), even though 19 is a normal age and 25 is a normal experience number.',
    },
    {
      id: 'q8',
      question: 'What does "Winsorization" (Capping) do to extreme outlier values in a dataset?',
      options: [
        'It converts all numbers into logarithms.',
        'It replaces extreme values beyond specific percentile bounds (e.g. 1st and 99th) with the threshold values themselves.',
        'It deletes the entire column from the DataFrame.',
        'It replaces all outliers with NaN.',
      ],
      correctIndex: 1,
      explanation:
        'Winsorization clips extreme values to designated percentiles (e.g. values > 99th percentile become the 99th percentile), preserving sample size while curbing extreme variance.',
    },
    {
      id: 'q9',
      question: 'Why is a temperature reading of 45°C considered a potential outlier in a Bengaluru winter dataset, but normal in a Rajasthan summer dataset?',
      options: [
        'Because Python uses different formulas for Bengaluru and Rajasthan.',
        'Because outlier detection is fundamentally contextual and depends entirely on the reference population and environment.',
        'Because Celsius temperature can only be measured using Z-scores.',
        'Because winter datasets cannot have numbers larger than 20.',
      ],
      correctIndex: 1,
      explanation:
        'Outlier status is not an intrinsic property of a number; it depends entirely on domain context, geography, seasonality, and population expectations.',
    },
    {
      id: 'q10',
      question: 'What is the correct sequence of the Outlier Mental Model before modifying data?',
      options: [
        'DELETE → COMPLAIN → GUESS → IGNORE',
        'DETECT → MEASURE → INVESTIGATE → UNDERSTAND → TREAT → VALIDATE',
        'CAP → DROP → REPEAT → PUBLISH',
        'Z-SCORE → ASSUME ERROR → ERASE → LOG',
      ],
      correctIndex: 1,
      explanation:
        'The disciplined data science mental model demands: Detect anomalous values, Measure their statistical extremity, Investigate domain mechanisms, Understand signal vs error, Treat thoughtfully, and Validate the final dataset.',
    },
  ],
  summary: {
    takeaways: [
      'An outlier is an observation unusually distant from other data points—it is NOT automatically a typographical or hardware error.',
      'Outliers arise from multiple mechanisms: natural extreme events, clerical data entry errors, measurement failures, unit mismatches, multi-population mixtures, and security threats.',
      'The Five-Number Summary (Min, Q1, Median, Q3, Max) and Box Plots provide a robust representation of distribution spread.',
      'The Interquartile Range (IQR = Q3 - Q1) measures the middle 50% spread; the 1.5 × IQR rule establishes Lower and Upper boundary fences for human review.',
      'Z-Scores (z = (x - μ) / σ) measure standardized distance, but suffer from the Masking Effect in skewed or extreme-tail distributions.',
      'The arithmetic mean is highly sensitive to extreme values, while the median remains robust and stable.',
      'Univariate outliers are extreme in a single column; Multivariate outliers are impossible combinations across multiple correlated features.',
      'The 5 Core Treatment Strategies: Keep (valid real events), Correct (verified typos), Remove (proven defects), Cap/Winsorize (clip extreme bounds), and Transform (log/power scales).',
      'Always validate post-treatment distributions, sample size loss, and model sensitivity before declaring preprocessing complete.',
      'Next up: Even valid and clean numbers can be serialized in conflicting formats and scales across data sources.',
    ],
    nextUpText: '2.6 Data Formatting & Normalization — Standardizing date formats, string encodings, categorical representations, Min-Max scaling, and Z-score standardization.',
  },
  prevTopic: {
    slug: 'missing-data-imputation',
    title: '2.4 Missing Data Imputation',
  },
  nextTopic: {
    slug: 'data-formatting-and-normalization',
    title: '2.6 Data Formatting & Normalization',
  },
};

