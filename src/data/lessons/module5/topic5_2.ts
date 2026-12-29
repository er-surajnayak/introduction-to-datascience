import { LessonContent } from '@/types/lesson';

export const topic5_2: LessonContent = {
  id: 'm5-t2',
  topicNumber: '5.2',
  slug: 'multiple-linear-regression',
  moduleId: 'module-5',
  title: 'Multiple Linear Regression & Matrix Form',
  subtitle: 'Many features, one plane: partial coefficients, the design matrix, and the normal equation',
  estimatedMinutes: 50,
  difficulty: 'Advanced',
  tags: [
    'Multiple Linear Regression',
    'Partial Coefficients',
    'Design Matrix',
    'Normal Equation',
    'OLS',
    'Multicollinearity',
    'VIF',
    'Adjusted R²',
    'Hat Matrix',
    'Dummy Variables',
    'Singular Matrix',
    'Gradient Descent',
  ],
  objectives: [
    'Write ŷ = β0 + β1x1 + β2x2 and interpret each β as a partial effect, holding others fixed.',
    'Build the design matrix X (n×p) with a ones column; compute predictions as ŷ = Xβ.',
    'Derive and apply the normal equation β = (XᵀX)⁻¹Xᵀy; state when the inverse fails.',
    'Diagnose multicollinearity with correlation and VIF = 1/(1 − Rj²); separate prediction from interpretation.',
    'Use adjusted R² to penalise useless features; preview dummy/one-hot encoding for categories.',
    'Choose between closed-form OLS and gradient descent as the number of features p grows.',
  ],
  hook: {
    title: 'Two Study Habits, One Marks Sheet: Who Deserves the Credit?',
    story: 'Six students studied 1–6 hours, took 0–3 practice tests, and scored 52–76 marks. Hours and practice rise together (r = 0.971), so simple regression would credit hours with everything. Multiple regression splits the credit: ŷ = 46.909 + 4.500·hours + 0.705·practice, R² = 0.9975 — yet that split is fragile precisely because the two habits move together (VIF = 17.50).',
    analogy: 'A mixing desk with two sliders feeding one speaker. Each coefficient is one slider’s effect with the other slider taped in place — “holding fixed” is the tape.',
    realWorldImpact: 'House prices from area + rooms + age, demand from price + ads + season: real targets have many drivers. Matrix form is how every library fits them all at once.',
  },
  coreConcept: {
    headline: 'A Line Becomes a Plane; Algebra Becomes Matrices',
    explanation: 'With two features the fitted line becomes a tilted plane: ŷ = β0 + β1x1 + β2x2. Each βj is a partial effect — the change in ŷ per unit of xj with every other feature held fixed. Stacking all rows gives the design matrix X, and minimising squared error for all coefficients at once gives the normal equation β = (XᵀX)⁻¹Xᵀy.',
    keyPillars: [
      {
        title: '1. Partial Coefficients: Holding Others Fixed',
        description: 'β1 = +4.5 means +1 study hour at the same practice-test count predicts +4.5 marks. It is not the raw hours–marks slope, which also absorbs practice.',
      },
      {
        title: '2. The Design Matrix X (n × p)',
        description: 'One row per observation, one column per coefficient, first column all ones for the intercept. Predictions for everyone at once: ŷ = Xβ.',
      },
      {
        title: '3. Normal Equation: β = (XᵀX)⁻¹Xᵀy',
        description: 'Setting the gradient of squared error to zero gives XᵀXβ = Xᵀy. Solve it and you have the exact OLS optimum — if XᵀX is invertible.',
      },
      {
        title: '4. Multicollinearity Breaks Credit, Not Prediction',
        description: 'Correlated features (VIF > 10) make individual βs unstable and hard to interpret, even while ŷ and R² stay excellent. Judge the two goals separately.',
      },
    ],
  },
  interactiveType: 'regression-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: From a Plane to the Normal Equation',
    deepDive: '1. The model: a plane through feature space.\n• Formula: ŷ = β0 + β1x1 + β2x2 (here: 46.909 + 4.500·hours + 0.705·practice)\n• β0: predicted marks at hours = 0, practice = 0 — often an extrapolation, not a real student\n• β1, β2: partial effects, each holding the other feature fixed\n• One feature = line, two = plane, p features = hyperplane; same algebra throughout\n\n2. Partial vs simple: why coefficients shrink when features overlap.\n• Simple regression of marks on hours alone credits hours with practice’s help too\n• Multiple regression asks: among students with equal practice, what does an extra hour add?\n• Answer here: +4.5 marks/hour at fixed practice; +0.705 marks/test at fixed hours\n• “Holding fixed” is a comparison in the model, not a controlled experiment — no causation by itself\n\n3. Design matrix: every observation, one grid.\n• X is n × p: n = 6 students (rows), p = 3 coefficients (columns: 1, hours, practice)\n• Ones column: multiplies β0 in every row, so the intercept fits the same machinery\n• ŷ = Xβ: row i dot β = that student’s prediction; residuals e = y − ŷ\n• Dimensions check: (6×3)(3×1) = (6×1) predictions; XᵀX is (3×3), Xᵀy is (3×1)\n\n4. Normal equation: OLS in one solve.\n• Minimise ||y − Xβ||²; gradient −2Xᵀ(y − Xβ) = 0 gives XᵀXβ = Xᵀy\n• Solution: β = (XᵀX)⁻¹Xᵀy, provided the inverse exists\n• Here XᵀX = [[6, 21, 10], [21, 91, 46], [10, 46, 24]], Xᵀy = [383, 1427, 693]\n• Result: β = [46.909, 4.500, 0.705], R² = 0.9975, adjusted R² = 0.9958\n• Hat matrix (intuition): ŷ = Hy with H = X(XᵀX)⁻¹Xᵀ — H “puts the hat on” y, projecting it onto the column space of X\n\n5. When the inverse fails: singular XᵀX.\n• Duplicate or exact linear-combination columns (x2 = 2·x1, or all dummies + intercept) → det(XᵀX) = 0\n• Infinitely many β give identical ŷ; credit between the twins is unknowable\n• Fixes: drop a redundant column, or regularise (Ridge preview, later topics)\n• Near-duplicates are the soft version: inverse exists but βs swing wildly — multicollinearity\n\n6. Multicollinearity and VIF: measuring the overlap.\n• Regress feature j on all other features → Rj²; VIFj = 1/(1 − Rj²)\n• Two features: Rj² = r². Here r = 0.971, r² = 0.9429, VIF = 17.50 for both\n• Rules of thumb: VIF > 5 investigate, > 10 severe; coefficient variance inflates ×VIF\n• Predictions inside the data pattern stay fine; individual βs and extrapolation do not\n• Options: drop/merge a feature, collect more varied data, or regularise — preview only\n\n7. Adjusted R² and dummy variables.\n• R² never falls when adding features, even random ones; adjusted R² charges rent per feature\n• Adjusted R² = 1 − (1 − R²)(n − 1)/(n − p − 1); here 0.9958 vs R² 0.9975 (p = 2 features)\n• Categories enter as dummy/one-hot columns (0/1): β = difference vs the dropped reference category\n• Keep k − 1 dummies for k categories plus intercept, or XᵀX goes singular (dummy trap)\n\n8. Closed form vs gradient descent as p grows.\n• Normal equation inverts a p×p matrix: cost grows ~p³, memory ~p² — fine for p in the hundreds\n• Gradient descent costs ~n·p per step and scales to huge p, but needs iterations + tuning (5.4)\n• sklearn LinearRegression solves OLS directly (SVD-based, stabler than explicit inverse)\n• Rule: small/medium p → closed form; very large p or streaming → gradient descent\n\nFeatures → design matrix X (ones column) → XᵀX and Xᵀy → invert/solve → β → ŷ = Xβ → check VIF + adjusted R²',
    bulletPoints: [
      'Model: ŷ = β0 + β1x1 + β2x2; each βj is a partial effect holding all other features fixed.',
      'Here ŷ = 46.909 + 4.500·hours + 0.705·practice; R² = 0.9975, adjusted R² = 0.9958.',
      'Design matrix X is n×p (6×3) with a ones column; ŷ = Xβ gives all predictions at once.',
      'Normal equation β = (XᵀX)⁻¹Xᵀy from gradient = 0; fails when XᵀX is singular (duplicate/combination columns).',
      'Multicollinearity: VIF = 1/(1 − Rj²); here r = 0.971 → VIF = 17.50 (> 10 severe) yet R² = 0.9975.',
      'Adjusted R² penalises extra features; categories use k − 1 dummy columns vs a reference.',
      'OLS closed form ~p³ vs gradient descent ~n·p per step: switch as p gets very large.',
    ],
    equations: [
      '\\hat{y} = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2, \\qquad \\hat{\\mathbf{y}} = X\\boldsymbol{\\beta}',
      'X = \\begin{bmatrix} 1 & x_{11} & x_{12} \\\\ \\vdots & \\vdots & \\vdots \\\\ 1 & x_{n1} & x_{n2} \\end{bmatrix} \\in \\mathbb{R}^{n \\times p}',
      '\\boldsymbol{\\beta} = (X^{\\top}X)^{-1}X^{\\top}\\mathbf{y} \\qquad \\text{(normal equation)}',
      '\\hat{\\mathbf{y}} = H\\mathbf{y}, \\qquad H = X(X^{\\top}X)^{-1}X^{\\top} \\quad \\text{(hat matrix)}',
      '\\text{VIF}_j = \\frac{1}{1 - R_j^2}, \\qquad R^2_{\\text{adj}} = 1 - (1 - R^2)\\frac{n-1}{n-p-1}',
    ],
  },
  codeExamples: [
    {
      title: 'NumPy Normal Equation: Building X and Solving β = (XᵀX)⁻¹Xᵀy',
      description: 'Design matrix with ones column, XᵀX, Xᵀy, exact β, predictions, R² and adjusted R².',
      language: 'python',
      code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6], dtype=float)
