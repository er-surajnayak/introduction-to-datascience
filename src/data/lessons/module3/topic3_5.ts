import { LessonContent } from '@/types/lesson';

export const topic3_5: LessonContent = {
  id: 'm3-t5',
  topicNumber: '3.5',
  slug: 'covariance-matrices',
  moduleId: 'module-3',
  title: 'Covariance Matrices',
  subtitle: 'Joint variation in original units: sign, scale, matrix structure, and PCA bridge',
  estimatedMinutes: 30,
  difficulty: 'Intermediate',
  tags: [
    'Covariance',
    'Covariance Matrix',
    'Sample Covariance',
    'Population Covariance',
    'Bessel Correction',
    'Variance',
    'Correlation vs Covariance',
    'Scale Dependence',
    'Positive Semidefinite',
    'NumPy np.cov',
    'Pandas cov',
    'Eigenvalues',
    'PCA Bridge',
    'Exploratory Data Analysis',
  ],
  objectives: [
    'Define covariance as average product of paired deviations; explain sign cancellation.',
    'Distinguish sample (n - 1) from population (n) covariance; choose correctly.',
    'Interpret sign, compound units, and why magnitude is not comparable across scales.',
    'Convert covariance to correlation via r = Cov(X,Y)/(sX*sY); explain rescaling effects.',
    'Read a covariance matrix: diagonal variances, symmetry, positive semidefiniteness, negative-eigenvalue warning.',
    'Compute with np.cov (rowvar) and DataFrame.cov(); connect eigenvectors to PCA.',
  ],
  hook: {
    title: 'The Hostel Mess Bill and the Exam: Why Correlation Alone Was Not Enough',
    story: 'Five Pune hostel students studied 2, 4, 6, 8, 10 hours and scored 45, 55, 65, 80, 90 marks: Pearson r = +0.997. But their mentor asks how much spread moves together in marks. Correlation discards units; covariance keeps them: Cov(hours, marks) = 57.5 hour-marks, the raw material behind regression, risk models, and PCA.',
    analogy: 'Two friends walking together: correlation measures step synchronisation (-1 to +1); covariance also reflects stride size. Huge synchronised strides give large covariance; tiny strides give small, at identical correlation.',
    realWorldImpact: 'Covariance matrices power portfolio risk, Kalman-filter sensor fusion, Gaussian ML models, and PCA, wherever systems must know how much variables move together, in real units.',
  },
  coreConcept: {
    headline: 'Covariance Is Correlation Before Normalisation: Direction Plus Scale, in Original Units',
    explanation: 'Subtract each mean, multiply paired deviations, average the products. Same-sign deviations give positive products, opposite signs negative — so the sign shows direction of linear co-movement. Size also grows with both spreads and carries compound units (hour-marks). Dividing by both standard deviations gives Pearson r. Stacking every variance and pairwise covariance gives the symmetric, positive-semidefinite covariance matrix.',
    keyPillars: [
      {
        title: '1. Sign Is Direction, Size Is Scale',
        description: 'Positive: above-average X pairs with above-average Y; negative: opposite. Magnitude mostly reflects both spreads — never rank relationships by raw covariance across units.',
      },
      {
        title: '2. n - 1 for Samples, n for Populations',
        description: 'Sample covariance divides by n - 1 (Bessel\'s correction; deviations from a sample mean run small). Population divides by n. NumPy/Pandas default to sample.',
      },
      {
        title: '3. The Matrix Is Symmetric and PSD',
        description: 'Cov(X,Y) = Cov(Y,X): matrix mirrors across diagonal variances. All eigenvalues >= 0 (PSD); a clearly negative eigenvalue means the matrix is not from real paired data.',
      },
      {
        title: '4. Eigenvectors Point Along the Spread',
        description: 'Largest-eigenvalue eigenvector points where the data cloud stretches most; eigenvalue = variance along it. That is the engine of PCA.',
      },
    ],
  },
  interactiveType: 'covariance-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: From Paired Deviations to the Covariance Matrix',
    deepDive: '1. Definition: covariance averages paired deviation products.\n• Formula: s_xy = sum (x_i - x-bar)(y_i - y-bar) / (n - 1)\n• Same sign: positive product; opposite signs: negative; at either mean: zero\n• Sign: direction of linear co-movement only; near zero = no linear co-movement\n\n2. Worked example: hours [2, 4, 6, 8, 10], marks [45, 55, 65, 80, 90].\n• Means: x-bar = 6 hours, y-bar = 67 marks\n• X deviations: [-4, -2, 0, 2, 4]\n• Y deviations: [-22, -12, -2, 13, 23]\n• Products: [88, 24, 0, 26, 92]; sum = 230\n\n3. Denominators and scale: same data, two answers.\n• Sample: 230/(n-1) = 230/4 = 57.5 hour-marks\n• Population: 230/n = 230/5 = 46.0\n• sX^2 = 40/4 = 10 (sX = 3.16); sY^2 = 1330/4 = 332.5 (sY = 18.23)\n• r = 57.5/(3.16 x 18.23) = 0.997\n\n4. Units and rescaling: magnitude is not strength.\n• Covariance units: product of both units (hour-marks, rupee-percent)\n• Rescale X by c: Cov x c, Var(X) x c^2, r unchanged\n• Hours to minutes: Cov = 57.5 x 60 = 3450 minute-marks, r still 0.997\n• r = Cov(X,Y)/(sX*sY) in [-1, +1]: the comparable, bounded version\n\n5. The matrix and PCA: all pairs, one symmetric grid.\n• Entry (j,k) = Cov(X_j, X_k); diagonal Cov(X,X) = Var(X); Cov(X,Y) = Cov(Y,X)\n• PSD: v^T Sigma v >= 0 for all v; eigenvalues lambda >= 0; trace = sum variances = sum eigenvalues\n• Sigma = Q Lambda Q^T: eigenvectors = uncorrelated spread axes, eigenvalues = variance along each\n• PCA keeps largest-eigenvalue axes; standardize differing units first (= correlation matrix)\n\nPaired data → subtract means → multiply deviations → average (divide n-1) → covariance matrix → eigen-decomposition → PCA',
    bulletPoints: [
      'Definition: average of paired deviation products; same-sign positive, opposite-sign negative, at-mean zero.',
      'Denominator: sample n - 1 (Bessel; np.cov/DataFrame.cov() default); population n only for complete populations.',
      'Units: product of both units (hour-marks). Scaling X by c scales Cov by c, Var(X) by c^2; r unchanged.',
      'Vs correlation: r = Cov(X,Y)/(sX*sY) in [-1, +1], comparable across pairs; covariance unbounded; signs always agree.',
      '3x3 [[3.5, 19.4, -3.6], [19.4, 108.4, -19.8], [-3.6, -19.8, 3.87]]: attendance sd ~10.4, screen time opposes both; r = 0.996, -0.979, -0.967.',
      'PCA bridge: eigenvectors = component directions, eigenvalues = variance along each; standardize first when units differ.',
    ],
    equations: [
      's_{xy} = \\frac{1}{n-1}\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y}) \\quad \\text{(sample covariance)}',
      '\\sigma_{xy} = \\frac{1}{n}\\sum_{i=1}^n (x_i - \\mu_x)(y_i - \\mu_y) \\quad \\text{(population covariance)}',
      'r = \\frac{\\text{Cov}(X, Y)}{s_X \\, s_Y}, \\qquad \\text{Cov}(X, Y) = r \\, s_X \\, s_Y',
      '\\Sigma = \\begin{bmatrix} \\text{Var}(X) & \\text{Cov}(X, Y) \\\\ \\text{Cov}(Y, X) & \\text{Var}(Y) \\end{bmatrix}, \\qquad \\Sigma = \\Sigma^{\\top}',
      '\\Sigma = Q \\Lambda Q^{\\top}, \\qquad \\lambda_i \\ge 0, \\qquad \\sum_i \\lambda_i = \\text{tr}(\\Sigma) = \\sum_j \\text{Var}(X_j)',
    ],
  },
  codeExamples: [
    {
      title: 'NumPy: Sample vs. Population Covariance and the Effect of Rescaling Units',
      description: 'np.cov sample vs population (bias=True); hours-to-minutes multiplies covariance by 60, r unchanged.',
      language: 'python',
      code: `import numpy as np

# Paired observations: daily study hours vs. exam marks
hours = np.array([2, 4, 6, 8, 10], dtype=float)
marks = np.array([45, 55, 65, 80, 90], dtype=float)

sample_cov = np.cov(hours, marks)            # default: divide by n - 1
population_cov = np.cov(hours, marks, bias=True)  # divide by n
print("Sample covariance (ddof=1):")
print(np.round(sample_cov, 2))
print("Population covariance (bias=True):")
print(np.round(population_cov, 2))

r = np.corrcoef(hours, marks)[0, 1]
print(f"Pearson r: {r:.4f}")

minutes_cov = np.cov(hours * 60, marks)      # same data, hours -> minutes
print("Hours converted to minutes:")
print(np.round(minutes_cov, 2))
r_minutes = np.corrcoef(hours * 60, marks)[0, 1]
print(f"Pearson r in minutes: {r_minutes:.4f}")`,
      lineExplanations: [
        { line: 4, text: 'Defines the study-hours vector X (mean 6 hours).' },
        { line: 5, text: 'Defines the paired marks vector Y (mean 67 marks).' },
        { line: 7, text: 'np.cov defaults to sample covariance, dividing deviation products by n - 1 = 4.' },
        { line: 8, text: 'bias=True switches to population covariance, dividing by n = 5 instead.' },
        { line: 14, text: 'Extracts Pearson r from the 2x2 correlation matrix; r = 57.5 / (sX * sY).' },
        { line: 17, text: 'Rescaling hours to minutes multiplies every X deviation by 60, so covariance grows 60-fold.' },
        { line: 20, text: 'Correlation divides out both standard deviations, so the unit change cancels exactly.' },
      ],
      output: `Sample covariance (ddof=1):
[[ 10.   57.5]
 [ 57.5 332.5]]
Population covariance (bias=True):
[[  8.  46.]
 [ 46. 266.]]
Pearson r: 0.9972
Hours converted to minutes:
[[36000.   3450. ]
 [ 3450.    332.5]]
Pearson r in minutes: 0.9972`,
    },
    {
      title: 'Pandas .cov() and NumPy np.cov(rowvar=False): Reading a 3x3 Covariance Matrix',
      description: 'Pandas .cov() 3x3 matrix, NumPy rowvar=False cross-check, and the silent 6x6 rowvar mistake.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "StudyHours": [2, 3, 4, 5, 6, 7],
    "Attendance": [65, 72, 78, 84, 88, 93],
    "ScreenTime": [7, 6, 6, 4, 3, 2],
})

