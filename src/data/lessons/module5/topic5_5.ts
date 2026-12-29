import { LessonContent } from '@/types/lesson';

export const topic5_5: LessonContent = {
  id: 'm5-t5',
  topicNumber: '5.5',
  slug: 'prediction-residuals-and-interpretation',
  moduleId: 'module-5',
  title: 'Prediction, Residuals & Interpretation',
  subtitle: 'Residual Diagnostics, Heteroscedasticity, Q–Q Normality, Leverage, R² vs. Adjusted R², Coefficient Meaning, and Error Metrics',
  estimatedMinutes: 40,
  difficulty: 'Intermediate',
  tags: [
    'Residuals',
    'Linear Regression',
    'R-squared',
    'Adjusted R-squared',
    'MAE',
    'MSE',
    'RMSE',
    'Heteroscedasticity',
    'Q-Q Plot',
    'Leverage',
    'Interpretation',
  ],
  objectives: [
    'Generate predictions ŷ and signed residuals eᵢ = yᵢ − ŷᵢ and verify Σeᵢ = 0 for OLS.',
    'Diagnose nonlinearity, heteroscedasticity, and outliers from residuals-vs-fitted plots.',
    'Assess error normality with Q–Q plots and spot high-leverage influential points.',
    'Explain R² = 1 − RSS/TSS and why Adjusted R² penalizes useless features.',
    'Interpret multiple regression coefficients using "holding all else constant" (ceteris paribus).',
    'Choose between MAE, MSE, and RMSE based on outlier sensitivity and units.',
  ],
  hook: {
    title: 'An R² of 0.99 That Still Hides a Broken Assumption',
    story:
      'Two models can achieve identical RMSE and R² — yet one captures a clean straight line while the other misses a glowing U-shaped curve. Only when you plot residuals (observed − predicted) do hidden patterns leap off the screen: curved bands mean wrong functional form, funnel shapes mean unequal variance, and isolated spikes expose influential outliers.',
    analogy:
      'Residuals are the "leftovers" after your model eats all predictable signal. A healthy model leaves pure random crumbs scattered evenly around zero. If the leftovers still form a recognizable shape, your model missed part of the meal.',
    realWorldImpact:
      'Regulators require interpretable coefficients in credit scoring and insurance; scientists check residual diagnostics before publishing p-values; ops teams compare MAE vs. RMSE to decide whether rare huge misses matter more than typical misses.',
  },
  coreConcept: {
    headline: 'A High R² Is Never Enough — Residuals Tell You Whether to Trust the Model',
    explanation:
      'Ordinary Least Squares (OLS) guarantees residuals sum to zero when an intercept is included. Beyond overall error metrics (MAE, MSE, RMSE, R², Adjusted R²), rigorous engineers inspect residuals vs. fitted values, Q–Q normality plots, and leverage points before interpreting slopes or quoting prediction intervals.',
    keyPillars: [
      {
        title: '1. Signed Residuals (eᵢ = yᵢ − ŷᵢ)',
        description: 'Positive means the model under-predicted; negative means it over-predicted. Always Σeᵢ = 0 with an intercept.',
      },
      {
        title: '2. Visual Residual Diagnostics',
        description: 'Random band = healthy. U-curve = nonlinear missing term. Funnel = heteroscedasticity (try log y).',
      },
      {
        title: '3. R² vs. Adjusted R²',
        description: 'Plain R² never decreases when adding columns. Adjusted R² penalizes extra predictors p that add no real signal.',
      },
      {
        title: '4. Ceteris Paribus Slopes',
        description: 'In multiple regression, βⱼ is the expected change in y per 1-unit rise in xⱼ holding all other features fixed.',
      },
    ],
  },
  interactiveType: 'modelling-lab',
  technicalExplanation: {
    title: 'Residual Identities, Adjusted R², and Error Metrics',
    deepDive:
      '1. Sum of Squares Decomposition:\n• TSS = Σ(yᵢ − ȳ)² (total variance around the mean baseline)\n• RSS = Σ(yᵢ − ŷᵢ)² (unexplained residual error)\n• R² = 1 − RSS / TSS ∈ (−∞, 1] on test data, [0, 1] on OLS train data\n\n2. Adjusted R²:\n• Adj R² = 1 − (1 − R²) · (n − 1) / (n − p − 1)\n• Penalizes irrelevant predictors p relative to sample size n.\n\n3. Confidence vs. Prediction Intervals:\n• Confidence interval bounds the mean E[Y | x] (narrow).\n• Prediction interval bounds a single new observation y* (wider; adds irreducible σ²).',
    bulletPoints: [
      'MAE: average |yᵢ − ŷᵢ| — linear penalty, robust to outliers, same units as y.',
      'MSE: average (yᵢ − ŷᵢ)² — squared penalty, squared units, differentiable.',
      'RMSE: √MSE — penalizes large errors heavily while returning to original units.',
      'High-leverage points sit far from x̄ and can drastically tilt the fitted OLS line.',
      'Never extrapolate predictions far beyond the observed training range of x.',
    ],
    equations: [
      'e_i = y_i - \\hat{y}_i, \\quad \\sum_{i=1}^{n} e_i = 0',
      'R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}} = 1 - \\frac{\\sum (y_i - \\hat{y}_i)^2}{\\sum (y_i - \\bar{y})^2}',
      'R^2_{\\text{adj}} = 1 - (1 - R^2)\\frac{n - 1}{n - p - 1}',
      '\\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{i=1}^n (y_i - \\hat{y}_i)^2}, \\quad \\text{MAE} = \\frac{1}{n}\\sum_{i=1}^n |y_i - \\hat{y}_i|',
    ],
  },
  codeExamples: [
    {
      title: 'Predictions, Residuals & Core Regression Metrics',
      description: 'Verify Σeᵢ = 0 and compute MAE, MSE, RMSE, and R² on study hours vs. marks.',
      language: 'python',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, root_mean_squared_error, r2_score

hours = np.array([1, 2, 3, 4, 5, 6, 7, 8], dtype=float).reshape(-1, 1)
marks = np.array([48, 55, 61, 66, 74, 79, 86, 92], dtype=float)

model = LinearRegression().fit(hours, marks)
preds = model.predict(hours)
residuals = marks - preds

print(f"marks = {model.intercept_:.2f} + {model.coef_[0]:.2f} * hours")
print("Residuals:", np.round(residuals, 2).tolist())
print(f"Sum of residuals: {residuals.sum():.2e}")
print(f"MAE={mean_absolute_error(marks, preds):.3f} | MSE={mean_squared_error(marks, preds):.3f} | RMSE={root_mean_squared_error(marks, preds):.3f} | R2={r2_score(marks, preds):.4f}")`,
      lineExplanations: [
        { line: 8, text: 'Fits simple OLS regression using scikit-learn.' },
        { line: 10, text: 'Computes signed residuals: observed minus predicted.' },
        { line: 14, text: 'Confirms residuals sum to zero within floating-point precision.' },
        { line: 15, text: 'Computes all four core regression evaluation metrics together.' },
      ],
      output: `marks = 42.00 + 6.25 * hours
Residuals: [-0.25, 0.5, 0.25, -1.0, 0.75, -0.5, 0.25, 0.0]
Sum of residuals: 0.00e+00
MAE=0.438 | MSE=0.281 | RMSE=0.530 | R2=0.9986`,
    },
    {
      title: 'R² vs. Adjusted R² When Adding Pure Noise Features',
      description: 'Watch plain R² creep up while Adjusted R² drops below the clean 1-feature model.',
      language: 'python',
      code: `import numpy as np
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(42)
n = 25
x_true = np.linspace(1, 10, n)
y = 5 + 3.0 * x_true + rng.normal(0, 2.0, size=n)
X_base = x_true.reshape(-1, 1)

for extra in [0, 2, 5, 10]:
    X_curr = X_base if extra == 0 else np.hstack([X_base, rng.normal(0, 1, size=(n, extra))])
    p = X_curr.shape[1]
    reg = LinearRegression().fit(X_curr, y)
    r2 = reg.score(X_curr, y)
    adj_r2 = 1 - (1 - r2) * (n - 1) / (n - p - 1)
    print(f"p={p:2d} (noise={extra:2d}): R2={r2:.4f} | Adj_R2={adj_r2:.4f}")`,
      lineExplanations: [
        { line: 11, text: 'Appends pure random Gaussian noise columns unrelated to y.' },
        { line: 15, text: 'Applies the degrees-of-freedom penalty (n−1)/(n−p−1).' },
      ],
      output: `p= 1 (noise= 0): R2=0.9633 | Adj_R2=0.9617
p= 3 (noise= 2): R2=0.9634 | Adj_R2=0.9582
p= 6 (noise= 5): R2=0.9690 | Adj_R2=0.9586
p=11 (noise=10): R2=0.9790 | Adj_R2=0.9613`,
    },
    {
      title: 'Multiple Regression Coefficient Interpretation',
      description: 'Interpret partial slopes in lakhs per unit holding other features fixed.',
      language: 'python',
      code: `import pandas as pd
from sklearn.linear_model import LinearRegression

data = pd.DataFrame({
    "sqft": [850, 1000, 1200, 1450, 1600, 1850, 2100, 2400],
    "beds": [2, 2, 3, 3, 3, 4, 4, 5],
    "age":  [18, 12, 10, 6, 14, 5, 3, 2],
    "price_lakhs": [42, 50, 61, 74, 71, 88, 99, 118],
})
X_m = data[["sqft", "beds", "age"]]
y_m = data["price_lakhs"]
reg_m = LinearRegression().fit(X_m, y_m)
print(f"Intercept: {reg_m.intercept_:.2f} lakhs")
for col, coef in zip(X_m.columns, reg_m.coef_):
    print(f"  {col:4s}: {coef:+.4f} lakhs/unit")
sample = pd.DataFrame({"sqft": [1500], "beds": [3], "age": [8]})
print(f"Predicted (1500 sqft, 3 bed, 8 yrs): {reg_m.predict(sample)[0]:.2f} lakhs")`,
      lineExplanations: [
        { line: 12, text: 'Fits OLS on three predictors simultaneously.' },
        { line: 14, text: 'Each coef measures partial effect holding the other two columns constant.' },
        { line: 17, text: 'Passes a named DataFrame matching column names to avoid warnings.' },
      ],
      output: `Intercept: 15.85 lakhs
  sqft: +0.0315 lakhs/unit
  beds: +4.9895 lakhs/unit
  age : -0.6590 lakhs/unit
Predicted (1500 sqft, 3 bed, 8 yrs): 72.85 lakhs`,
    },
  ],
  commonMistakes: [
    { mistake: 'Comparing raw coefficient sizes on unscaled features', why: 'sqft (+0.0315) looks tiny next to beds (+4.99) purely because 1 sqft is much smaller than 1 bedroom.', correction: 'Interpret in feature units or standardize X before comparing importance.' },
    { mistake: 'Using plain R² to select features on training data', why: 'Plain R² mathematically never decreases when adding junk columns.', correction: 'Use Adjusted R², CV RMSE, or AIC/BIC.' },
    { mistake: 'Ignoring funnel-shaped residuals', why: 'Heteroscedasticity leaves slopes unbiased but ruins standard errors and p-values.', correction: 'Try log(y) transformation or weighted least squares.' },
    { mistake: 'Confusing confidence intervals with prediction intervals', why: 'Individual predictions carry extra irreducible noise σ².', correction: 'Use wider prediction intervals when quoting bounds for one customer or house.' },
  ],
  thinkingStrategies: [
    { question: 'MAE or RMSE — which should I optimize?', context: 'Reporting error on delivery times.', reasoning: 'RMSE squares misses so a rare 60-min late delivery dominates. MAE treats every minute equally.', ruleOfThumb: 'Big misses hurt disproportionately → RMSE. Typical error → MAE.' },
    { question: 'Why is my intercept meaningless?', context: 'House price intercept is ₹15.85L at 0 sqft, 0 beds, 0 age.', reasoning: '0 sqft lies outside the training domain; intercepts often just anchor the plane.', ruleOfThumb: 'Only interpret β₀ literally if x = 0 is realistic and observed.' },
    { question: 'My residual plot looks like a smiley face — now what?', context: 'Clear parabolic bend in residuals vs fitted.', reasoning: 'The true relationship is curved, not straight.', ruleOfThumb: 'Add x² or check log transforms before fitting again.' },
  ],
  quiz: [
    { id: 'm5-t5-q1', question: 'For OLS linear regression with an intercept, what is the exact sum of the training residuals Σeᵢ?', options: ['Always positive', 'Always 0', 'Equal to RMSE', 'Equal to TSS'], correctIndex: 1, explanation: 'Setting ∂RSS/∂β₀ = 0 enforces Σ(yᵢ − ŷᵢ) = 0.' },
    { id: 'm5-t5-q2', question: 'A residuals-vs-fitted plot shows a widening funnel shape. What assumption is violated?', options: ['Independence', 'Constant variance (homoscedasticity)', 'No multicollinearity', 'Exact zero mean'], correctIndex: 1, explanation: 'Growing spread indicates heteroscedasticity — often fixed with log(y).' },
    { id: 'm5-t5-q3', question: 'What happens to plain training R² when you add 5 random noise columns?', options: ['It always drops', 'It stays equal or increases', 'It becomes negative', 'It equals 0'], correctIndex: 1, explanation: 'OLS can only lower or maintain RSS when adding predictors.' },
    { id: 'm5-t5-q4', question: 'Which metric penalizes a single huge miss (+15) the most strongly?', options: ['MAE', 'MSE', 'Median error', 'R²'], correctIndex: 1, explanation: 'Squaring turns 15 into 225 inside MSE.' },
    { id: 'm5-t5-q5', question: 'In the house price model, age has coefficient −0.6590 lakhs/yr. What does that mean?', options: ['Every house loses ₹0.66L overall', 'Each extra year reduces predicted price by ₹0.66L holding sqft and beds fixed', 'Age is the strongest feature', 'Correlation is −0.66'], correctIndex: 1, explanation: 'Multiple regression slopes are partial effects (ceteris paribus).' },
    { id: 'm5-t5-q6', question: 'Which interval is always wider at the same x?', options: ['95% confidence interval for mean E[Y|x]', '95% prediction interval for a single new y', 'They are identical', 'Neither depends on x'], correctIndex: 1, explanation: 'Prediction intervals include both line uncertainty and individual noise σ².' },
    { id: 'm5-t5-q7', question: 'What does a Q–Q plot with points hugging the 45° line indicate?', options: ['Residuals are approximately Normal', 'Strong multicollinearity', 'Zero slope', 'Heteroscedasticity'], correctIndex: 0, explanation: 'Sample quantiles match theoretical Normal quantiles.' },
    { id: 'm5-t5-q8', question: 'What makes a data point "high leverage"?', options: ['Very large y value only', 'An x value far from the center x̄', 'Zero residual', 'Low correlation'], correctIndex: 1, explanation: 'Extreme x values act like a long wrench arm pulling the OLS slope.' },
    { id: 'm5-t5-q9', question: 'Which formula gives R²?', options: ['RSS / TSS', '1 − RSS / TSS', 'TSS / RSS', '1 − MAE / RMSE'], correctIndex: 1, explanation: 'R² is the fraction of total variance TSS removed by the model.' },
    { id: 'm5-t5-q10', question: 'A model predicts −30 marks for a student studying 0 hours. What happened?', options: ['OLS bug', 'Unsafe extrapolation outside the training range', 'Perfect fit', 'Negative R²'], correctIndex: 1, explanation: 'Linear trends can produce absurd outputs outside observed x values.' },
  ],
  summary: {
    takeaways: [
      'Always inspect residuals vs. fitted plots and Q–Q plots — high R² alone can hide curves or funnels.',
      'OLS with an intercept guarantees Σeᵢ = 0; R² = 1 − RSS/TSS.',
      'Use Adjusted R² when adding features so noise columns are penalized.',
      'Interpret multiple-regression slopes ceteris paribus, in the feature’s units.',
    ],
    nextUpText: 'Finally, in Topic 5.6, you will unify everything inside scikit-learn’s clean Estimator, ColumnTransformer, Pipeline, GridSearchCV, and joblib workflow.',
  },
  prevTopic: { slug: 'model-training-and-overfitting', title: '5.4 Model Training & Overfitting Checks' },
  nextTopic: { slug: 'introduction-to-scikit-learn', title: '5.6 Introduction to Scikit-Learn Estimators' },
};