practice = np.array([0, 1, 1, 2, 3, 3], dtype=float)
marks = np.array([52, 56, 61, 66, 72, 76], dtype=float)

X = np.column_stack([np.ones(len(hours)), hours, practice])
print("X shape (n x p):", X.shape)

XtX = X.T @ X
Xty = X.T @ marks
print("X^T X:\\n", XtX)
print("X^T y:", Xty)

beta = np.linalg.inv(XtX) @ Xty
print("beta [intercept, hours, practice]:", np.round(beta, 3))

pred = X @ beta
ss_res = np.sum((marks - pred) ** 2)
ss_tot = np.sum((marks - marks.mean()) ** 2)
r2 = 1 - ss_res / ss_tot
adj_r2 = 1 - (1 - r2) * (len(marks) - 1) / (len(marks) - 2 - 1)
print("Predictions:", np.round(pred, 3))
print(f"R^2 = {r2:.4f}, adjusted R^2 = {adj_r2:.4f}")`,
      lineExplanations: [
        { line: 3, text: 'Feature x1: study hours for the six students.' },
        { line: 4, text: 'Feature x2: practice tests taken — note it rises with hours (the multicollinearity seed).' },
        { line: 7, text: 'Design matrix X (6×3): ones column for β0, then hours, then practice.' },
        { line: 10, text: 'XᵀX (3×3) summarises feature overlaps; off-diagonals grow when features move together.' },
        { line: 11, text: 'Xᵀy (3×1) summarises each column’s alignment with marks.' },
        { line: 15, text: 'Normal equation: β = (XᵀX)⁻¹Xᵀy — the exact OLS optimum in one solve.' },
        { line: 18, text: 'ŷ = Xβ: every row dotted with β gives all six predictions at once.' },
        { line: 22, text: 'Adjusted R² charges for the 2 features: 0.9958, slightly below R² = 0.9975.' },
      ],
      output: `X shape (n x p): (6, 3)
