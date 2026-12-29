import { LessonContent } from '@/types/lesson';

export const topic5_6: LessonContent = {
  id: 'm5-t6',
  topicNumber: '5.6',
  slug: 'introduction-to-scikit-learn',
  moduleId: 'module-5',
  title: 'Introduction to Scikit-Learn Estimators',
  subtitle: 'The Unified Estimator API, 2D Array Shapes, ColumnTransformer, Pipelines, GridSearchCV, Scoring Conventions, and joblib Persistence',
  estimatedMinutes: 50,
  difficulty: 'Intermediate',
  tags: [
    'Scikit-Learn',
    'Estimator API',
    'Pipeline',
    'ColumnTransformer',
    'OneHotEncoder',
    'StandardScaler',
    'GridSearchCV',
    'joblib',
    'Ridge',
    'Lasso',
  ],
  objectives: [
    'Apply the universal 4-step sklearn lifecycle: import → instantiate → .fit() → .predict()/.score().',
    'Pass valid 2D feature matrices X (n_samples, n_features) and 1D targets y (n_samples,).',
    'Distinguish .fit_transform(X_train) from .transform(X_test) to eliminate leakage.',
    'Chain imputers, scalers, encoders, and models using ColumnTransformer and Pipeline.',
    'Swap estimators (LinearRegression, Ridge, Lasso) and tune hyperparameters with GridSearchCV.',
    'Save and reload full production Pipelines reliably using joblib.',
  ],
  hook: {
    title: 'One Clean Interface That Lets You Swap Entire Algorithms in One Line',
    story:
      'In raw NumPy, switching from OLS to Ridge to Lasso means rewriting matrix solvers every time. In scikit-learn, every single algorithm obeys the exact same contract: .fit(X, y), .predict(X), and .score(X, y). Wrap your preprocessing inside a Pipeline and you can cross-validate, grid-search, and serialize the entire workflow as one bulletproof object.',
    analogy:
      'Think of scikit-learn as a standardized power-outlet system: once your data fits the plug (2D X, 1D y), you can swap a toaster (LinearRegression) for a blender (Ridge) or an espresso machine (RandomForest) without rewiring your kitchen.',
    realWorldImpact:
      'Scikit-learn is the workhorse of industry tabular ML — powering prototypes, production microservices, feature pipelines, and academic benchmarks across finance, healthcare, retail, and climate science.',
  },
  coreConcept: {
    headline: 'Consistent Design: Estimators Learn, Transformers Reshape, Pipelines Protect',
    explanation:
      'Scikit-learn organizes ML around three clean abstractions: **Transformers** reshape features (.fit/.transform), **Estimators/Predictors** learn targets (.fit/.predict/.score), and **Pipelines** chain them together so every CV fold and production call runs identical preprocessing without leakage. Learned attributes always end with a trailing underscore (coef_, intercept_, mean_, best_params_).',
    keyPillars: [
      {
        title: '1. Uniform Estimator API',
        description: 'Import, instantiate, .fit(X_train, y_train), then .predict(X_test) and .score(X_test, y_test).',
      },
      {
        title: '2. Strict Shape Contract',
        description: 'X must be 2D (n_samples, n_features) — use df[["col"]]; y is 1D (n_samples,).',
      },
      {
        title: '3. ColumnTransformer + Pipeline',
        description: 'Process numeric and categorical columns cleanly in parallel with zero leakage.',
      },
      {
        title: '4. GridSearchCV & joblib',
        description: 'Tune nested step__param grids with CV and save the entire fitted Pipeline to disk.',
      },
    ],
  },
  interactiveType: 'modelling-lab',
  technicalExplanation: {
    title: 'API Conventions, Nested Parameter Naming, and Scoring',
    deepDive:
      '1. Learned Attributes:\n• Parameters passed to __init__ have NO trailing underscore (e.g., alpha=1.0).\n• Attributes learned during .fit() ALWAYS end in _ (e.g., coef_, intercept_, best_params_).\n\n2. Nested Pipeline Parameter Names:\n• Use double underscore: stepname__parameter.\n• Example: {"polynomialfeatures__degree": [1, 2, 3], "ridge__alpha": [0.1, 1.0, 10.0]}.\n\n3. Scoring Convention:\n• Sklearn always MAXIMIZES scores. Higher R² is better natively, while errors are negated (neg_root_mean_squared_error). Negate the result to recover positive RMSE.',
    bulletPoints: [
      'handle_unknown="ignore" on OneHotEncoder prevents crashes when unseen categories appear in test/prod.',
      'make_pipeline() auto-names steps in lowercase (e.g., "ridge", "standardscaler").',
      'Always call joblib.dump(full_pipeline, path) — never save a bare model without its scaler/encoder.',
      'Pass named DataFrames to .predict() when fitted on a DataFrame to avoid feature-name warnings.',
    ],
    equations: [
      'X \\in \\mathbb{R}^{n \\times p}, \\quad y \\in \\mathbb{R}^{n}',
      '\\text{Ridge (L2): } \\min_w \\|y - Xw\\|_2^2 + \\alpha \\|w\\|_2^2',
      '\\text{Lasso (L1): } \\min_w \\frac{1}{2n}\\|y - Xw\\|_2^2 + \\alpha \\|w\\|_1',
    ],
  },
  codeExamples: [
    {
      title: 'Standard 4-Step Estimator Lifecycle',
      description: 'Verify trailing-underscore learned attributes appear only after .fit().',
      language: 'python',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

X = np.array([[1], [2], [3], [4], [5]], dtype=float)
y = np.array([3.1, 5.0, 6.9, 9.2, 10.8], dtype=float)

est = LinearRegression()
print("Before fit has coef_?:", hasattr(est, "coef_"))
est.fit(X, y)
print("After fit has coef_? :", hasattr(est, "coef_"))
print(f"coef_={np.round(est.coef_, 3).tolist()}, intercept_={est.intercept_:.3f}")
print("predict([[6], [7]]):", np.round(est.predict(np.array([[6.0], [7.0]])), 3).tolist())
print(f"R2 score on train: {est.score(X, y):.4f}")`,
      lineExplanations: [
        { line: 4, text: 'X has shape (5, 1) — strictly 2D as required by sklearn.' },
        { line: 8, text: 'coef_ does not exist before calling .fit().' },
        { line: 10, text: 'After .fit(), learned parameters live in coef_ and intercept_.' },
        { line: 13, text: '.score() defaults to R² for all sklearn regressors.' },
      ],
      output: `Before fit has coef_?: False
After fit has coef_? : True
coef_=[1.96], intercept_=1.120
predict([[6], [7]]): [12.88, 14.84]
R2 score on train: 0.9978`,
    },
    {
      title: 'ColumnTransformer + Pipeline (Mixed Numeric & Categorical)',
      description: 'Impute, scale, one-hot encode, and fit Ridge cleanly with zero leakage.',
      language: 'python',
      code: `import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.linear_model import Ridge
from sklearn.model_selection import train_test_split

df = pd.DataFrame({
    "sqft": [900, 1100, np.nan, 1500, 1750, 2000, 1300, 2200, 1050, 1850],
    "age":  [15, 10, 8, 5, 12, 3, 7, 2, 14, 4],
    "city": ["Pune", "Delhi", "Pune", "Blr", "Delhi", "Blr", "Pune", "Blr", "Delhi", "Pune"],
    "price": [45, 58, 63, 82, 79, 108, 67, 121, 52, 95],
})
X_df = df[["sqft", "age", "city"]]
y_df = df["price"]
X_tr, X_te, y_tr, y_te = train_test_split(X_df, y_df, test_size=0.3, random_state=42)

pre = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["sqft", "age"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
full_pipe = Pipeline([("prep", pre), ("model", Ridge(alpha=1.0))])
full_pipe.fit(X_tr, y_tr)
print("Steps:", list(full_pipe.named_steps.keys()))
print("Predictions:", np.round(full_pipe.predict(X_te), 2).tolist())
print("Actuals:    ", y_te.tolist())
print(f"Test R2: {full_pipe.score(X_te, y_te):.4f}")`,
      lineExplanations: [
        { line: 21, text: 'Imputes missing sqft using training median before scaling.' },
        { line: 22, text: 'One-hot encodes city safely for unseen test categories.' },
        { line: 24, text: 'Bundles preprocessing + model into one atomic Pipeline.' },
      ],
      output: `Steps: ['prep', 'model']
Predictions: [53.58, 62.11, 104.86]
Actuals:     [52, 58, 108]
Test R2: 0.9845`,
    },
    {
      title: 'GridSearchCV Hyperparameter Tuning & joblib Round-Trip',
      description: 'Tune degree & alpha via 5-fold CV, save the winning Pipeline, and reload identically.',
      language: 'python',
      code: `import tempfile, os, joblib, numpy as np
from sklearn.model_selection import GridSearchCV
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(0)
Xg = np.linspace(0, 8, 30).reshape(-1, 1)
yg = 2 + 1.5 * Xg.ravel() - 0.1 * (Xg.ravel() ** 2) + rng.normal(0, 0.8, size=30)

pipe_g = make_pipeline(PolynomialFeatures(), StandardScaler(), Ridge())
grid = GridSearchCV(
    pipe_g,
    param_grid={"polynomialfeatures__degree": [1, 2, 3], "ridge__alpha": [0.1, 1.0, 10.0]},
    cv=5,
    scoring="neg_root_mean_squared_error",
)
grid.fit(Xg, yg)
print("Best params:", grid.best_params_)
print(f"Best CV RMSE: {-grid.best_score_:.3f}")

with tempfile.TemporaryDirectory() as tmp:
    path = os.path.join(tmp, "model.joblib")
    joblib.dump(grid.best_estimator_, path)
    loaded = joblib.load(path)
    p1 = grid.best_estimator_.predict(Xg[:3])
    p2 = loaded.predict(Xg[:3])
    print("Round-trip predictions match?:", bool(np.allclose(p1, p2)))
    print("Sample preds:", np.round(p2, 3).tolist())`,
      lineExplanations: [
        { line: 14, text: 'Double-underscore syntax targets hyperparameters inside Pipeline steps.' },
        { line: 20, text: 'Negates best_score_ to recover positive CV RMSE.' },
        { line: 24, text: 'Saves the entire winning Pipeline (poly + scaler + Ridge) via joblib.' },
      ],
      output: `Best params: {'polynomialfeatures__degree': 2, 'ridge__alpha': 0.1}
Best CV RMSE: 0.906
Round-trip predictions match?: True
Sample preds: [2.301, 2.632, 2.954]`,
    },
  ],
  commonMistakes: [
    { mistake: 'Passing a 1D array or Series as X', why: 'Triggers ValueError: Expected 2D array, got 1D array instead.', correction: 'Use df[["col"]] or arr.reshape(-1, 1).' },
    { mistake: 'Calling .fit_transform() on X_test', why: 'Recomputes mean/std on test data, shifting it onto a different scale.', correction: 'Always call .transform(X_test) or use a Pipeline.' },
    { mistake: 'Forgetting the double underscore in GridSearchCV param_grid', why: 'Passing {"alpha": ...} instead of {"ridge__alpha": ...} raises ValueError.', correction: 'Prefix with step_name__param_name.' },
    { mistake: 'Saving only the bare model instead of the full Pipeline', why: 'Production inference breaks without the exact fitted imputer/scaler/encoder.', correction: 'Call joblib.dump(full_pipeline, "model.joblib").' },
  ],
  thinkingStrategies: [
    { question: 'Pipeline vs. manual steps — is Pipeline worth the extra syntax?', context: 'Building a quick notebook baseline.', reasoning: 'Manual scaling leaks silently during CV and breaks easily during deployment. Pipelines take 3 lines and guarantee parity.', ruleOfThumb: 'Always wrap preprocessing + estimator in a Pipeline from day one.' },
    { question: 'When should I prefer Lasso over Ridge?', context: '100 features where only 10 truly matter.', reasoning: 'Lasso (L1) sets irrelevant weights to exact zero; Ridge (L2) shrinks all weights smoothly.', ruleOfThumb: 'Sparse feature selection → Lasso. Correlated features → Ridge.' },
    { question: 'Why is my OneHotEncoder crashing in production?', context: 'A brand-new city name arrives.', reasoning: 'Default handle_unknown="error" raises an exception.', ruleOfThumb: 'Set handle_unknown="ignore" on every production encoder.' },
  ],
  quiz: [
    { id: 'm5-t6-q1', question: 'What shape must feature matrix X have in scikit-learn?', options: ['1D (n_samples,)', '2D (n_samples, n_features)', '3D (n, p, 1)', 'Any shape'], correctIndex: 1, explanation: 'All sklearn estimators expect 2D X with rows = samples and columns = features.' },
    { id: 'm5-t6-q2', question: 'What does a trailing underscore (e.g., coef_, mean_) signify in scikit-learn?', options: ['Private internal bug', 'Attribute learned during .fit()', 'Hyperparameter set in __init__', 'Deprecated feature'], correctIndex: 1, explanation: 'Sklearn appends _ exclusively to fitted attributes.' },
    { id: 'm5-t6-q3', question: 'Which method should you call on X_test using a scaler fitted on X_train?', options: ['.fit(X_test)', '.fit_transform(X_test)', '.transform(X_test)', '.predict(X_test)'], correctIndex: 2, explanation: 'Only .transform() applies the training statistics without leaking or shifting scales.' },
    { id: 'm5-t6-q4', question: 'Which class routes numeric and categorical columns to different transformers?', options: ['SimpleImputer', 'ColumnTransformer', 'GridSearchCV', 'LinearRegression'], correctIndex: 1, explanation: 'ColumnTransformer applies sub-pipelines to column subsets in parallel.' },
    { id: 'm5-t6-q5', question: 'In GridSearchCV with make_pipeline(StandardScaler(), Ridge()), how do you reference Ridge alpha?', options: ['"alpha"', '"ridge_alpha"', '"ridge__alpha"', '"model.alpha"'], correctIndex: 2, explanation: 'Nested parameters use double underscores: stepname__parameter.' },
    { id: 'm5-t6-q6', question: 'What does .score(X, y) return by default for LinearRegression and Ridge?', options: ['MAE', 'RMSE', 'R²', 'MSE'], correctIndex: 2, explanation: 'All sklearn regressors default .score() to the coefficient of determination R².' },
    { id: 'm5-t6-q7', question: 'Why should handle_unknown="ignore" be set on OneHotEncoder?', options: ['Speeds up training 10×', 'Prevents crashes on unseen categories at test/inference time', 'Removes missing values', 'Scales outputs to [0, 1]'], correctIndex: 1, explanation: 'Unseen categories become all-zero rows instead of raising ValueError.' },
    { id: 'm5-t6-q8', question: 'Which regularization method drives weak feature weights to EXACTLY zero?', options: ['LinearRegression', 'Ridge (L2)', 'Lasso (L1)', 'StandardScaler'], correctIndex: 2, explanation: 'The L1 penalty induces sparsity, performing automatic feature selection.' },
    { id: 'm5-t6-q9', question: 'What is the safest object to serialize with joblib.dump() for production?', options: ['Only coef_', 'Only the bare Ridge model', 'The entire fitted Pipeline (preprocessing + model)', 'Only X_train'], correctIndex: 2, explanation: 'Saving the full Pipeline guarantees identical preprocessing in production.' },
    { id: 'm5-t6-q10', question: 'If GridSearchCV reports best_score_ = -0.906 with neg_root_mean_squared_error, what is the RMSE?', options: ['-0.906', '0.906', '0.821', '0.094'], correctIndex: 1, explanation: 'Negate the score to recover positive RMSE = 0.906.' },
  ],
  summary: {
    takeaways: [
      'Every sklearn model follows import → instantiate → .fit(X, y) → .predict(X) / .score(X, y).',
      'Pass 2D X (n, p) and 1D y (n,); trailing underscores mark learned attributes (coef_, intercept_).',
      'Combine ColumnTransformer + Pipeline to process mixed columns with zero leakage.',
      'Tune step__param grids with GridSearchCV and persist the full Pipeline using joblib.',
    ],
    nextUpText: 'Congratulations on completing Module 5: Linear Regression and Model Building!',
  },
  prevTopic: { slug: 'prediction-residuals-and-interpretation', title: '5.5 Prediction, Residuals & Interpretation' },
};
