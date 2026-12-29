import { LessonContent } from '@/types/lesson';

export const topic3_4: LessonContent = {
  id: 'm3-t4',
  topicNumber: '3.4',
  slug: 'correlation',
  moduleId: 'module-3',
  title: 'Correlation & Multicollinearity',
  subtitle:
    'Measuring Direction and Strength of Association: Pearson, Spearman, Scatter Plots, Nonlinearity, Outliers, Correlation Matrices, Heatmaps, and Feature Analysis',
  estimatedMinutes: 45,
  difficulty: 'Intermediate',
  tags: [
    'Correlation',
    'Exploratory Data Analysis',
    'Pearson Correlation',
    'Spearman Rank Correlation',
    'Scatter Plot Interpretation',
    'Linear Relationships',
    'Monotonic Relationships',
    'Nonlinear Associations',
    'Influential Outliers',
    'Correlation vs Causation',
    'Confounding Variables',
    'Correlation Matrix',
    'Seaborn Heatmap',
    'NumPy corrcoef',
    'Pandas corr',
    'Multicollinearity',
    'Feature Selection',
  ],
  objectives: [
    'Articulate the central learning axiom: "Two variables may move together. Correlation tells us the direction and strength of their association."',
    'Distinguish between direction (sign of r) and strength (magnitude |r|) of bivariate association.',
    'Identify positive correlation, negative correlation, and near-zero linear correlation visually and mathematically.',
    'Understand the theoretical range of the Pearson correlation coefficient (-1 <= r <= +1) and interpret benchmark conventions without treating them as rigid scientific cutoffs.',
    'Define and visualize perfect positive (r = +1.0) and perfect negative (r = -1.0) linear relationships.',
    'Derive and explain sample Pearson correlation formula from paired mean deviations: r = sum((xi - mean_x)(yi - mean_y)) / sqrt(sum((xi - mean_x)^2) * sum((yi - mean_y)^2)).',
    'Walk step-by-step through a solved Pearson numerical calculation (Means -> Deviations -> Cross Products -> Sum of Squares -> Quotient -> Interpretation).',
    'Inspect scatter plots before interpreting single-number correlation summaries to detect clusters, unusual points, and curvature.',
    'Differentiate Pearson linear correlation (operates on raw continuous values) from Spearman rank correlation (operates on ordinal ranks to capture monotonic curves).',
    'Calculate Spearman rank correlation using mid-ranks for tied observations, and understand the shortcut formula rs = 1 - 6*sum(d^2)/(n*(n^2-1)) when no ties exist.',
    'Demonstrate why Pearson r = 0 does NOT imply independence or "no relationship" using nonlinear symmetric examples (such as y = x^2).',
    'Diagnose how a single extreme outlier or leverage point can drastically inflate or deflate Pearson correlation.',
    'Internalize why correlation does NOT establish causation, explaining confounding third variables (e.g., hot weather driving both ice cream sales and swimming drownings).',
    'Compute, interpret, and inspect symmetric pairwise correlation matrices with unit diagonals for multi-feature datasets.',
    'Generate and interpret Seaborn correlation heatmaps with diverging colormaps (coolwarm) and numeric annotations.',
    'Apply NumPy (np.corrcoef) and Pandas (Series.corr, DataFrame.corr) functions with both pearson and spearman methods in Python workflows.',
    'Utilize correlation analysis in exploratory feature engineering to detect potential collinearity without prematurely discarding nonlinear predictors.',
    'Conduct a full case study on restaurant dish prices vs. customer ratings and complete the capstone Student Success Investigation.',
    'Bridge conceptually to Topic 3.5: Covariance (unstandardized joint variation).',
  ],
  hook: {
    title: 'The Mystery of Study Hours and Marks: Can One Number Capture a Relationship?',
    story:
      'Eight undergraduate engineering students tracked their weekly exam preparation hours against their final course marks: Rahul (1h, 42 marks), Priya (2h, 50), Arjun (3h, 55), Sneha (4h, 65), Kabir (5h, 70), Meera (6h, 82), Riya (7h, 86), and Aman (8h, 95). Staring at the table, a clear pattern emerges: students who study more hours tend to achieve higher marks. But when the department dean asks, "Precisely how strong is this relationship across the entire cohort on a standardized scale?", the raw table alone cannot answer. We need a single, rigorous mathematical metric that captures both direction and strength without depending on whether hours are measured in minutes or days: Pearson’s correlation coefficient r = +0.984.',
    analogy:
      'Think of two musicians playing a duet: if one plays higher notes and the other ascends in perfect tandem, their melody exhibits positive harmony (positive correlation). If one ascends while the other descends in deliberate counterpoint, their motion is inversely locked (negative correlation). If one plays random notes completely indifferent to the other, their co-movement is zero. Correlation measures the synchronized tempo of their statistical duet.',
    realWorldImpact:
      'In medical epidemiology (smoking vs. lung disease), financial portfolio risk (stock price co-movement), civil structural health (load stress vs. material strain), and machine learning (feature redundancy), correlation is the first quantitative compass used to map multi-variable systems before fitting complex predictive models.',
  },
  coreConcept: {
    headline: 'Correlation Measures Direction and Strength of Co-Movement, Not Causation',
    explanation:
      'Correlation is a normalized statistical index that quantifies the degree to which two numerical variables vary together. For Pearson correlation, the measured association is strictly linear. The sign (+ or -) indicates the direction: positive means both variables tend to increase together; negative means one tends to increase as the other decreases. The absolute magnitude |r| ranges from 0 (no linear association) to 1 (perfect straight-line alignment). Crucially, correlation is symmetric (corr(X, Y) = corr(Y, X)) and scale-invariant (multiplying X by a constant does not change r). However, correlation measures statistical association, never causal mechanisms: a third confounding variable or coincidental sampling artifact can produce strong correlation without any direct causal link.',
    keyPillars: [
      {
        title: '1. Direction vs. Strength',
        description:
          'The algebraic sign (+ / -) indicates direction (upward slope vs. downward slope). The absolute value |r| indicates linear strength (how closely points cluster along a straight line). An r of -0.92 is far stronger than +0.45.',
      },
      {
        title: '2. Pearson vs. Spearman (Linear vs. Monotonic)',
        description:
          'Pearson operates on raw numerical deviations to evaluate straight-line fit. Spearman converts values to ordinal ranks, capturing curved monotonic relationships and resisting extreme magnitude leverage.',
      },
      {
        title: '3. Geometry Precedes Calculation',
        description:
          'Never compute or trust correlation coefficients before plotting a scatter chart. Curved associations (like y = x^2) and clustered subgroups can yield r = 0 or misleadingly high r values.',
      },
      {
        title: '4. Association Does NOT Equal Causation',
        description:
          'Statistical co-movement can arise from X causing Y, Y causing X, or a confounding third variable Z influencing both (e.g. hot summer weather driving both ice cream sales and swimming drownings).',
      },
    ],
  },
  interactiveType: 'correlation-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Pearson vs. Spearman, Deviation Products, and Normalization',
    deepDive:
      'Given n paired observations (x_1, y_1), ..., (x_n, y_n), sample Pearson correlation r is defined as the covariance divided by the product of sample standard deviations:\n\n$$r = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2} \\sqrt{\\sum_{i=1}^n (y_i - \\bar{y})^2}} = \\frac{s_{xy}}{s_x s_y}$$\n\nBy the Cauchy-Schwarz inequality, r is bounded strictly between -1.0 and +1.0. For Spearman rank correlation rs, values are converted into fractional mid-ranks and evaluated via Pearson correlation on the ranks. When no ties exist, rs simplifies to rs = 1 - 6*sum(d_i^2) / (n*(n^2 - 1)).',
    bulletPoints: [
      'Boundedness: -1.0 <= r <= +1.0; r = +1.0 is perfect positive collinearity; r = -1.0 is perfect negative collinearity.',
      'Dimensionless: Standardizing by sample standard deviations makes r scale-invariant across units.',
      'Symmetric: corr(X, Y) = corr(Y, X) across all rows and columns of a correlation matrix.',
      'Undefined Variance: If all X or Y values are constant, the denominator is sqrt(0) = 0, producing undefined correlation (NOT 0).',
      'Monotonic Capture: Spearman rs reaches +1.0 or -1.0 for any monotonic curve, even if nonlinear.',
    ],
    equations: [
      '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\quad \\bar{y} = \\frac{1}{n}\\sum_{i=1}^n y_i',
      'r = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum_{i=1}^n (x_i - \\bar{x})^2 \\cdot \\sum_{i=1}^n (y_i - \\bar{y})^2}}',
      'r = \\frac{\\text{Cov}(X, Y)}{s_X s_Y} = \\frac{1}{n-1} \\sum_{i=1}^n \\left(\\frac{x_i - \\bar{x}}{s_X}\\right)\\left(\\frac{y_i - \\bar{y}}{s_Y}\\right)',
      'r_s = 1 - \\frac{6 \\sum_{i=1}^n d_i^2}{n(n^2 - 1)} \\quad (\\text{exact formula without ties})',
      'y = \\beta_1 x + \\beta_0, \\quad \\beta_1 = r \\frac{s_Y}{s_X}, \\quad R^2 = r^2',
    ],
  },
  codeExamples: [
    {
      title: 'NumPy & Pandas: Calculating Pearson and Spearman Correlation',
      description: 'Computing bivariate correlation with NumPy np.corrcoef and Pandas Series.corr.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

# Paired observations: Study hours vs. Marks
study_hours = np.array([1, 2, 3, 4, 5])
marks = np.array([40, 50, 55, 70, 85])

# 1. NumPy correlation matrix
corr_matrix_np = np.corrcoef(study_hours, marks)
print("NumPy Correlation Matrix:\\n", corr_matrix_np)
r_numpy = corr_matrix_np[0, 1]
print(f"NumPy Pearson r: {r_numpy:.5f}")

# 2. Pandas Series Pearson and Spearman
df = pd.DataFrame({"StudyHours": study_hours, "Marks": marks})
r_pearson = df["StudyHours"].corr(df["Marks"], method="pearson")
r_spearman = df["StudyHours"].corr(df["Marks"], method="spearman")
print(f"Pandas Pearson r:  {r_pearson:.5f}")
print(f"Pandas Spearman r: {r_spearman:.5f}")`,
      lineExplanations: [
        { line: 5, text: 'Defines independent continuous study hours vector.' },
        { line: 6, text: 'Defines paired examination score vector.' },
        { line: 9, text: 'np.corrcoef() evaluates the 2x2 symmetric correlation matrix.' },
        { line: 11, text: 'Extracts the off-diagonal scalar r at index [0, 1].' },
        { line: 16, text: 'Pandas Series.corr() defaults to Pearson r calculation.' },
        { line: 17, text: 'Specifying method="spearman" calculates rank correlation.' },
      ],
      output: `NumPy Correlation Matrix:
 [[1.       0.98387]
  [0.98387 1.     ]]
NumPy Pearson r: 0.98387
Pandas Pearson r:  0.98387
Pandas Spearman r: 1.00000`,
    },
    {
      title: 'Seaborn: Visualizing Multi-Feature Correlation Matrix with a Heatmap',
      description: 'Computing a multi-feature correlation matrix and plotting an annotated diverging heatmap.',
      language: 'python',
      code: `import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "StudyHours": [2, 3, 4, 5, 6, 3, 7, 8, 4, 6],
    "Attendance": [65, 70, 75, 80, 85, 72, 90, 95, 76, 88],
    "SleepHours": [5, 6, 6, 7, 7, 5, 8, 8, 6, 7],
    "ScreenTime": [8, 7, 6, 5, 4, 8, 3, 2, 7, 4],
    "Marks": [45, 52, 60, 68, 76, 55, 85, 92, 62, 79]
})