cov_matrix = df.cov()  # sample covariance, pairwise-complete for NaNs
print("Pandas covariance matrix:")
print(cov_matrix.round(2))

print("Pandas correlation matrix (for scale-free comparison):")
print(df.corr().round(3))

# NumPy needs rowvar=False when each COLUMN is a variable
np_cov = np.cov(df.values, rowvar=False)
print("NumPy np.cov(df.values, rowvar=False):")
print(np.round(np_cov, 2))

# Forgetting rowvar=False treats each of the 6 ROWS as a variable
print("Shape without rowvar=False:", np.cov(df.values).shape)`,
      lineExplanations: [
        { line: 4, text: 'Creates a 6-student DataFrame; each column is one variable.' },
        { line: 10, text: 'DataFrame.cov() returns the 3x3 sample covariance matrix with variances on the diagonal.' },
        { line: 15, text: 'DataFrame.corr() divides each covariance by the two standard deviations, giving comparable values in [-1, 1].' },
        { line: 18, text: 'rowvar=False tells np.cov that columns are variables and rows are observations, matching the DataFrame layout.' },
        { line: 23, text: 'The default rowvar=True treats each row as a variable, silently producing a meaningless 6x6 matrix here.' },
      ],
      output: `Pandas covariance matrix:
            StudyHours  Attendance  ScreenTime
