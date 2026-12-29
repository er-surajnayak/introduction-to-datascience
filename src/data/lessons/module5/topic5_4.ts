import { LessonContent } from '@/types/lesson';

export const topic5_4: LessonContent = {
  id: 'm5-t4',
  topicNumber: '5.4',
  slug: 'model-training-and-overfitting',
  moduleId: 'module-5',
  title: 'Model Training & Overfitting Checks',
  subtitle: 'Train/Test Splits, Bias–Variance Tradeoff, K-Fold Cross-Validation, Data Leakage, Learning Curves, and Ridge Regularization',
  estimatedMinutes: 45,
  difficulty: 'Advanced',
  tags: [
    'Overfitting',
    'Underfitting',
    'Bias-Variance Tradeoff',
    'Train-Test Split',
    'Cross-Validation',
    'K-Fold CV',
    'Data Leakage',
    'Learning Curves',
    'Ridge Regression',
    'Regularization',
  ],
  objectives: [
    'Partition data into train and held-out test sets without leakage.',
    'Diagnose underfitting (high bias) vs. overfitting (high variance) from error curves.',
    'Decompose expected test error into Bias², Variance, and irreducible noise σ².',
    'Run K-fold cross-validation to select model complexity reliably.',
    'Use learning curves to judge whether more data or richer features will help.',
    'Apply Ridge (L2) regularization inside a Pipeline to shrink extreme weights.',
  ],
  hook: {
    title: 'The Student Who Memorized Every Mock Paper — and Failed the Final Exam',
    story:
      'A degree-9 polynomial fit to 28 noisy training points scored a dazzling train RMSE of 0.869 — beating the true quadratic model (0.975)! On unseen test points, however, degree-9 error exploded to 1.963 (nearly double the quadratic model’s 1.001). Just like memorizing exact answers to past exams without grasping the concept, overfitting wins on the training set and crashes on reality.',
    analogy:
      'Think of drawing a curve through chalk dots on a board: a stiff wooden ruler misses a real bend (underfitting, high bias). A wet noodle bends through every smudge of dust (overfitting, high variance). Good engineering uses a flexible spline that captures the curve and ignores the dust.',
    realWorldImpact:
      'Every production ML system — fraud detection, hospital readmission risk, house pricing, and demand forecasting — relies on held-out validation, cross-validation, and regularization to survive contact with unseen users.',
  },
  coreConcept: {
    headline: 'A Model Is Judged Only by How Well It Predicts Data It Has Never Seen',
    explanation:
      'Training error always falls as you add flexibility (degree, features, parameters). Test error forms a U-shape: it drops as bias shrinks, hits a sweet spot, then climbs as variance explodes. Honest model selection uses K-fold cross-validation inside the training split, prevents preprocessing leakage with Pipelines, and tames excess variance with regularization.',
    keyPillars: [
      {
        title: '1. Lock the Test Set Early',
        description: 'Split first, tune with CV inside train, and touch the test set exactly once at the end.',
      },
      {
        title: '2. Bias–Variance Tradeoff',
        description: 'Simple models underfit (high bias); complex models overfit (high variance). Both raise test error.',
      },
      {
        title: '3. K-Fold Cross-Validation',
        description: 'Rotate the held-out fold K times and average errors to avoid trusting one lucky split.',
      },
      {
        title: '4. Regularization & Pipelines',
        description: 'Ridge (L2) penalizes large weights ‖w‖₂². Wrap scalers inside Pipelines to stop data leakage.',
      },
    ],
  },
  interactiveType: 'modelling-lab',
  technicalExplanation: {
    title: 'Error Decomposition, K-Fold CV, and L2 Regularization',
    deepDive:
      '1. Bias–Variance Decomposition:\n• E[(y − f̂(x))²] = Bias(f̂(x))² + Var(f̂(x)) + σ²\n• Even the oracle true function cannot beat irreducible noise σ².\n\n2. Generalization Gap:\n• Gap = Test RMSE − Train RMSE. Small gap + low error = sweet spot.\n• Huge gap with tiny train error = overfitting (high variance).\n\n3. Ridge (L2) Objective:\n• Minimise Σ(yᵢ − ŷᵢ)² + α·Σwⱼ² (intercept excluded from penalty).\n• Larger α shrinks weights smoothly toward zero, trading slight bias for major variance reduction.',
    bulletPoints: [
      'Train/test split: 80/20 or 70/30 is standard for medium tabular datasets.',
      'K-fold CV: K = 5 or K = 10 balances variance and compute cost.',
      'Data leakage: Never fit StandardScaler or SimpleImputer before splitting.',
      'Learning curves: Wide closing gap → add data; high plateau together → add features.',
      'Regularization requires scaled features so penalty α treats every column fairly.',
    ],
    equations: [
      'E[(y - \\hat{f}(x))^2] = \\text{Bias}(\\hat{f}(x))^2 + \\text{Var}(\\hat{f}(x)) + \\sigma^2',
      '\\text{CV}_{K} = \\frac{1}{K} \\sum_{k=1}^{K} \\text{RMSE}_k',
      'J_{\\text{Ridge}}(\\mathbf{w}) = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2 + \\alpha \\sum_{j=1}^{p} w_j^2',
    ],
  },
  codeExamples: [
    {
      title: 'Train/Test Split & Polynomial Overfitting Sweep',
      description: 'Compare train vs. held-out test RMSE across degrees 1, 2, 5, and 9.',
      language: 'python',
      code: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.metrics import root_mean_squared_error

rng = np.random.default_rng(42)
X = np.linspace(0, 10, 40).reshape(-1, 1)
y = 3 + 2 * X.ravel() - 0.18 * (X.ravel() ** 2) + rng.normal(0, 1.2, size=40)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
for deg in [1, 2, 5, 9]:
    model = make_pipeline(PolynomialFeatures(deg), StandardScaler(), LinearRegression())
    model.fit(X_train, y_train)
    tr = root_mean_squared_error(y_train, model.predict(X_train))
    te = root_mean_squared_error(y_test, model.predict(X_test))
    print(f"deg={deg}: train_RMSE={tr:.3f} | test_RMSE={te:.3f}")`,
      lineExplanations: [
        { line: 9, text: 'Generates 40 points from a true quadratic signal plus Gaussian noise.' },
        { line: 12, text: 'Holds out 30% of rows strictly for unseen evaluation.' },
        { line: 14, text: 'Chains polynomial expansion and OLS inside a single estimator.' },
        { line: 16, text: 'Scores both training fit and unseen test error using RMSE.' },
      ],
      output: `deg=1: train_RMSE=1.801 | test_RMSE=1.859
deg=2: train_RMSE=0.975 | test_RMSE=1.001
deg=5: train_RMSE=0.942 | test_RMSE=1.177
deg=9: train_RMSE=0.869 | test_RMSE=1.963`,
    },
    {
      title: '5-Fold Cross-Validation Catches Unstable Boundary Folds',
      description: 'Average RMSE across 5 rotating validation folds to pick the true degree.',
      language: 'python',
      code: `import numpy as np
from sklearn.model_selection import cross_val_score
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(42)
X = np.linspace(0, 10, 40).reshape(-1, 1)
y = 3 + 2 * X.ravel() - 0.18 * (X.ravel() ** 2) + rng.normal(0, 1.2, size=40)

for deg in [1, 2, 5]:
    pipe = make_pipeline(PolynomialFeatures(deg), StandardScaler(), LinearRegression())
    scores = -cross_val_score(pipe, X, y, cv=5, scoring="neg_root_mean_squared_error")
    print(f"deg={deg}: CV_RMSE={scores.mean():.3f} +/- {scores.std():.3f} | folds={np.round(scores, 2).tolist()}")`,
      lineExplanations: [
        { line: 13, text: 'Negates sklearn’s neg_root_mean_squared_error to recover positive RMSE.' },
        { line: 14, text: 'Reports mean, spread, and individual fold scores — catching deg=5 spikes.' },
      ],
      output: `deg=1: CV_RMSE=2.977 +/- 1.390 | folds=[4.61, 1.74, 2.09, 1.72, 4.73]
deg=2: CV_RMSE=1.060 +/- 0.178 | folds=[1.23, 0.9, 0.85, 1.01, 1.3]
deg=5: CV_RMSE=5.327 +/- 5.556 | folds=[14.84, 1.17, 0.91, 1.21, 8.51]`,
    },
    {
      title: 'Ridge Regularization Taming a Degree-9 Polynomial',
      description: 'Scale features inside a Pipeline and sweep Ridge penalty α.',
      language: 'python',
      code: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.metrics import root_mean_squared_error

rng = np.random.default_rng(42)
X = np.linspace(0, 10, 40).reshape(-1, 1)
y = 3 + 2 * X.ravel() - 0.18 * (X.ravel() ** 2) + rng.normal(0, 1.2, size=40)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

for alpha in [0.0, 0.1, 1.0, 10.0]:
    pipe = make_pipeline(PolynomialFeatures(9), StandardScaler(), Ridge(alpha=alpha))
    pipe.fit(X_train, y_train)
    tr = root_mean_squared_error(y_train, pipe.predict(X_train))
    te = root_mean_squared_error(y_test, pipe.predict(X_test))
    w_norm = np.linalg.norm(pipe.named_steps["ridge"].coef_)
    print(f"alpha={alpha:4.1f}: train_RMSE={tr:.3f} | test_RMSE={te:.3f} | ||w||={w_norm:.2f}")`,
      lineExplanations: [
        { line: 14, text: 'StandardScaler ensures L2 penalty acts uniformly on x, x², ..., x⁹.' },
        { line: 18, text: 'Extracts the weight vector norm ‖w‖₂ to verify shrinkage.' },
      ],
      output: `alpha= 0.0: train_RMSE=0.869 | test_RMSE=2.081 | ||w||=29578.95
alpha= 0.1: train_RMSE=0.987 | test_RMSE=1.026 | ||w||=5.33
alpha= 1.0: train_RMSE=1.098 | test_RMSE=1.126 | ||w||=2.92
alpha=10.0: train_RMSE=1.397 | test_RMSE=1.331 | ||w||=1.26`,
    },
  ],
  commonMistakes: [
    {
      mistake: 'Choosing the model with the lowest training error',
      why: 'Higher complexity always reduces training error, even while memorizing noise.',
      correction: 'Select complexity using CV score or held-out validation error.',
    },
    {
      mistake: 'Fitting StandardScaler on the full dataset before train_test_split',
      why: 'Test-set mean and std leak into training, producing overly optimistic metrics.',
      correction: 'Place StandardScaler inside a Pipeline so each fold fits only on train.',
    },
    {
      mistake: 'Peeking repeatedly at the test set while tuning hyperparameters',
      why: 'Repeated tuning silently turns the test set into a validation set.',
      correction: 'Tune via K-fold CV inside train; evaluate test exactly once.',
    },
    {
      mistake: 'Running Ridge without scaling features first',
      why: 'Large-scale features pay a tiny penalty while small-scale features get crushed.',
      correction: 'Always standardize predictors before L2/L1 regularization.',
    },
  ],
  thinkingStrategies: [
    {
      question: 'Should I collect more data or change my model?',
      context: 'Your current validation RMSE is too high.',
      reasoning: 'Plot learning curves. If train and val plateau together high → high bias (better features/model). If a wide gap separates them → high variance (more data or regularization).',
      ruleOfThumb: 'Big gap → more data / λ. No gap, high error → richer model.',
    },
    {
      question: 'Why did my single 80/20 split flip winners when I changed random_state?',
      context: 'Small datasets make single-split scores jittery.',
      reasoning: 'One unlucky boundary point can distort a single test fold.',
      ruleOfThumb: 'Use 5-fold or 10-fold CV and report mean ± std.',
    },
    {
      question: 'How strong should Ridge alpha be?',
      context: 'Setting λ = 0.01 vs 100.',
      reasoning: 'Search across a log grid (10⁻³ to 10³) using CV and pick the minimum CV RMSE.',
      ruleOfThumb: 'Always search regularization strength on a logarithmic scale.',
    },
  ],
  quiz: [
    { id: 'm5-t4-q1', question: 'A model achieves train R² = 0.99 and test R² = 0.54. What is happening?', options: ['Underfitting', 'Overfitting (high variance)', 'Data leakage', 'Irreducible noise'], correctIndex: 1, explanation: 'Huge gap between near-perfect train fit and poor test score is classic overfitting.' },
    { id: 'm5-t4-q2', question: 'Which component of E[(y − f̂(x))²] can NEVER be reduced by collecting more data or tuning models?', options: ['Bias²', 'Variance', 'Irreducible noise σ²', 'Training RMSE'], correctIndex: 2, explanation: 'Irreducible noise σ² is inherent randomness in the data-generating process.' },
    { id: 'm5-t4-q3', question: 'In 5-fold cross-validation, each observation is used in the validation fold how many times?', options: ['0 times', 'Exactly 1 time', '4 times', '5 times'], correctIndex: 1, explanation: 'Each fold serves once as validation and 4 times in training.' },
    { id: 'm5-t4-q4', question: 'Where must StandardScaler be fitted to prevent data leakage?', options: ['Before train_test_split', 'On X_test only', 'Inside each training fold / Pipeline', 'On y_train'], correctIndex: 2, explanation: 'Fitting inside the Pipeline ensures test statistics never inform training.' },
    { id: 'm5-t4-q5', question: 'What happens to the Ridge weight norm ‖w‖₂ as penalty α increases from 0.0 to 10.0?', options: ['It increases exponentially', 'It stays constant', 'It shrinks smoothly toward zero', 'It becomes negative'], correctIndex: 2, explanation: 'Larger L2 penalty penalizes big weights harder, shrinking ‖w‖₂ (e.g., 29578.95 → 1.26).' },
    { id: 'm5-t4-q6', question: 'On a learning curve, both train RMSE and validation RMSE plateau close together at a high value. Best fix?', options: ['Collect 10× more rows', 'Increase model complexity or add features', 'Increase Ridge α to 1000', 'Delete half the features'], correctIndex: 1, explanation: 'High converging curves indicate high bias (underfitting); more data rarely helps.' },
    { id: 'm5-t4-q7', question: 'What does a dartboard with tight clustering far from the bullseye illustrate?', options: ['Low bias, low variance', 'High bias, low variance', 'Low bias, high variance', 'High bias, high variance'], correctIndex: 1, explanation: 'Tight cluster = low variance; systematically off-target = high bias.' },
    { id: 'm5-t4-q8', question: 'Why does cross_val_score use neg_root_mean_squared_error?', options: ['RMSE can be negative', 'Sklearn always maximizes scores', 'To penalize large datasets', 'It computes R² instead'], correctIndex: 1, explanation: 'Negating loss turns minimization into maximization so all scorers share one convention.' },
    { id: 'm5-t4-q9', question: 'Why did degree-5 CV RMSE jump to 5.327 while degree-2 was 1.060?', options: ['Degree 2 underfits', 'Higher-degree polynomials oscillate wildly at boundary folds', 'Degree 5 ignores the intercept', 'Cross-validation shuffles y only'], correctIndex: 1, explanation: 'Polynomial extrapolation on held-out boundary folds causes huge variance spikes (14.84 in fold 1).' },
    { id: 'm5-t4-q10', question: 'How many times should you touch the final held-out test set during development?', options: ['After every hyperparameter tweak', 'Every CV fold', 'Once, after selecting the final model via CV', 'Never'], correctIndex: 2, explanation: 'Repeated peeks invalidate the test set as an unbiased generalization estimate.' },
  ],
  summary: {
    takeaways: [
      'Split chronologically or randomly (for IID data) and lock the test set until final evaluation.',
      'Test error is U-shaped: Bias² + Variance + irreducible noise σ².',
      'Use K-fold CV inside a Pipeline to prevent leakage and catch unstable folds.',
      'Ridge (L2) regularization shrinks extreme weights after standardization, restoring generalization.',
    ],
    nextUpText: 'Next, in Topic 5.5, you will open the hood on model outputs: predictions, residuals, diagnostic plots, R² vs. Adjusted R², and coefficient interpretation.',
  },
  prevTopic: { slug: 'feature-scaling-and-standardization', title: '5.3 Feature Scaling & Standardization' },
  nextTopic: { slug: 'prediction-residuals-and-interpretation', title: '5.5 Prediction, Residuals & Interpretation' },
};
