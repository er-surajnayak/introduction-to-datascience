import { LessonContent } from '@/types/lesson';

export const topic5_3: LessonContent = {
  id: 'm5-t3',
  topicNumber: '5.3',
  slug: 'feature-scaling-and-standardization',
  moduleId: 'module-5',
  title: 'Feature Scaling & Standardization',
  subtitle: 'Same predictions, different geometry: coefficients, gradient descent, distances, and leakage',
  estimatedMinutes: 35,
  difficulty: 'Advanced',
  tags: [
    'Feature Scaling',
    'StandardScaler',
    'Z-Score',
    'MinMaxScaler',
    'RobustScaler',
    'Data Leakage',
    'Gradient Descent Conditioning',
    'Coefficient Comparability',
    'Ridge and Lasso Preview',
    'KNN SVM PCA',
    'scikit-learn Pipeline',
    'Inverse Transform',
  ],
  objectives: [
    'Standardise with z = (x - mu)/sigma; explain sklearn population sigma (ddof=0).',
    'Choose between Standard, MinMax, and Robust scalers from outliers and bounds.',
    'Explain why plain OLS predictions are scale-invariant but coefficients are not.',
    'Show how scaling fixes gradient-descent conditioning and distance distortion.',
    'Fit scalers on train only, transform test with train statistics, avoid leakage.',
    'Decide when scaling is essential (GD, Ridge/Lasso, KNN/SVM/PCA) vs unnecessary (trees).',
  ],
  hook: {
    title: 'Age in Years, Income in Rupees: The Model Only Hears the Loud Feature',
    story: 'Five customers: age 22-50, income Rs 30,000-120,000. A distance-based model sees income gaps of 90,000 and age gaps of 28 — so age is invisible. Yet plain OLS predicts identically with or without scaling. Scaling is not about the answer; it is about geometry, optimisation, and fairness between features.',
    analogy: 'Two people arguing: one whispers in years, one shouts in rupees. Standardising gives each the same volume (one standard deviation) before the model listens.',
    realWorldImpact: 'Every production pipeline scales before gradient descent, regularisation, KNN, SVM, or PCA — and fits that scaler on train data only, or the validation score quietly lies.',
  },
  coreConcept: {
    headline: 'Scaling Changes Geometry, Not Information: OLS Predictions Stay, Everything Else Moves',
    explanation: 'Subtract a centre, divide by a spread. Order and shape survive; units vanish. Plain OLS compensates exactly (coefficient rescales, prediction identical). But gradient descent, penalties, and distances all read raw magnitudes — so for them, scale IS the model.',
    keyPillars: [
      {
        title: '1. Centre ÷ Spread, Three Flavours',
        description: 'Standard: (x - mean)/sigma. MinMax: (x - min)/(max - min) into [0, 1]. Robust: (x - median)/IQR, calm under outliers.',
      },
      {
        title: '2. OLS Predictions Invariant, Coefficients Not',
        description: 'Scale x by c and its OLS coefficient divides by c; fitted values unchanged. After standardising, coefficients compare per-1-sigma effects.',
      },
      {
        title: '3. Optimisation and Distance Need It',
        description: 'Unscaled loss bowls stretch ~10 million-to-1 here; gradient descent zigzags. Distances ignore small-unit features entirely.',
      },
      {
        title: '4. Fit on Train Only',
        description: 'Scaler statistics are learned parameters. Fitting on all data leaks test information into training and inflates validation.',
      },
    ],
  },
  interactiveType: 'regression-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Z-Scores, Conditioning, and the Leakage Rule',
    deepDive: '1. Standardisation: z = (x - mu)/sigma, feature by feature.\n• Worked data: age [22, 28, 35, 42, 50], income [30000, 45000, 60000, 85000, 120000]\n• mu = [35.4, 68000]; sigma = [9.912, 31717.503] (population, ddof=0 in sklearn)\n• Oldest, richest row: z = [1.473, 1.639] — about 1.5 sigma above average on both\n• Result: each column mean 0, population std 1; shape and order unchanged\n\n2. MinMax and Robust: same idea, different centre and spread.\n• MinMax: (x - min)/(max - min); rows land in [0, 1], extremes exactly 0 and 1\n• Robust: (x - median)/IQR; here centre [35, 60000], IQR [14, 40000]\n• One huge income stretches MinMax and crushes everyone else toward 0\n• Robust centre/spread barely move: median and IQR ignore the tail\n\n3. OLS invariance: predictions fixed, coefficients rescale.\n• Replace x by x/c: OLS coefficient multiplies by c, fitted values identical\n• Raw income coefficient looks tiny (per-rupee); age looks big (per-year)\n• Standardised: both are per-1-sigma effects, finally comparable in size\n• Intercept becomes predicted y at average feature values (all z = 0)\n\n4. Gradient descent: conditioning is the real prize.\n• Loss curvature scales with feature variance: income/age variance ratio here ~10.2 million\n• Bowl becomes a long narrow valley; one learning rate cannot suit both axes\n• Steps zigzag across the valley, crawl along it — slow or divergent\n• Standardised: variances all 1, bowl near-round, direct descent\n\n5. Distance and penalty models read raw scale.\n• Raw distance A(22, 30000) to B(50, 120000) = 90000.0; to C(24, 115000) = 85000.0\n• Age contributes almost nothing: sqrt(28^2 + 90000^2) is income alone\n• Standardised: A-B = 4.004, A-C = 2.687 — both features now vote\n• Ridge/Lasso preview: penalty sums coefficient squares; unscaled, cheap-to-grow coefficients escape punishment\n\n6. Leakage rule and when to skip scaling.\n• Split first; fit scaler on train; transform train AND test with train mu/sigma\n• Test z-scores can exceed train range — correct, not a bug\n• inverse_transform maps scaled values back to original units for reporting\n• Skip for trees (split order only) and plain OLS prediction; essential for GD, Ridge/Lasso, KNN, SVM, PCA\n\nSplit → fit scaler on train → transform train/test → train model → inverse-transform for reporting',
    bulletPoints: [
      'StandardScaler: z = (x - mu)/sigma with population sigma (ddof=0); columns end mean 0, std 1.',
      'MinMaxScaler: into [0, 1] on train range; one outlier compresses all ordinary values.',
      'RobustScaler: (x - median)/IQR; centre and spread resist outliers, output unbounded.',
      'OLS: scaling rescales coefficients inversely, predictions and R2 unchanged; standardised coefficients compare per-sigma effects.',
      'Gradient descent: variance ratio ~10.2 million here elongates the loss bowl; scaling rounds it.',
      'Fit on train only, transform test with train statistics; trees need no scaling, GD/penalty/distance models do.',
    ],
    equations: [
      'z = \\frac{x - \\mu}{\\sigma}, \\qquad \\mu = 35.4,\\ \\sigma = 9.912 \\ \\text{(age, population } \\sigma\\text{)}',
      'x_{\\text{minmax}} = \\frac{x - x_{\\min}}{x_{\\max} - x_{\\min}} \\in [0, 1], \\qquad x_{\\text{robust}} = \\frac{x - \\text{median}}{\\text{IQR}}',
      'x \\to x/c \\;\\Rightarrow\\; \\hat{\\beta} \\to c\\,\\hat{\\beta}, \\qquad \\hat{y} \\text{ unchanged (OLS invariance)}',
      '\\beta^{*}_{j} = \\beta_j \\, \\sigma_j \\quad \\text{(standardised coefficient = effect per 1-}\\sigma\\text{ increase)}',
      'd(A,B) = \\sqrt{(z_{A1}-z_{B1})^2 + (z_{A2}-z_{B2})^2} = 4.004 \\quad \\text{vs raw } 90000.0',
    ],
  },
  codeExamples: [
    {
      title: 'StandardScaler: Z-Scores With Population Sigma',
      description: 'Fit mu/sigma per feature, standardise age and income, verify mean 0 / std 1, invert.',
      language: 'python',
      code: `import numpy as np
from sklearn.preprocessing import StandardScaler

X = np.array([[22, 30000], [28, 45000], [35, 60000],
              [42, 85000], [50, 120000]], dtype=float)  # age, income

scaler = StandardScaler()
Z = scaler.fit_transform(X)          # fit on this data, then transform it
print("mean_ :", np.round(scaler.mean_, 1).tolist())       # mu per feature
print("scale_:", np.round(scaler.scale_, 3).tolist())  # population sigma (ddof=0)
print("Standardised rows:")
print(np.round(Z, 3))
print("Column means:", np.round(Z.mean(axis=0), 3))
print("Column stds :", np.round(Z.std(axis=0), 3))  # population std = 1
print("Back to original (row 1):", scaler.inverse_transform(Z[:1]).tolist())`,
      lineExplanations: [
        { line: 4, text: 'Five customers; columns are age (years) and income (rupees) — wildly different units.' },
        { line: 8, text: 'fit learns mu and sigma per column; transform applies z = (x - mu)/sigma.' },
        { line: 9, text: 'mean_ stores mu = [35.4, 68000], learned from the fitted data.' },
        { line: 10, text: 'scale_ is population sigma (ddof=0): [9.912, 31717.503]. Sample std would be larger.' },
        { line: 13, text: 'Standardised columns have mean exactly 0 by construction.' },
        { line: 14, text: 'Population std is exactly 1; np.std also defaults to ddof=0, so they agree.' },
        { line: 15, text: 'inverse_transform undoes z*sigma + mu, recovering [22, 30000] for reporting.' },
      ],
      output: `mean_ : [35.4, 68000.0]
scale_: [9.912, 31717.503]
Standardised rows:
[[-1.352 -1.198]
 [-0.747 -0.725]
 [-0.04  -0.252]
 [ 0.666  0.536]
 [ 1.473  1.639]]
Column means: [0. 0.]
Column stds : [1. 1.]
Back to original (row 1): [[22.0, 30000.0]]`,
    },
    {
      title: 'MinMax vs Robust: Bounds or Outlier Resistance',
      description: 'Same data into [0, 1] with MinMax; median/IQR scaling with RobustScaler.',
      language: 'python',
      code: `import numpy as np
from sklearn.preprocessing import MinMaxScaler, RobustScaler

X = np.array([[22, 30000], [28, 45000], [35, 60000],
              [42, 85000], [50, 120000]], dtype=float)

minmax = MinMaxScaler()
print("MinMax [0, 1]:")
print(np.round(minmax.fit_transform(X), 3))

robust = RobustScaler()
R = robust.fit_transform(X)
print("RobustScaler centre_ (median):", robust.center_.tolist())
print("RobustScaler scale_ (IQR)    :", robust.scale_.tolist())
print("Robust-scaled rows:")
print(np.round(R, 3))`,
      lineExplanations: [
        { line: 7, text: 'MinMaxScaler learns each column min and max.' },
        { line: 9, text: '(x - min)/(max - min): smallest row becomes [0, 0], largest [1, 1].' },
        { line: 11, text: 'RobustScaler centres on the median instead of the mean.' },
        { line: 13, text: 'center_ = [35, 60000]: the middle customer on both features.' },
        { line: 14, text: 'scale_ = IQR = [14, 40000]: middle-50% spread, outlier-resistant.' },
        { line: 16, text: 'Median row maps to [0, 0]; output is unbounded, unlike MinMax.' },
      ],
      output: `MinMax [0, 1]:
[[0.    0.   ]
 [0.214 0.167]
 [0.464  0.333]
 [0.714  0.611]
 [1.    1.   ]]
RobustScaler centre_ (median): [35.0, 60000.0]
RobustScaler scale_ (IQR)    : [14.0, 40000.0]
Robust-scaled rows:
[[-0.929 -0.75 ]
 [-0.5   -0.375]
 [ 0.     0.   ]
 [ 0.5    0.625]
 [ 1.071  1.5  ]]`,
    },
    {
      title: 'Distance Distortion: Income Drowns Age Until You Scale',
      description: 'Raw Euclidean distance is income alone; standardised distance lets both features vote.',
      language: 'python',
      code: `import numpy as np
from sklearn.preprocessing import StandardScaler

X = np.array([[22, 30000], [28, 45000], [35, 60000],
              [42, 85000], [50, 120000]], dtype=float)
A = np.array([22, 30000], dtype=float)    # query customer
B = np.array([50, 120000], dtype=float)   # far in age AND income
C = np.array([24, 115000], dtype=float)   # near in age, far in income

def dist(p, q):
    return round(float(np.linalg.norm(p - q)), 1)

print("Raw distances      A-B:", dist(A, B), " A-C:", dist(A, C))

scaler = StandardScaler().fit(X)
As, Bs, Cs = scaler.transform([A, B, C])
print("Standardised A:", np.round(As, 3))
print("Standardised B:", np.round(Bs, 3))
print("Standardised C:", np.round(Cs, 3))
print("Scaled distances   A-B:", round(float(np.linalg.norm(As - Bs)), 3),
      " A-C:", round(float(np.linalg.norm(As - Cs)), 3))`,
      lineExplanations: [
        { line: 6, text: 'Query customer A: youngest and lowest income.' },
        { line: 7, text: 'B differs by 28 years and Rs 90,000 — far on both features.' },
        { line: 8, text: 'C differs by only 2 years but Rs 85,000 — near in age, far in income.' },
        { line: 13, text: 'Raw: 90000.0 vs 85000.0. The 28-year gap adds almost nothing under the square root.' },
        { line: 15, text: 'Standardise all three with the dataset mu/sigma before measuring.' },
        { line: 19, text: 'Scaled: A-B = 4.004, A-C = 2.687 sigma-units — age finally counts.' },
      ],
      output: `Raw distances      A-B: 90000.0  A-C: 85000.0
Standardised A: [-1.352 -1.198]
Standardised B: [1.473 1.639]
Standardised C: [-1.15   1.482]
Scaled distances   A-B: 4.004  A-C: 2.687`,
    },
    {
      title: 'Fit on Train Only: The Leakage-Free Pipeline',
      description: 'Split first, fit scaler on train, transform test with train statistics; leaky version compared.',
      language: 'python',
      code: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X = np.array([[22, 30000], [28, 45000], [35, 60000],
              [42, 85000], [50, 120000]], dtype=float)
X_train, X_test = train_test_split(X, test_size=0.4, random_state=42)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)   # fit: TRAIN statistics only
X_test_s = scaler.transform(X_test)         # transform: reuse train mu/sigma
print("Train mean_ :", np.round(scaler.mean_, 1).tolist())
print("Train scale_:", np.round(scaler.scale_, 1).tolist())
print("Scaled test rows:")
print(np.round(X_test_s, 3))
print("Inverse check:", scaler.inverse_transform(X_test_s).tolist())

# The leak: fitting on ALL rows lets test data move mu and sigma
leaky = StandardScaler().fit(X)
print("Leaky mean_ :", np.round(leaky.mean_, 1).tolist())
print("Leaky test rows:")
print(np.round(leaky.transform(X_test), 3))`,
      lineExplanations: [
        { line: 7, text: 'Split BEFORE any fitting: 3 train rows, 2 test rows, reproducible seed.' },
        { line: 10, text: 'fit_transform on train only: mu/sigma come from train rows alone.' },
        { line: 11, text: 'transform on test reuses train mu/sigma — never refit on test.' },
        { line: 12, text: 'Train mu = [33.0, 58333.3], different from full-data mu. That is correct.' },
        { line: 15, text: 'Test z reaches 2.743: outside train range is fine, it signals a richer customer.' },
        { line: 17, text: 'inverse_transform with train statistics recovers the original test rows.' },
        { line: 20, text: 'Leaky fit on all X: test rows shifted mu to [35.4, 68000] — information leaked.' },
      ],
      output: `Train mean_ : [33.0, 58333.3]
Train scale_: [8.3, 22484.6]
Scaled test rows:
[[-0.603 -0.593]
 [ 2.052  2.743]]
Inverse check: [[28.0, 45000.0], [50.0, 120000.0]]
Leaky mean_ : [35.4, 68000.0]
Leaky test rows:
[[-0.747 -0.725]
 [ 1.473  1.639]]`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Fitting the scaler on the full dataset before the train/test split.',
      why: 'Test rows move mu/sigma, so training indirectly sees test distribution.',
      correction: 'Split first; fit on train; transform both with train statistics (or use a Pipeline).',
      wrongCode: 'X_s = StandardScaler().fit_transform(X)  # then split: leaked',
      correctCode: 'scaler.fit(X_train); scaler.transform(X_test)',
    },
    {
      mistake: 'Calling fit_transform separately on train and test.',
      why: 'Each set gets its own mu/sigma; same raw value maps to different z in each.',
      correction: 'fit_transform train once; plain transform for test and production data.',
      wrongCode: 'X_test_s = StandardScaler().fit_transform(X_test)',
      correctCode: 'X_test_s = scaler.transform(X_test)  # scaler fitted on train',
    },
    {
      mistake: 'Comparing raw OLS coefficients to rank feature importance: "age 14.3 beats income 0.033".',
      why: 'Units differ: per-year vs per-rupee effects are not comparable.',
      correction: 'Standardise first; compare per-1-sigma coefficients (here about 141 vs 1053).',
    },
    {
      mistake: 'Expecting scaling to improve plain OLS predictions or R2.',
      why: 'OLS compensates exactly: coefficient rescales, fitted values identical.',
      correction: 'Scale for optimisation, penalties, distances, comparability — not OLS accuracy.',
    },
    {
      mistake: 'Using MinMaxScaler on income with one Rs 5,00,000 outlier.',
      why: 'Range stretches; ordinary incomes compress into roughly [0, 0.19].',
      correction: 'Use RobustScaler (median/IQR) or clip/winsorise before MinMax.',
    },
    {
      mistake: 'Assuming StandardScaler output lies in [0, 1] or [-1, 1].',
      why: 'Confusing it with MinMax; z-scores are unbounded.',
      correction: 'z = 2.743 just means 2.743 sigma above train mean. Only MinMax bounds output.',
    },
    {
      mistake: 'Scaling the target y and then reporting predictions in scaled units.',
      why: 'Stakeholders read z-scores as rupees; errors look absurdly small.',
      correction: 'If y was scaled, inverse_transform predictions before metrics and reporting.',
    },
    {
      mistake: 'Skipping scaling for Ridge/Lasso because "it is still linear regression".',
      why: 'Penalty sums squared coefficients; large-unit features get tiny coefficients and escape shrinkage.',
      correction: 'Always standardise before penalised regression so the penalty treats features fairly.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Does this model read raw magnitudes, or only order and linear compensation?',
      context: 'Choosing preprocessing for OLS, a decision tree, KNN, and Ridge on the same data.',
      reasoning: 'Trees use split order; OLS compensates. KNN distances and Ridge penalties read magnitude directly.',
      ruleOfThumb: 'Distance, penalty, or gradient descent: scale. Trees and plain OLS prediction: optional.',
    },
    {
      question: 'Which scaler survives this feature distribution?',
      context: 'Income has a long right tail; age is roughly symmetric; a sensor must stay in [0, 1].',
      reasoning: 'Outliers wreck min/max and drag mean/sigma; median/IQR resist. Hard bounds demand MinMax.',
      ruleOfThumb: 'Outliers: Robust. Bounded input required: MinMax. Otherwise: Standard.',
    },
    {
      question: 'Where were these scaler statistics learned?',
      context: 'A notebook scales the full CSV, then splits, and validation looks suspiciously good.',
      reasoning: 'mu/sigma are learned parameters; learning them from test rows is leakage, however small.',
      ruleOfThumb: 'Anything fitted must be fitted inside the train fold — Pipeline enforces it.',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'Age has mu = 35.4 and sigma = 9.912. What is the z-score of age 50?',
      options: ['1.473', '14.6', '0.680', '5.045'],
      correctIndex: 0,
      explanation: 'z = (50 - 35.4)/9.912 = 14.6/9.912 = 1.473 sigma above the mean.',
    },
    {
      id: 'q2',
      question: 'sklearn StandardScaler scale_ uses which standard deviation?',
      options: [
        'Sample std, ddof=1',
        'Population std, ddof=0',
        'Median absolute deviation',
        'Range divided by 4',
      ],
      correctIndex: 1,
      explanation: 'StandardScaler divides by population sigma (ddof=0), unlike pandas .std() default ddof=1.',
    },
    {
      id: 'q3',
      question: 'You standardise all features and refit plain OLS. What happens to predictions?',
      options: [
        'They improve because features are balanced.',
        'They worsen because units are lost.',
        'They are identical; only coefficients and intercept change.',
        'Only the intercept changes.',
      ],
      correctIndex: 2,
      explanation: 'OLS invariance: scaling x rescales its coefficient inversely, fitted values unchanged.',
    },
    {
      id: 'q4',
      question: 'Raw coefficients: age 14.26 per year, income 0.033 per rupee. After standardising: age 141, income 1053. Best conclusion?',
      options: [
        'Age matters more; 14.26 > 0.033.',
        'Per 1-sigma increase, income has the larger effect.',
        'Income is irrelevant because 0.033 is near zero.',
        'Coefficients can never be compared.',
      ],
      correctIndex: 1,
      explanation: 'Standardised coefficients are per-sigma effects: 1053 vs 141, so income dominates.',
    },
    {
      id: 'q5',
      question: 'Why does gradient descent struggle on raw age + income?',
      options: [
        'Income values overflow float64.',
        'Loss curvature differs by variance ratio (~10 million), elongating the bowl; steps zigzag.',
        'Age is discrete, so gradients are zero.',
        'Gradient descent requires [0, 1] inputs.',
      ],
      correctIndex: 1,
      explanation: 'One learning rate cannot suit both axes; scaling equalises variance and rounds the bowl.',
    },
    {
      id: 'q6',
      question: 'Raw distances from A: to B = 90000.0, to C = 85000.0, though C is 2 years away and B is 28. The problem is:',
      options: [
        'Euclidean distance is always wrong.',
        'Income units dominate; age contributes almost nothing to raw distance.',
        'A is an outlier and should be dropped.',
        'Distances must be computed in log space.',
      ],
      correctIndex: 1,
      explanation: 'sqrt(28^2 + 90000^2) is income alone. Standardised: A-B 4.004, A-C 2.687.',
    },
    {
      id: 'q7',
      question: 'Correct order for scaler + train/test split?',
      options: [
        'Scale all data, then split.',
        'Split, fit scaler on train, transform train and test with train statistics.',
        'Split, fit separate scalers on train and test.',
        'Fit scaler on test so it matches deployment.',
      ],
      correctIndex: 1,
      explanation: 'Scaler statistics are learned parameters; learning them from test rows is leakage.',
    },
    {
      id: 'q8',
      question: 'Income gains one Rs 5,00,000 outlier. Which scaler keeps ordinary incomes spread out?',
      options: ['MinMaxScaler', 'StandardScaler', 'RobustScaler', 'None; drop the column'],
      correctIndex: 2,
      explanation: 'Median/IQR barely move; MinMax compresses ordinary values toward 0, mean/sigma also shift.',
    },
    {
      id: 'q9',
      question: 'A test row standardises to z = 2.743 using train statistics. This means:',
      options: [
        'A bug: z must stay within [-1, 1].',
        'The scaler must be refit including test data.',
        'The value is 2.743 train-sigmas above train mean — valid and informative.',
        'The row should be clipped to 1.',
      ],
      correctIndex: 2,
      explanation: 'Z-scores are unbounded; exceeding train range correctly flags an unusual test row.',
    },
    {
      id: 'q10',
      question: 'Which model least needs feature scaling?',
      options: [
        'KNN regressor',
        'Ridge regression',
        'Decision tree / random forest',
        'SVM with RBF kernel',
      ],
      correctIndex: 2,
      explanation: 'Trees split on order/thresholds, invariant to monotone rescaling. Others read magnitude.',
    },
  ],
  summary: {
    takeaways: [
      'Standardise: z = (x - mu)/sigma, population sigma (ddof=0); columns mean 0, std 1.',
      'MinMax bounds to [0, 1] but outliers compress; Robust (median/IQR) resists outliers.',
      'Plain OLS predictions are scale-invariant; coefficients rescale inversely.',
      'Standardised coefficients compare per-1-sigma effects — the honest importance ranking.',
      'Gradient descent needs scaling: variance ratios elongate the loss bowl, steps zigzag.',
      'Distance/penalty models (KNN, SVM, Ridge/Lasso, PCA) read raw magnitude: scale first.',
      'Fit scaler on train only; transform test with train mu/sigma; inverse-transform to report.',
      'Trees do not need scaling; test z beyond train range is information, not an error.',
    ],
    nextUpText:
      '5.4 Model Training & Overfitting Checks — With features on a fair scale, train properly: train/validation/test discipline, learning curves, residual checks, and spotting overfitting before it reaches production.',
  },
  prevTopic: {
    slug: 'multiple-linear-regression',
    title: '5.2 Multiple Linear Regression & Matrix Form',
  },
  nextTopic: {
    slug: 'model-training-and-overfitting',
    title: '5.4 Model Training & Overfitting Checks',
  },
};