StudyHours         3.5        19.4       -3.60
Attendance        19.4       108.4      -19.80
ScreenTime        -3.6       -19.8        3.87
Pandas correlation matrix (for scale-free comparison):
            StudyHours  Attendance  ScreenTime
StudyHours       1.000       0.996      -0.979
Attendance       0.996       1.000      -0.967
ScreenTime     -0.979      -0.967       1.000
NumPy np.cov(df.values, rowvar=False):
[[  3.5   19.4   -3.6 ]
 [  19.4  108.4  -19.8 ]
 [ -3.6  -19.8    3.87]]
Shape without rowvar=False: (6, 6)`,
    },
    {
      title: 'Bridge to PCA: Eigenvalues of the Standardized Covariance Matrix',
      description: 'Standardize first, then eigen-decompose: variance share captured by PC1.',
      language: 'python',
      code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "StudyHours": [2, 3, 4, 5, 6, 7],
    "Attendance": [65, 72, 78, 84, 88, 93],
    "ScreenTime": [7, 6, 6, 4, 3, 2],
})

# Standardize: subtract mean, divide by sample std (ddof=1)
z = (df - df.mean()) / df.std(ddof=1)
cov_z = np.cov(z.values, rowvar=False)  # equals the correlation matrix
print("Covariance of standardized data:")
print(np.round(cov_z, 3))

eigenvalues, eigenvectors = np.linalg.eigh(cov_z)  # symmetric matrix
order = np.argsort(eigenvalues)[::-1]              # largest first
eigenvalues = eigenvalues[order]
eigenvectors = eigenvectors[:, order]

print("Eigenvalues:", np.round(eigenvalues, 3))
print("Variance share (%):", np.round(eigenvalues / eigenvalues.sum() * 100, 1))
print("PC1 loadings:", np.round(eigenvectors[:, 0], 3))`,
      lineExplanations: [
        { line: 11, text: 'Standardizing puts hours, percent, and hours on a common scale so no variable dominates by units alone.' },
        { line: 12, text: 'The covariance matrix of standardized variables is exactly the correlation matrix.' },
        { line: 16, text: 'np.linalg.eigh exploits symmetry and returns real eigenvalues in ascending order.' },
        { line: 17, text: 'Reorders eigenvalues (and matching eigenvector columns) from largest to smallest.' },
        { line: 22, text: 'Each eigenvalue divided by their sum (the trace, here 3) gives the share of total variance along that axis.' },
        { line: 23, text: 'PC1 loadings show study hours and attendance loading one way, screen time the opposite way; overall sign is arbitrary.' },
      ],
      output: `Covariance of standardized data:
[[ 1.     0.996 -0.979]
 [ 0.996  1.    -0.967]
 [-0.979 -0.967  1.   ]]
Eigenvalues: [2.961 0.036 0.003]
Variance share (%): [98.7 1.2 0.1]
PC1 loadings: [-0.58  -0.578  0.574]`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Ranking relationships by raw covariance size, e.g. claiming Cov(hours, marks) = 57.5 is "stronger" than Cov(hours, attendance) = 19.4.',
      why: 'Magnitude reflects spreads and units, not tightness of relationship.',
      correction: 'Compare correlation instead: hours-marks r = 0.997, hours-attendance r = 0.996.',
    },
    {
      mistake: 'Using population covariance (divide by n) for a sample of students and reporting it as the cohort value.',
      why: 'Deviations from a sample mean run systematically small, underestimating spread.',
      correction: 'Use n - 1 (np.cov/DataFrame.cov() default) unless data is the entire population.',
      wrongCode: 'np.cov(hours, marks, bias=True)  # population formula on sample data',
      correctCode: 'np.cov(hours, marks)  # sample covariance, ddof=1 by default',
    },
    {
      mistake: 'Forgetting rowvar=False in np.cov on a DataFrame-like array and getting a 6x6 matrix for 6 students.',
      why: 'NumPy defaults to rows-as-variables, opposite of observations-in-rows layout.',
      correction: 'Pass rowvar=False when columns are variables; check shape = (variables, variables).',
      wrongCode: 'np.cov(df.values)  # shape (6, 6): rows treated as variables',
      correctCode: 'np.cov(df.values, rowvar=False)  # shape (3, 3): columns are variables',
    },
    {
      mistake: 'Reading the diagonal of a covariance matrix as correlations of 1.0.',
      why: 'Covariance and correlation matrices look structurally similar.',
      correction: 'Diagonal = variances in squared units (attendance 108.4); only correlation matrices have 1.0 diagonal.',
    },
    {
      mistake: 'Expecting covariance to lie between -1 and +1 and flagging 57.5 as a bug.',
      why: 'Transferring correlation\'s bounded range to its unnormalised parent.',
      correction: 'Covariance is unbounded, scaling with both variables; divide by sX*sY for [-1, +1].',
    },
    {
      mistake: 'Treating a near-zero covariance as proof that two variables are independent.',
      why: 'Covariance detects only linear co-movement, like Pearson r.',
      correction: 'Y = X^2 on X in [-3, 3] has Cov = 0 yet is deterministic. Plot first.',
    },
    {
      mistake: 'Running PCA on raw covariance when variables have wildly different units, then concluding attendance is "the most important" variable.',
      why: 'Attendance variance 108.4 dwarfs study-hours 3.5 purely through units.',
      correction: 'Standardize before PCA (decompose correlation matrix) unless units are genuinely comparable.',
    },
    {
      mistake: 'Assembling a covariance matrix by hand from pairwise correlations computed on different row subsets and getting a negative eigenvalue.',
      why: 'Pairwise-complete estimates from different samples need not form a valid PSD matrix.',
      correction: 'Negative eigenvalue = red flag: recompute on consistent complete rows before PCA/Gaussian use.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'A covariance looks huge. Before calling the relationship strong, what should you check?',
      context: 'Dashboard reports Cov(monthly salary in rupees, years of experience) = 42000.',
      reasoning: 'Rupees are large-numbered units; modest correlation still yields huge covariance. Strength is normalised.',
      ruleOfThumb: 'Convert to correlation before judging strength; raw covariance only when units feed the next calculation.',
    },
    {
      question: 'Sample or population denominator: which one does your dataset deserve?',
      context: 'You surveyed 40 of 400 hostel students on study hours and marks.',
      reasoning: 'A sample estimating the hostel-wide value needs Bessel\'s correction; only all 400 justify dividing by n.',
      ruleOfThumb: 'Not literally every member you care about: use n - 1 (library default).',
    },
    {
      question: 'How do you sanity-check a covariance matrix in ten seconds?',
      context: 'A teammate hands you a claimed 4x4 covariance matrix.',
      reasoning: 'Must be symmetric, diagonal variances >= 0, eigenvalues >= 0, |Cov| <= sX*sY.',
      ruleOfThumb: 'Symmetric, diagonal >= 0, |off-diagonal| <= sX*sY — else not a real covariance matrix.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'What does a negative covariance between screen time and marks tell you?',
      options: [
        'Screen time causes marks to fall.',
        'Students with above-average screen time tend to have below-average marks (opposite-direction linear co-movement).',
        'The relationship is weak because the number is negative.',
        'The data must contain an error, since covariance cannot be negative.',
      ],
      correctIndex: 1,
      explanation: 'Sign gives direction only: negative means opposite-sign deviations. No causation or weakness implied; strength needs correlation.',
    },
    {
      id: 'q2',
      question: 'For X = [1, 2, 3, 4] and Y = [2, 4, 5, 8], the deviation products sum to 9.5. What is the sample covariance?',
      options: [
        '2.375',
        '9.5',
        '3.167 (approximately)',
        '0.981',
      ],
      correctIndex: 2,
      explanation: 'Sample covariance divides by n - 1 = 3: 9.5/3 = 3.167. Dividing by n gives population 2.375; 0.981 is r.',
    },
    {
      id: 'q3',
      question: 'Cov(X, Y) = 12, sX = 3, and sY = 5. What is Pearson r?',
      options: [
        '0.8',
        '12',
        '0.45',
        '1.25',
      ],
      correctIndex: 0,
      explanation: 'r = Cov(X,Y)/(sX*sY) = 12/(3x5) = 0.8.',
    },
    {
      id: 'q4',
      question: 'Study hours are converted from hours to minutes (multiplied by 60). What happens to Cov(hours, marks) and to r?',
      options: [
        'Both multiply by 60.',
        'Covariance multiplies by 60; r is unchanged.',
        'Covariance is unchanged; r multiplies by 60.',
        'Both are unchanged.',
      ],
      correctIndex: 1,
      explanation: 'Scaling X by c scales Cov by c (57.5 to 3450); sX scales too, so r stays 0.997.',
    },
    {
      id: 'q5',
      question: 'In a covariance matrix, what do the diagonal entries represent?',
      options: [
        'Correlations of each variable with itself, always 1.0.',
        'The mean of each variable.',
        'The variance of each variable, in squared units.',
        'The number of observations for each variable.',
      ],
      correctIndex: 2,
      explanation: 'Cov(X,X) = Var(X): diagonal holds variances (attendance 108.4). The 1.0 diagonal belongs to correlation matrices.',
    },
    {
      id: 'q6',
      question: 'Which statement about every genuine covariance matrix is true?',
      options: [
        'All entries lie between -1 and +1.',
        'It is symmetric and positive semidefinite, so all eigenvalues are >= 0.',
        'Its diagonal entries sum to 1.',
        'It is always invertible.',
      ],
      correctIndex: 1,
      explanation: 'Symmetry from Cov(X,Y) = Cov(Y,X); PSD from non-negative variance of any linear combination. Singular (lambda = 0) is possible.',
    },
    {
      id: 'q7',
      question: 'Your data array has 100 rows (students) and 4 columns (variables). Which call returns the correct 4x4 covariance matrix?',
      options: [
        'np.cov(data)',
        'np.cov(data, rowvar=True)',
        'np.cov(data, rowvar=False)',
        'np.corrcoef(data, rowvar=False) and then square every entry',
      ],
      correctIndex: 2,
      explanation: 'rowvar=False: columns are variables. The default treats 100 students as variables, giving a 100x100 matrix.',
    },
    {
      id: 'q8',
      question: 'A 3x3 covariance matrix has diagonal entries 3.5, 108.4, and 3.87. What is the sum of its eigenvalues?',
      options: [
        '3',
        '115.77 (approximately)',
        '108.4',
        'It cannot be determined from the diagonal.',
      ],
      correctIndex: 1,
      explanation: 'Eigenvalue sum = trace = 3.5 + 108.4 + 3.87 = 115.77, total variance PCA redistributes.',
    },
    {
      id: 'q9',
      question: 'Why standardize variables before PCA when one is attendance in percent and another is study hours?',
      options: [
        'PCA mathematically fails on unstandardized data.',
        'Otherwise the large-unit variable dominates the first component purely through its bigger variance, not through stronger relationships.',
        'Standardization makes the covariance matrix diagonal.',
        'Standardization removes outliers automatically.',
      ],
      correctIndex: 1,
      explanation: 'Attendance variance 108.4 is about 31x study-hours 3.5, purely units. Standardizing lets relationships decide components.',
    },
    {
      id: 'q10',
      question: 'The eigenvector with the largest eigenvalue of a covariance matrix represents what?',
      options: [
        'The variable with the largest mean.',
        'The direction in variable space along which the data cloud is most spread out, with the eigenvalue equal to the variance along that direction.',
        'The direction of the outliers.',
        'The ordering of variables by importance for the target.',
      ],
      correctIndex: 1,
      explanation: 'PC1 direction: maximum spread; eigenvalue = variance along it. Features only, no target involved.',
    },
  ],
  summary: {
    takeaways: [
      'Covariance averages paired deviation products: sign = direction, size mixes in both scales.',
      'Sample divides by (n - 1) (Bessel); population by n, complete populations only.',
      'Compound units, unbounded: compare strength via r = Cov(X,Y)/(sX*sY) in [-1, +1].',
      'Rescaling X by c: Cov x c, Var x c^2, correlation unchanged.',
      'Covariance matrix: symmetric, variances on diagonal, PSD (all eigenvalues >= 0).',
      'Trace (sum of variances) = sum of eigenvalues = total variance PCA redistributes.',
      'Python: np.cov(data, rowvar=False); DataFrame.cov() is pairwise-complete for NaNs.',
      'Eigenvectors = spread directions, eigenvalues = variance along each; standardize differing units before PCA.',
    ],
    nextUpText:
      '3.6 Feature Analysis — Now that you can summarise how variables move together, learn to interrogate each feature on its own and against the target: univariate, bivariate, and multivariate analysis, redundancy, cardinality, missingness as signal, and the leakage traps that make a feature look too good to be true.',
  },
  prevTopic: {
    slug: 'correlation',
    title: '3.4 Correlation & Multicollinearity',
  },
  nextTopic: {
    slug: 'feature-analysis',
    title: '3.6 Feature Analysis',
  },
};