X^T X:
 [[ 6. 21. 10.]
 [21. 91. 46.]
 [10. 46. 24.]]
X^T y: [ 383. 1427.  693.]
beta [intercept, hours, practice]: [46.909  4.5    0.705]
Predictions: [51.409 56.614 61.114 66.318 71.523 76.023]
R^2 = 0.9975, adjusted R^2 = 0.9958`,
    },
    {
      title: 'scikit-learn LinearRegression: Same Answer, Partial-Effect Reading',
      description: 'sklearn adds the intercept itself; coef_ matches the normal equation exactly.',
      language: 'python',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1, 0], [2, 1], [3, 1], [4, 2], [5, 3], [6, 3]], dtype=float)
y = np.array([52, 56, 61, 66, 72, 76], dtype=float)

model = LinearRegression()  # adds the intercept column for you
model.fit(X, y)

print(f"Intercept: {model.intercept_:.3f}")
print("Coefficients [hours, practice]:", np.round(model.coef_, 3))
print(f"R^2: {model.score(X, y):.4f}")

# Partial effect: +1 hour, practice tests held fixed
print("Effect of +1 hour (practice fixed):", round(model.coef_[0], 3), "marks")`,
      lineExplanations: [
        { line: 4, text: 'Feature matrix WITHOUT a ones column — sklearn handles the intercept separately.' },
        { line: 7, text: 'LinearRegression solves OLS directly (SVD-based), stabler than explicitly inverting XᵀX.' },
        { line: 8, text: 'fit() finds the β minimising squared residuals — the same optimum as the normal equation.' },
        { line: 11, text: 'coef_ = [4.500, 0.705]: partial effects, each holding the other feature fixed.' },
        { line: 15, text: 'Reading β1 correctly: +1 study hour at fixed practice tests → +4.5 predicted marks.' },
      ],
      output: `Intercept: 46.909
Coefficients [hours, practice]: [4.5   0.705]
R^2: 0.9975
Effect of +1 hour (practice fixed): 4.5 marks`,
    },
    {
      title: 'Multicollinearity Check: Correlation and VIF',
      description: 'r = 0.971 between features gives VIF = 17.50 — severe, despite R² = 0.9975.',
      language: 'python',
      code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6], dtype=float)