corr = df.corr(numeric_only=True, method="pearson")
print(corr.round(3))

plt.figure(figsize=(8, 6))
sns.heatmap(
    corr,
    annot=True,
    fmt=".2f",
    cmap="coolwarm",
    vmin=-1.0,
    vmax=1.0,
    linewidths=0.5,
    square=True
)
plt.title("Student Success Correlation Heatmap", fontsize=14, pad=12)
plt.tight_layout()
plt.show()`,
      lineExplanations: [
        { line: 6, text: 'Creates multi-column DataFrame representing student lifestyle habits.' },
        { line: 14, text: 'Computes full pairwise correlation matrix for all numeric columns.' },
        { line: 18, text: 'sns.heatmap renders grid with numeric annotations and diverging palette.' },
        { line: 21, text: 'vmin=-1.0 and vmax=1.0 anchor colormap across theoretical range.' },
      ],
      output: `            StudyHours  Attendance  SleepHours  ScreenTime   Marks
StudyHours       1.000       0.982       0.927      -0.963   0.997
Attendance       0.982       1.000       0.908      -0.949   0.987
SleepHours       0.927       0.908       1.000      -0.923   0.941
ScreenTime      -0.963      -0.949      -0.923       1.000  -0.970
Marks            0.997       0.987       0.941      -0.970   1.000`,
    },
    {
      title: 'Nonlinear Pitfall: Exact Relationship with Zero Pearson Correlation (y = x^2)',
      description: 'Illustrating why r = 0 indicates no linear association, but not independence.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

# Symmetric parabolic dataset: y = x^2
x = np.array([-3, -2, -1, 0, 1, 2, 3])
y = x ** 2  # [9, 4, 1, 0, 1, 4, 9]

r_pearson = np.corrcoef(x, y)[0, 1]
df_parabola = pd.DataFrame({"X": x, "Y": y})
r_spearman = df_parabola["X"].corr(df_parabola["Y"], method="spearman")

print(f"X: {x}")
print(f"Y: {y}")
print(f"Pearson r:  {r_pearson:.5f}")
print(f"Spearman r: {r_spearman:.5f}")`,
      lineExplanations: [
        { line: 6, text: 'Defines symmetric domain spanning negative and positive values.' },
        { line: 7, text: 'Computes exact quadratic function y = x^2.' },
        { line: 9, text: 'Evaluates Pearson r on the parabolic dataset.' },
        { line: 11, text: 'Evaluates Spearman rs on the parabolic dataset.' },
      ],
      output: `X: [-3 -2 -1  0  1  2  3]
Y: [9 4 1 0 1 4 9]
Pearson r:  0.00000
Spearman r: 0.00000`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Assuming high correlation proves direct causation (X causes Y).',
      why: 'Students observe co-movement and assume one variable physically produces the other.',
      correction:
        'Correlation measures statistical association, not causality. Confounding variables (such as weather, income, or time trends) frequently drive both variables simultaneously.',
    },
    {
      mistake: 'Believing that r = 0 proves that two variables have no relationship whatsoever.',
      why: 'Assuming Pearson r captures all types of dependence.',
      correction:
        'Pearson r only measures linear relationships. Exact nonlinear associations (like y = x^2, circles, or sinusoidal waves) frequently yield r = 0.',
    },
    {
      mistake: 'Treating a negative correlation (e.g., r = -0.85) as "weak" or "bad" compared to positive r = +0.40.',
      why: 'Conflating algebraic sign with association magnitude.',
      correction:
        'The sign indicates direction, not strength. An r of -0.85 has a substantially stronger magnitude (|r| = 0.85) than +0.40 (|r| = 0.40).',
    },
    {
      mistake: 'Thinking that r = -0.90 is weaker than r = +0.50 because -0.90 is a smaller number algebraically.',
      why: 'Viewing correlation on a standard number line rather than a distance-from-zero scale.',
      correction:
        'Always evaluate association strength using the absolute value |r|. |-0.90| = 0.90 is far stronger than |+0.50| = 0.50.',
    },
    {
      mistake: 'Assuming Pearson correlation is suitable for any data pattern, including curved and ranked data.',
      why: 'Ignoring distribution assumptions and linearity.',
      correction:
        'Pearson requires continuous, roughly linear bivariate patterns without extreme leverage outliers. Use Spearman rank correlation for monotonic curves or ordinal rankings.',
    },
    {
      mistake: 'Believing that Spearman rank correlation only detects straight lines.',
      why: 'Assuming all correlation coefficients require linear coordinates.',
      correction:
        'Spearman detects any monotonic relationship (consistently increasing or decreasing), regardless of whether the curve is linear, logarithmic, or exponential.',
    },
    {
      mistake: 'Assuming outliers have negligible impact on Pearson correlation.',
      why: 'Overlooking that covariance uses products of mean deviations.',
      correction:
        'Because Pearson relies on squared deviations from the mean, a single extreme outlier can pull a strong positive correlation down to near-zero or flip its sign completely.',
    },
    {
      mistake: 'Confusing correlation strength (r) with statistical significance (p-value).',
      why: 'Equating effect size with sample-size-dependent p-values.',
      correction:
        'A high r in a sample of n=3 can easily occur by chance (not statistically significant), while a low r = 0.10 in a sample of n=100,000 can be highly statistically significant.',
    },
    {
      mistake: 'Assuming a correlation matrix proves which input features cause the target outcome.',
      why: 'Misinterpreting descriptive feature matrices as causal graphs.',
      correction:
        'A correlation matrix only summarizes pairwise linear associations. It cannot distinguish causes, effects, colliders, or confounders.',
    },
    {
      mistake: 'Immediately deleting every feature that has a low individual correlation with the target variable.',
      why: 'Assuming univariate linear correlation captures all predictive power.',
      correction:
        'Features with near-zero linear correlation may have strong nonlinear relationships with the target or provide critical synergistic interactions when combined with other features.',
    },
    {
      mistake: 'Believing that a high correlation coefficient (r = 0.95) guarantees 100% accurate prediction.',
      why: 'Confusing high r with zero residual error.',
      correction:
        'The coefficient of determination R^2 = r^2 = 0.9025 means 90.25% of the variance is explained; substantial residual prediction error can still exist.',
    },
    {
      mistake: 'Assuming correlation coefficients are expressed in the original physical units of the variables (e.g., marks or hours).',
      why: 'Forgetting that dividing by standard deviations normalizes the scale.',
      correction:
        'Correlation is completely dimensionless and scale-invariant because the numerator is divided by the standard deviations of both variables.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Before trusting any correlation coefficient, what visual diagnostic should you perform?',
      context: 'Reviewing a high-stakes automated statistical report with r = 0.85.',
      reasoning:
        'A single outlier or bivariate cluster can create high r while the rest of the data is completely uncorrelated.',
      ruleOfThumb:
        'Never quote Pearson r without first generating a scatter plot to confirm linearity and rule out leverage outliers.',
    },
    {
      question: 'When you observe a strong correlation between two observational variables, what should you suspect first?',
      context: 'Fintech or healthcare data where variable X correlates strongly with Y.',
      reasoning:
        'In observational data, direct causal links are rare compared to common confounding third variables.',
      ruleOfThumb:
        'Always ask: Could a confounding variable Z (e.g., time, income, temperature, user age) be driving both variables simultaneously?',
    },
    {
      question: 'How do you choose between Pearson and Spearman correlation in practice?',
      context: 'Deciding on an association metric for exploratory data analysis.',
      reasoning:
        'Pearson requires linear continuous data; Spearman accommodates curved monotonic trends and ordinal ranks.',
      ruleOfThumb:
        'If data is continuous, linear, and normally spread -> Pearson. If data is ranked, skewed with non-erroneous outliers, or curved monotonic -> Spearman.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'What does the Pearson correlation coefficient (r) specifically measure between two numerical variables?',
      options: [
        'The exact causal influence that variable X exerts upon variable Y.',
        'The direction and strength of a linear association between two variables.',
        'The difference between the median and the interquartile range.',
        'The percentage of missing values shared across both columns.',
      ],
      correctIndex: 1,
      explanation:
        'Pearson correlation specifically quantifies the direction (sign) and strength (magnitude) of a linear relationship between two continuous variables.',
    },
    {
      id: 'q2',
      question: 'What is the mathematically possible range of the Pearson correlation coefficient r?',
      options: [
        '0.0 to +1.0',
        '-1.0 to +1.0',
        '-Infinity to +Infinity',
        '-0.5 to +0.5',
      ],
      correctIndex: 1,
      explanation:
        'Due to the Cauchy-Schwarz inequality, Pearson r is strictly bounded within [-1.0, +1.0]. Values outside this range indicate a mathematical or code defect.',
    },
    {
      id: 'q3',
      question: 'Which correlation coefficient indicates a stronger linear association: r = +0.45 or r = -0.92?',
      options: [
        'r = +0.45 because positive numbers are always larger than negative numbers.',
        'r = -0.92 because linear association strength depends solely on the absolute magnitude |r|.',
        'Both have identical strength because they are both non-zero.',
        'Neither; correlation cannot be negative.',
      ],
      correctIndex: 1,
      explanation:
        'Strength depends strictly on the absolute magnitude |r|. Since |-0.92| = 0.92 > |+0.45| = 0.45, r = -0.92 represents a substantially stronger linear relationship.',
    },
    {
      id: 'q4',
      question: 'If X = [1, 2, 3, 4, 5] and Y = [10, 8, 6, 4, 2], what is the exact Pearson correlation coefficient?',
      options: [
        'r = +1.0',
        'r = 0.0',
        'r = -1.0',
        'r = -0.5',
      ],
      correctIndex: 2,
      explanation:
        'Every point satisfies the exact linear equation Y = 12 - 2X with a negative slope. Therefore, all points lie on a downward-sloping line, giving r = -1.0.',
    },
    {
      id: 'q5',
      question: 'In the sample Pearson formula r = sum((xi - mean_x)(yi - mean_y)) / sqrt(sum((xi - mean_x)^2) * sum((yi - mean_y)^2)), what does the numerator represent before normalization?',
      options: [
        'The sum of cross-products of deviations, which measures whether deviations from means vary in the same or opposite directions.',
        'The ratio of medians.',
        'The total number of observations minus one.',
        'The difference between minimum and maximum values.',
      ],
      correctIndex: 0,
      explanation:
        'The numerator sum((xi - mean_x)(yi - mean_y)) is (n-1) times the sample covariance. Positive paired deviations yield positive cross-products; opposing deviations yield negative cross-products.',
    },
    {
      id: 'q6',
      question: 'What happens to Pearson r if one of the variables is completely constant (e.g., X = [5, 5, 5, 5])?',
      options: [
        'r is exactly 0.0.',
        'r is mathematically undefined because the standard deviation of X is 0, causing division by zero.',
        'r equals +1.0.',
        'r equals -1.0.',
      ],
      correctIndex: 1,
      explanation:
        'If a variable is constant, its variance sum((xi - mean_x)^2) is zero. The denominator becomes sqrt(0) = 0, rendering Pearson r mathematically undefined.',
    },
    {
      id: 'q7',
      question: 'For the symmetric parabolic dataset X = [-3, -2, -1, 0, 1, 2, 3] and Y = [9, 4, 1, 0, 1, 4, 9] where Y = X^2, what is the Pearson correlation coefficient?',
      options: [
        'r = +1.0 because the mathematical relationship is 100% exact.',
        'r = 0.0 because the relationship is perfectly U-shaped (nonlinear) and symmetric across the mean.',
        'r = -1.0.',
        'r = 0.5.',
      ],
      correctIndex: 1,
      explanation:
        'Pearson r equals exactly 0.0. This demonstrates that r = 0 denotes the absence of a LINEAR trend, but does NOT imply independence or lack of a relationship.',
    },
    {
      id: 'q8',
      question: 'How does Spearman rank correlation (rs) differ fundamentally from Pearson correlation (r)?',
      options: [
        'Spearman only works on categorical text labels like colors.',
        'Spearman converts values into ordinal ranks and computes correlation on the ranks, measuring monotonic rather than strictly linear association.',
        'Spearman can exceed +1.0.',
        'Spearman requires all values to be negative.',
      ],
      correctIndex: 1,
      explanation:
        'Spearman rank correlation operates on ordinal ranks (using mid-ranks for ties). It quantifies how well the relationship can be described by a monotonic function (consistently increasing or decreasing), capturing curved trends.',
    },
    {
      id: 'q9',
      question: 'When five students have Mathematics ranks [1, 2, 3, 4, 5] and Python ranks [2, 1, 3, 5, 4], the sum of squared rank differences sum(d^2) = 4. What is the Spearman rank correlation rs using the formula 1 - (6 * sum(d^2)) / (n * (n^2 - 1))?',
      options: [
        'rs = 0.50',
        'rs = 0.80',
        'rs = 1.00',
        'rs = -0.20',
      ],
      correctIndex: 1,
      explanation:
        'With n = 5: denominator is 5*(25 - 1) = 120. Numerator is 6 * 4 = 24. rs = 1 - 24/120 = 1 - 0.20 = 0.80.',
    },
    {
      id: 'q10',
      question: 'When ties exist among data points during Spearman ranking, how should the ranks be assigned?',
      options: [
        'Skip the tied values entirely.',
        'Assign each tied item the average (mid-rank) of the positions they would span, and then compute Pearson correlation on the ranks.',
        'Randomly guess which item is higher.',
        'Assign all tied items a rank of zero.',
      ],
      correctIndex: 1,
      explanation:
        'Standard statistical ranking uses mid-ranks (e.g., items tied for ranks 2 and 3 both receive (2+3)/2 = 2.5) and computes Pearson r on the resulting rank arrays.',
    },
    {
      id: 'q11',
      question: 'Why can a single extreme leverage outlier drastically alter the Pearson correlation coefficient?',
      options: [
        'Because Pearson correlation squares or multiplies large deviations from the mean, giving distant points disproportionate leverage on the covariance numerator and variances.',
        'Because outliers automatically delete other data rows.',
        'Because Pearson correlation only uses the minimum and maximum points.',
        'Because Python automatically resets r to zero whenever an outlier appears.',
      ],
      correctIndex: 0,
      explanation:
        'A point distant from both means has large deviations (xi - mean_x) and (yi - mean_y). Their cross-product exerts immense leverage on the sum, which can artificially inflate, collapse, or flip r.',
    },
    {
      id: 'q12',
      question: 'Ice cream sales and drowning incidents show a strong positive correlation (r = +0.82) during summer months. Why does buying ice cream NOT cause drowning?',
      options: [
        'Because ice cream is too cold to cause drowning.',
        'Hot weather is a confounding third variable that independently increases both ice cream consumption and swimming activity.',
        'The correlation coefficient was rounded incorrectly.',
        'Drowning actually causes ice cream sales.',
      ],
      correctIndex: 1,
      explanation:
        'This is the classic confounding variable example. Hot ambient temperatures increase beach trips and swimming (increasing drowning risk) and also increase ice cream sales simultaneously.',
    },
    {
      id: 'q13',
      question: 'In a multi-feature correlation matrix, why are all diagonal entries equal to 1.0 (assuming non-constant variables)?',
      options: [
        'Because every variable has a perfect positive linear relationship with itself: corr(X, X) = 1.0.',
        'Because diagonal entries are hardcoded by matrix convention to prevent errors.',
        'Because 1.0 is the mean of all off-diagonal entries.',
        'Because of the Pythagorean theorem.',
      ],
      correctIndex: 0,
      explanation:
        'The correlation of any non-constant variable with itself is Cov(X, X) / (sX * sX) = Var(X) / Var(X) = 1.0.',
    },
    {
      id: 'q14',
      question: 'Which Python function in NumPy returns a 2x2 correlation matrix for two 1D numerical arrays x and y?',
      options: [
        'np.correlate_all(x, y)',
        'np.corrcoef(x, y)',
        'np.cov_matrix(x, y)',
        'np.pearson_r(x, y)',
      ],
      correctIndex: 1,
      explanation:
        'NumPy provides np.corrcoef(x, y), which returns a 2x2 symmetric correlation matrix [[corr(x,x), corr(x,y)], [corr(y,x), corr(y,y)]]. Entry [0, 1] gives r.',
    },
    {
      id: 'q15',
      question: 'A data science team is analyzing housing prices. Feature "AreaSqFt" and feature "AreaSqMeters" have a Pearson correlation of r = +1.0. What statistical issue does this represent?',
      options: [
        'Nonlinear curvature.',
        'Perfect multicollinearity / exact feature redundancy.',
        'Negative heteroscedasticity.',
        'Missing index alignment.',
      ],
      correctIndex: 1,
      explanation:
        'Since square meters is a direct linear conversion of square feet (1 sq meter = 10.764 sq feet), they contain 100% redundant information. In linear models, keeping both causes multicollinearity and unstable weights.',
    },
  ],
  summary: {
    takeaways: [
      'Correlation measures the direction (+ / -) and strength (|r|) of statistical association between two variables.',
      'Pearson correlation (r) is strictly linear, bounded between -1.0 and +1.0, and scale-invariant.',
      'Always plot scatter charts first: r = 0 indicates no LINEAR trend, but exact nonlinear patterns (like y = x^2) may still exist.',
      'Spearman rank correlation (rs) evaluates monotonic relationships using ordinal ranks, effectively capturing curved associations and mitigating outlier leverage.',
      'A single extreme outlier can severely distort Pearson r; examine influential points carefully before drawing conclusions.',
      'Correlation does NOT imply causation: confounding third variables, selection bias, or coincidence can produce high correlation without causal mechanisms.',
      'A correlation matrix summarizes pairwise associations across multiple variables; diagonal entries equal 1.0 and the matrix is symmetric.',
      'Seaborn heatmaps with diverging colormaps (coolwarm) allow instant visual detection of collinear features and target associations.',
      'In Python, use np.corrcoef(x, y)[0, 1] for NumPy arrays and df.corr(method="pearson"|"spearman") for Pandas DataFrames.',
      'Correlation is dimensionless: it tells us how strongly two variables move together, but never reveals why.',
    ],
    nextUpText:
      '3.5 Covariance — Moving from standardized correlation (-1 to +1) back to raw joint variation in original units: Cov(X, Y) = E[(X - E[X])(Y - E[Y])].',
  },
  prevTopic: {
    slug: 'data-visualization',
    title: '3.3 Data Visualization with Matplotlib & Seaborn',
  },
  nextTopic: {
    slug: 'covariance-matrices',
    title: '3.5 Covariance Matrices',
  },
};