practice = np.array([0, 1, 1, 2, 3, 3], dtype=float)

r = np.corrcoef(hours, practice)[0, 1]
r2_j = r ** 2  # with 2 features, regressing one on the other gives R_j^2 = r^2
vif = 1 / (1 - r2_j)

print(f"corr(hours, practice) = {r:.3f}")
print(f"R_j^2 = {r2_j:.4f}")
print(f"VIF = 1/(1-R_j^2) = {vif:.2f}")
print("VIF > 10: severe multicollinearity")`,
      lineExplanations: [
        { line: 6, text: 'Feature–feature correlation: hours and practice move almost in lockstep (r = 0.971).' },
        { line: 7, text: 'VIF needs Rj² from regressing feature j on the others; with two features that is just r².' },
        { line: 8, text: 'VIF = 1/(1 − Rj²): as Rj² → 1 the denominator collapses and VIF explodes.' },
        { line: 12, text: 'VIF = 17.50 for both features: coefficient variance is inflated ~17.5× vs uncorrelated features.' },
      ],
      output: `corr(hours, practice) = 0.971
R_j^2 = 0.9429
VIF = 1/(1-R_j^2) = 17.50
VIF > 10: severe multicollinearity`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Reading β1 = 4.5 as “each extra hour causes +4.5 marks” with no qualification.',
      why: 'β is a partial association inside this model and data; confounders and the hours–practice overlap remain.',
      correction: 'Say: “+1 hour at fixed practice predicts +4.5 marks in this model.” Causation needs design, not regression alone.',
    },
    {
      mistake: 'Forgetting the ones column when solving manually, then wondering why β has no intercept.',
      why: 'Without a ones column the plane is forced through the origin: ŷ = 0 when all features are 0.',
      correction: 'Build X with np.column_stack([np.ones(n), ...]); in sklearn, leave fit_intercept=True instead.',
      wrongCode: 'X = np.column_stack([hours, practice])  # no intercept column',
      correctCode: 'X = np.column_stack([np.ones(len(hours)), hours, practice])',
    },
    {
      mistake: 'Adding a ones column AND using sklearn LinearRegression, double-counting the intercept.',
      why: 'sklearn already fits intercept_; your ones column becomes a redundant feature collinear with it.',
      correction: 'Manual normal equation → include ones. sklearn → pass raw features only.',
    },
    {
      mistake: 'Including all k dummy columns plus an intercept for a k-category feature (dummy trap).',
      why: 'The dummies sum to the ones column, so XᵀX is singular and (XᵀX)⁻¹ does not exist.',
      correction: 'Drop one reference category (k − 1 dummies); each β is then vs that reference.',
    },
    {
      mistake: 'Trusting individual coefficients because R² = 0.9975, ignoring VIF = 17.50.',
      why: 'Multicollinearity inflates coefficient variance; βs can swing or flip sign on new data.',
      correction: 'Check VIF before interpreting βs. High VIF + high R² = good predictions, unreliable credit split.',
    },
    {
      mistake: 'Adding features because R² keeps rising, never checking adjusted R².',
      why: 'R² mechanically never falls in-sample, even for random noise features.',
      correction: 'Compare adjusted R² (or cross-validated score); keep a feature only if it earns its rent.',
    },
    {
      mistake: 'Explicitly inverting XᵀX on large or ill-conditioned data and getting numerical garbage.',
      why: 'Forming XᵀX squares the condition number; near-singular matrices amplify rounding error.',
      correction: 'Prefer np.linalg.solve / lstsq or sklearn (SVD/QR-based) over inv(XᵀX) in production code.',
      wrongCode: 'beta = np.linalg.inv(X.T @ X) @ X.T @ y  # fragile when ill-conditioned',
      correctCode: 'beta, *_ = np.linalg.lstsq(X, y, rcond=None)  # SVD-based, stable',
    },
    {
      mistake: 'Extrapolating the plane far outside the data pattern, e.g. hours = 6 with practice = 0.',
      why: 'That corner never occurs in training (features move together); the plane there is unconstrained guesswork.',
      correction: 'Predict within the observed feature pattern; flag out-of-pattern combinations, especially under multicollinearity.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'A coefficient looks surprisingly small or negative. What do you check before believing it?',
      context: 'Practice tests get β2 = 0.705 despite strongly predicting marks alone.',
      reasoning: 'Overlapping features split credit; the partial effect is what remains after the partner explains its share.',
      ruleOfThumb: 'Small partial β + high feature correlation = shared credit, not “feature doesn’t matter”. Check VIF.',
    },
    {
      question: 'Prediction or interpretation: which job is this model doing?',
      context: 'R² = 0.9975 but VIF = 17.50 on both features.',
      reasoning: 'ŷ inside the data pattern is trustworthy; the individual β story is not. The fix depends on the job.',
      ruleOfThumb: 'Forecasting → keep both, validate ŷ. Explaining → drop/merge/regularise until VIF is tame.',
    },
    {
      question: 'Closed form or gradient descent for this dataset?',
      context: 'Choosing a solver as features grow from 2 to 200,000.',
      reasoning: 'Normal equation cost ~p³ and memory ~p²; gradient descent ~n·p per step but many steps.',
      ruleOfThumb: 'p in hundreds/thousands → closed form. Huge p or streaming data → gradient descent (5.4).',
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: 'In ŷ = 46.909 + 4.500·hours + 0.705·practice, what does β1 = 4.500 mean?',
      options: [
        'Each extra hour causes exactly 4.5 more marks for every student.',
        'Holding practice tests fixed, +1 study hour predicts +4.5 marks.',
        'Hours explain 4.5 times more variance than practice.',
        'A student studying 4.5 hours scores the average mark.',
      ],
      correctIndex: 1,
      explanation: 'β1 is a partial effect: change in ŷ per unit x1 with x2 held fixed. No causal guarantee.',
    },
    {
      id: 'q2',
      question: 'For n = 6 students and coefficients β0, β1, β2, what are the dimensions of X, XᵀX, and Xᵀy?',
      options: [
        'X: 3×6, XᵀX: 6×6, Xᵀy: 6×1',
        'X: 6×3, XᵀX: 3×3, Xᵀy: 3×1',
        'X: 6×3, XᵀX: 6×6, Xᵀy: 3×1',
        'X: 6×2, XᵀX: 2×2, Xᵀy: 2×1',
      ],
      correctIndex: 1,
      explanation: 'X is n×p = 6×3 (ones column included); XᵀX is p×p = 3×3; Xᵀy is p×1 = 3×1.',
    },
    {
      id: 'q3',
      question: 'Why does the design matrix include a column of ones?',
      options: [
        'To make X square so it can be inverted.',
        'So β0 (intercept) is fitted by the same matrix machinery: each row gets 1·β0.',
        'To standardise the features.',
        'To remove multicollinearity.',
      ],
      correctIndex: 1,
      explanation: 'The ones column multiplies β0 in every row, letting ŷ = Xβ include the intercept.',
    },
    {
      id: 'q4',
      question: 'The normal equation β = (XᵀX)⁻¹Xᵀy fails when…',
      options: [
        'R² is below 0.5.',
        'n is larger than p.',
        'XᵀX is singular — e.g. one column is an exact duplicate/combination of others.',
        'Features have different units.',
      ],
      correctIndex: 2,
      explanation: 'Singular XᵀX (det = 0) has no inverse; infinitely many β give the same ŷ.',
    },
    {
      id: 'q5',
      question: 'Using ŷ = 46.909 + 4.500·hours + 0.705·practice, predict marks for hours = 4, practice = 2.',
      options: [
        '64.909',
        '66.318',
        '71.523',
        '61.114',
      ],
      correctIndex: 1,
      explanation: '46.909 + 4.5×4 + 0.705×2 = 46.909 + 18 + 1.409 = 66.318 (student 4’s fitted value).',
    },
    {
      id: 'q6',
      question: 'Two features correlate at r = 0.971. What is each feature’s VIF?',
      options: [
        '1.03',
        '2.94',
        '17.50',
        '0.97',
      ],
      correctIndex: 2,
      explanation: 'VIF = 1/(1 − r²) = 1/(1 − 0.9429) = 17.50 — severe multicollinearity (> 10).',
    },
    {
      id: 'q7',
      question: 'A model has R² = 0.9975 and VIF = 17.50. Which conclusion is safest?',
      options: [
        'The model is useless; delete it.',
        'Predictions within the data pattern can be excellent, but individual coefficients are unstable.',
        'Both coefficients are precisely estimated because R² is high.',
        'One feature must be causing the other.',
      ],
      correctIndex: 1,
      explanation: 'Multicollinearity inflates coefficient variance, not necessarily prediction error inside the pattern.',
    },
    {
      id: 'q8',
      question: 'Why report adjusted R² alongside R² when adding features?',
      options: [
        'Adjusted R² is always higher and looks better.',
        'R² never falls in-sample when features are added; adjusted R² penalises each extra feature.',
        'Adjusted R² removes multicollinearity.',
        'Adjusted R² works only for categorical features.',
      ],
      correctIndex: 1,
      explanation: 'Here adjusted R² = 0.9958 < R² = 0.9975, charging rent for the 2 features.',
    },
    {
      id: 'q9',
      question: 'A “hostel block” feature has 4 categories. With an intercept in the model, how many dummy columns should you add?',
      options: [
        '4',
        '3, with the dropped category as reference',
        '1, coded 1–4',
        '0; categories cannot enter regression',
      ],
      correctIndex: 1,
      explanation: 'k − 1 = 3 dummies; all 4 plus intercept sum to the ones column → singular XᵀX (dummy trap).',
    },
    {
      id: 'q10',
      question: 'As p grows to hundreds of thousands of features, why switch from the normal equation to gradient descent?',
      options: [
        'Gradient descent always finds a better optimum than OLS.',
        'Inverting a p×p matrix costs ~p³ time and ~p² memory; gradient steps cost ~n·p each.',
        'The normal equation only works for exactly 2 features.',
        'Gradient descent removes the need for an intercept.',
      ],
      correctIndex: 1,
      explanation: 'Closed-form cost explodes with p; iterative gradient descent scales to very large p (Topic 5.4).',
    },
  ],
  summary: {
    takeaways: [
      'ŷ = β0 + β1x1 + β2x2 is a plane; each βj is a partial effect holding other features fixed.',
      'Worked fit: ŷ = 46.909 + 4.500·hours + 0.705·practice, R² = 0.9975, adjusted R² = 0.9958.',
      'Design matrix X is n×p with a ones column; ŷ = Xβ predicts everyone at once.',
      'Normal equation β = (XᵀX)⁻¹Xᵀy: exact OLS optimum, when XᵀX is invertible.',
      'Singular XᵀX (duplicate/combination columns, dummy trap) → no unique β; drop or regularise.',
      'VIF = 1/(1 − Rj²): here 17.50 (> 10 severe) — βs unstable even though predictions shine.',
      'Adjusted R² charges rent per feature; categories enter as k − 1 dummies vs a reference.',
      'Closed form ~p³ vs gradient descent ~n·p/step: solver choice follows p.',
    ],
    nextUpText:
      '5.3 Feature Scaling & Standardization — Coefficients and gradient descent both depend on feature units. Next: why a feature measured in rupees bullies one measured in hours, and how standardization and min–max scaling put every feature on a fair footing before fitting.',
  },
  prevTopic: {
    slug: 'linear-regression-theory-and-loss',
    title: '5.1 Linear Regression Theory & Loss',
  },
  nextTopic: {
    slug: 'feature-scaling-and-standardization',
    title: '5.3 Feature Scaling & Standardization',
  },
};
