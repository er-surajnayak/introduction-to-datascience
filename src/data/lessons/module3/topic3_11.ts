import { LessonContent } from '@/types/lesson';

export const topic3_11: LessonContent = {
  id: 'm3-t11',
  topicNumber: '3.11',
  slug: 'statistical-modelling',
  moduleId: 'module-3',
  title: 'Introduction to Statistical Modelling',
  subtitle: 'Signal plus noise: estimation, bias-variance, validation, residuals, model selection',
  estimatedMinutes: 45,
  difficulty: 'Intermediate',
  tags: ['Statistical Modelling','Signal and Noise','Parameters','Estimation','Least Squares','Maximum Likelihood','Bias-Variance Tradeoff','Overfitting','Underfitting','Train-Test Split','Cross-Validation','Residual Diagnostics','AIC','BIC','Model Selection','Linear Regression'],
  objectives: [
    'Define a statistical model y = f(x) + epsilon; distinguish descriptive/predictive/inferential goals.',
    'Identify parameters, estimates, and assumptions in a simple model.',
    'Explain least squares and maximum likelihood; their equivalence under Normal errors.',
    'Decompose expected test error: bias squared + variance + irreducible noise.',
    'Recognise underfitting/overfitting; validate with splits and k-fold cross-validation.',
    'Diagnose residuals; compare models with AIC/BIC; preview Module 5 regression.',
  ],
  hook: {
    title: 'Predicting Semester Marks From Study Hours: A Line, Its Errors, and Its Limits',
    story: 'Six students: weekly hours x=[1..6], marks y=[52,58,63,71,76,84]. Least-squares line: marks = 45.13 + 6.34 x hours — about 6.3 marks per extra hour, baseline near 45. Residuals small, patternless (+0.5,+0.2,-1.2,+0.5,-0.8,+0.8): line captures signal. A degree-5 polynomial hits all six points exactly, yet predicts absurd marks at 8 hours. Fit the data, not its noise.',
    analogy: 'Tailor stitching from measurements. One-size pattern ignores real differences: underfitting, high bias. Tracing every wrinkle exactly: a shirt only that customer can wear, standing still: overfitting, high variance. Good modelling captures true shape, ignores wrinkles.',
    realWorldImpact: 'House prices, churn risk, readmission, crop yield: forecast is a model with assumptions, estimated parameters, error measured honestly on unseen data, Module 5 regression included.',
  },
  coreConcept: {
    headline: 'A Model Is a Deliberate Simplification: y = f(x) + Noise, Judged on Data It Has Not Seen',
    explanation: 'Model: y = f(x) + epsilon; f signal (parameters), epsilon irreducible noise. Goals: descriptive summarise, predictive forecast, inferential estimate effects with uncertainty (3.10 CIs/p-values). Estimation: least squares (minimise squared residuals) or maximum likelihood (most probable parameters; identical under Normal errors). Test error = bias^2 + variance + noise. Complexity trades bias/variance; validate held-out (split, k-fold CV), check residuals, compare AIC/BIC.',
    keyPillars: [
      { title: '1. Signal + Noise, With Assumptions', description: 'State f, its parameters, and epsilon assumptions (mean zero, constant variance, independence). Wrong assumptions, not just wrong parameters, cause failure.' },
      { title: '2. Estimation: Least Squares and Likelihood', description: 'Least squares minimises sum of squared residuals; MLE maximises probability of observed data. Under Normal errors, identical regression estimates.' },
      { title: '3. Bias-Variance Tradeoff', description: 'Simple models underfit (high bias, low variance); complex models overfit (low bias, high variance). Test error U-shaped; training error favours complexity.' },
      { title: '4. Honest Validation and Diagnostics', description: 'Judge on held-out data (split, cross-validation); inspect residuals for pattern/heteroscedasticity; AIC/BIC penalise complexity when comparing fits.' },
    ],
  },
  interactiveType: 'modelling-lab',
  technicalExplanation: {
    title: 'Mathematical Foundations: Estimation, Error Decomposition, and Selection Criteria',
    deepDive: '1. Least squares worked example: marks vs study hours.\n• Minimise RSS = sum(y_i - beta0 - beta1 x_i)^2 over beta0, beta1\n• beta1 = Sxy/Sxx = 6.343; beta0 = y-bar - beta1 x-bar = 45.133; RSS = 3.28 over 6 points\n• Predictions 51.5, 57.8, 64.2, 70.5, 76.8, 83.2; residuals small and patternless\n\n2. Maximum likelihood: same answer under Normal noise.\n• Assume epsilon ~ N(0, sigma^2): log-likelihood = -n/2 log(2 pi sigma^2) - RSS/(2 sigma^2)\n• Maximising over beta exactly minimises RSS: least squares is MLE under Normal noise\n• MLE generally: parameters making the observed data most probable\n\n3. Bias-variance decomposition: why test error is U-shaped.\n• E[(y - f-hat(x))^2] = Bias(f-hat(x))^2 + Var(f-hat(x)) + sigma^2\n• Bias: wrong assumptions (line for a curve). Variance: sensitivity to training sample (wiggly polynomial)\n• Even the true f cannot beat irreducible noise sigma^2\n\n4. Honest validation: splits and cross-validation.\n• Train/test split: fit and tune on train, touch test once for the final estimate; leakage invalidates it\n• k-fold CV: rotate the held-out fold, average errors; beats a single split for model choice\n• Degree example: train RMSE falls 1.86 to 0.00 (degree 1 to 11), test RMSE rises 0.49 to 3.93\n\n5. Model selection (AIC/BIC) and residual diagnostics.\n• AIC = n ln(RSS/n) + 2k; BIC = n ln(RSS/n) + k ln(n); k = parameter count; lower is better\n• BIC penalises complexity harder when n > e^2 (about 7.4)\n• n = 100: Model 1 (RSS 500, k 3) AIC 166.9, BIC 174.8; Model 2 (RSS 480, k 6) AIC 168.9, BIC 184.5 — extra parameters unearned\n• Residuals vs fitted: patternless band good; funnel = heteroscedasticity; curvature = wrong form; check outliers\n\nState model + assumptions → estimate parameters → validate held-out / CV → residual diagnostics → select (AIC/BIC) → report uncertainty',
    bulletPoints: [
      'Goals differ: descriptive summarise, predictive forecast, inferential estimate effects with uncertainty; validation differs accordingly.',
      'Beta is unknown truth; beta-hat is one sample\'s estimate, with SEs and CIs (Topic 3.10).',
      'State assumptions: functional form of f, error distribution, constant variance, independent observations.',
      'Underfitting: high train and test error, patterned residuals. Overfitting: tiny train, large test, wild between-point predictions.',
      'Fit and tune on train with cross-validation; touch test once for the final honest estimate. Leakage invalidates it.',
      'Residuals vs fitted: patternless band ideal; funnel means heteroscedasticity; curvature means wrong functional form.',
    ],
    equations: [
      'y = f(x) + \\varepsilon, \\quad E[\\varepsilon] = 0, \\quad \\text{Var}(\\varepsilon) = \\sigma^2',
      '\\hat{\\beta} = \\arg\\min_{\\beta} \\sum_{i=1}^{n} (y_i - f(x_i; \\beta))^2 \\quad \\text{(least squares)}',
      '\\hat{\\theta}_{MLE} = \\arg\\max_{\\theta} \\sum_{i=1}^{n} \\log p(y_i \\mid x_i; \\theta) \\quad \\text{(maximum likelihood)}',
      'E[(y - \\hat{f}(x))^2] = \\text{Bias}(\\hat{f}(x))^2 + \\text{Var}(\\hat{f}(x)) + \\sigma^2',
      '\\text{AIC} = n \\ln(\\text{RSS}/n) + 2k, \\quad \\text{BIC} = n \\ln(\\text{RSS}/n) + k \\ln n',
    ],
  },
  codeExamples: [
    {
      title: 'Least Squares by Hand and With NumPy',
      description: 'Fit marks vs study hours; residuals and RSS quantify fit.',
      language: 'python',
      code: `import numpy as np

hours = np.array([1, 2, 3, 4, 5, 6], dtype=float)
marks = np.array([52, 58, 63, 71, 76, 84], dtype=float)

# Least squares via the normal equations (polyfit degree 1)
slope, intercept = np.polyfit(hours, marks, deg=1)
predicted = intercept + slope * hours
residuals = marks - predicted
rss = (residuals ** 2).sum()

print(f"Model: marks = {intercept:.2f} + {slope:.2f} * hours")
print("Residuals:", np.round(residuals, 2))
print(f"RSS = {rss:.2f}, residual SD = {np.sqrt(rss / (len(hours) - 2)):.2f}")`,
      lineExplanations: [
        { line: 3, text: 'Weekly study hours for six students.' },
        { line: 7, text: 'polyfit degree 1 returns least-squares slope and intercept.' },
        { line: 8, text: 'Fitted values f-hat(x) for each student.' },
        { line: 9, text: 'Residuals: observed minus predicted, the estimated noise.' },
        { line: 10, text: 'RSS is the quantity least squares minimised.' },
        { line: 14, text: 'Residual SD divides by n - 2 because two parameters were estimated.' },
      ],
      output: `Model: marks = 45.13 + 6.34 * hours
Residuals: [ 0.52  0.18 -1.16  0.50 -0.85  0.81]
RSS = 3.28, residual SD = 0.91`,
    },
    {
      title: 'Overfitting: Polynomial Degree vs Train/Test Error',
      description: 'Higher degree always improves training fit; test error eventually explodes.',
      language: 'python',
      code: `import numpy as np

rng = np.random.default_rng(7)
x_train = np.linspace(0, 10, 12)
y_train = 50 + 4 * x_train + rng.normal(0, 3, size=12)   # true model: a line
x_test = np.linspace(0, 10, 200)
y_test = 50 + 4 * x_test                                  # noise-free truth

for degree in [1, 2, 3, 5, 8, 11]:
    coef = np.polyfit(x_train, y_train, deg=degree)
    train_rmse = np.sqrt(np.mean((y_train - np.polyval(coef, x_train)) ** 2))
    test_rmse = np.sqrt(np.mean((y_test - np.polyval(coef, x_test)) ** 2))
    print(f"degree {degree:2d}: train RMSE {train_rmse:7.2f}  test RMSE {test_rmse:9.2f}")`,
      lineExplanations: [
        { line: 4, text: 'Twelve training points spread over x in [0, 10].' },
        { line: 5, text: 'True signal is linear (50 + 4x) plus Normal noise with SD 3.' },
        { line: 7, text: 'Dense noise-free test grid measures error against the true signal.' },
        { line: 9, text: 'Fit polynomials of increasing complexity to the same training data.' },
        { line: 11, text: 'Training RMSE can only improve (or stay) as degree grows.' },
        { line: 12, text: 'Test RMSE is U-shaped: best near the true complexity, then overfitting.' },
      ],
      output: `degree  1: train RMSE    1.86  test RMSE      0.49
degree  2: train RMSE    1.77  test RMSE      0.72
degree  3: train RMSE    1.73  test RMSE      0.86
degree  5: train RMSE    1.50  test RMSE      1.16
degree  8: train RMSE    0.91  test RMSE      2.11
degree 11: train RMSE    0.00  test RMSE      3.93`,
    },
    {
      title: 'AIC/BIC Model Comparison and K-Fold Cross-Validation',
      description: 'AIC/BIC penalise complexity analytically; 4-fold CV rotates held-out folds.',
      language: 'python',
      code: `import numpy as np

# AIC / BIC from RSS, n and parameter count k
def aic_bic(rss, n, k):
    return n * np.log(rss / n) + 2 * k, n * np.log(rss / n) + k * np.log(n)

for name, rss, k in [("Model 1 (k=3)", 500, 3), ("Model 2 (k=6)", 480, 6)]:
    aic, bic = aic_bic(rss, n=100, k=k)
    print(f"{name}: AIC = {aic:.1f}, BIC = {bic:.1f}")

# Manual 4-fold CV for the linear model on 8 students
hours = np.array([1, 2, 3, 4, 5, 6, 7, 8], dtype=float)
marks = np.array([52, 58, 63, 71, 76, 84, 89, 97], dtype=float)
folds = np.array_split(np.arange(8), 4)
errors = []
for fold in folds:
    train = np.setdiff1d(np.arange(8), fold)
    slope, intercept = np.polyfit(hours[train], marks[train], deg=1)
    errors.extend(marks[fold] - (intercept + slope * hours[fold]))
print(f"4-fold CV RMSE: {np.sqrt(np.mean(np.array(errors) ** 2)):.2f} marks")`,
      lineExplanations: [
        { line: 4, text: 'AIC penalises each parameter by 2; BIC by ln(n), heavier for n > 7.4.' },
        { line: 7, text: 'Model 2 fits slightly better (RSS 480 vs 500) but uses 3 extra parameters.' },
        { line: 13, text: 'Eight students split into 4 folds of 2 for cross-validation.' },
        { line: 16, text: 'Each fold is held out once; the model trains on the other 6 students.' },
        { line: 18, text: 'Held-out errors are pooled; their RMSE estimates true test error.' },
      ],
      output: `Model 1 (k=3): AIC = 166.9, BIC = 174.8
Model 2 (k=6): AIC = 168.9, BIC = 184.5
4-fold CV RMSE: 1.09 marks`,
    },
  ],
  commonMistakes: [
    { mistake: 'Judging a model by its training error or R-squared alone.', why: 'More complex models always fit training data better, even memorising noise.', correction: 'Judge on held-out data: test split or cross-validation. Training fit is not generalisation evidence.' },
    { mistake: 'Tuning choices repeatedly against the test set.', why: 'Each peek leaks information; the test set becomes training, estimate turns optimistic.', correction: 'Tune with cross-validation inside training data; use the test set once, at the end.' },
    { mistake: 'Assuming a predictive model proves causation.', why: 'A proxy or consequence can predict without causing (ice-cream sales, drownings).', correction: 'Causal claims need randomisation or careful causal assumptions; prediction alone is not causation.' },
    { mistake: 'Ignoring residual patterns because overall RMSE looks small.', why: 'Curved or funnel residuals reveal wrong form/heteroscedasticity that averages hide.', correction: 'Plot residuals vs fitted values and key predictors before trusting a model.' },
    { mistake: 'Adding parameters until AIC/BIC or CV stops improving, then reporting the best score as unbiased.', why: 'Selecting on a criterion and reporting it overstates performance (selection bias).', correction: 'Use nested validation or a final untouched test set for the reported error.' },
    { mistake: 'Extrapolating far beyond the training range.', why: 'Polynomials and lines behave wildly outside observed x; no evidence there.', correction: 'Flag predictions outside the training range; prefer forms plausible there.' },
    { mistake: 'Treating parameter estimates as exact truths.', why: 'Estimates have sampling variability; beta-hat = 6.34 carries an SE and CI.', correction: 'Report estimates with SEs/CIs (Topic 3.10); interpret ranges, not point values.' },
    { mistake: 'Believing a more complex model is automatically a better model.', why: 'Complexity buys lower bias at higher variance; past the optimum, test error rises.', correction: 'Simplest model with competitive validated error wins: parsimony generalises.' },
  ],
  thinkingStrategies: [
    { question: 'Train RMSE is near zero but test RMSE is huge. Which side of the tradeoff are you on, and what do you do?', context: 'A degree-11 polynomial through 12 points.', reasoning: 'The model memorised noise: low bias, extreme variance. Reduce complexity, add data, or regularise.', ruleOfThumb: 'Big train-test gap means overfitting; shrink complexity until the gap closes.' },
    { question: 'Both train and test error are high and residuals curve systematically. What is wrong?', context: 'A straight line fitted to clearly curved data.', reasoning: 'Functional form cannot represent the signal: high bias, underfitting. A richer f is needed.', ruleOfThumb: 'Patterned residuals mean model structure, not the data, is the problem.' },
    { question: 'Model A: AIC 167. Model B: AIC 169 with three extra parameters. Which do you ship?', context: 'Two candidate models on the same dataset.', reasoning: 'Lower AIC estimates better out-of-sample performance; extra complexity did not earn its penalty.', ruleOfThumb: 'Prefer lower AIC/BIC, and the simpler model when scores are within about 2.' },
  ],
  quiz: [
    { id: 'q1', question: 'In y = f(x) + epsilon, epsilon represents:', options: ['The model parameters', 'The training error only', 'Irreducible noise not explained by x', 'A categorical variable'], correctIndex: 2, explanation: 'Epsilon is noise around the signal f(x); even the true model cannot predict it.' },
    { id: 'q2', question: 'Least squares estimation chooses parameters that:', options: ['Maximise the number of parameters', 'Minimise the sum of squared residuals', 'Minimise the largest residual only', 'Make residuals exactly zero'], correctIndex: 1, explanation: 'Least squares minimises RSS = sum(y_i - f(x_i))^2 over the parameters.' },
    { id: 'q3', question: 'Under Normal errors, maximum likelihood for regression coefficients:', options: ['Is equivalent to least squares', 'Gives completely different estimates from least squares', 'Requires no data', 'Only works for classification'], correctIndex: 0, explanation: 'Normal log-likelihood contains -RSS/(2 sigma^2), so maximising likelihood minimises RSS.' },
    { id: 'q4', question: 'Expected test error decomposes into:', options: ['Bias + variance only', 'Bias squared + variance + irreducible noise', 'Training error + test error', 'AIC + BIC'], correctIndex: 1, explanation: 'Bias^2 + Var + sigma^2; irreducible sigma^2 cannot be reduced by any model.' },
    { id: 'q5', question: 'A model with very low training error but high test error is:', options: ['Underfitting (high bias)', 'Perfectly specified', 'Irreducible', 'Overfitting (high variance)'], correctIndex: 3, explanation: 'It memorised training noise: sensitivity to the training sample is variance, i.e. overfitting.' },
    { id: 'q6', question: 'As polynomial degree increases on fixed training data, training RMSE:', options: ['Always increases', 'Never increases (it falls or stays)', 'Is U-shaped', 'Equals test RMSE'], correctIndex: 1, explanation: 'Nested models reproduce lower degrees, so training fit only improves. Test error is U-shaped.' },
    { id: 'q7', question: 'The purpose of a held-out test set is to:', options: ['Fit the final parameters', 'Increase training size', 'Estimate generalisation error on unseen data', 'Choose the learning rate repeatedly'], correctIndex: 2, explanation: 'Untouched test data gives an honest estimate of performance on new observations.' },
    { id: 'q8', question: 'In 5-fold cross-validation, each observation is used for validation:', options: ['Never', 'Exactly once', 'Five times', 'Only if it is an outlier'], correctIndex: 1, explanation: 'Each fold validates exactly once while the other four train; errors are averaged.' },
    { id: 'q9', question: 'n = 100, Model 1 RSS = 500, k = 3; Model 2 RSS = 480, k = 6. AIC values are about 166.9 and 168.9. Preferred model:', options: ['Model 2, lower RSS always wins', 'Neither; AIC must be maximised', 'Model 2, more parameters always help', 'Model 1, lower AIC'], correctIndex: 3, explanation: 'Lower AIC is better; Model 2\'s fit gain does not offset its complexity penalty.' },
    { id: 'q10', question: 'Residuals vs fitted values show a clear funnel (spread grows with fitted value). This indicates:', options: ['Heteroscedasticity: error variance is not constant', 'Perfect model', 'Too many parameters', 'Normal errors'], correctIndex: 0, explanation: 'Funnel shape: Var(epsilon) changes with fitted value, violating constant-variance assumption.' },
  ],
  summary: {
    takeaways: [
      'Model = signal + noise: y = f(x) + epsilon, assumptions stated.',
      'Descriptive, predictive, inferential goals need different validation and reporting.',
      'Least squares minimises residuals; MLE maximises probability; coincide under Normal errors.',
      'Test error = bias squared + variance + irreducible noise.',
      'Underfitting: high train and test error. Overfitting: low train, high test.',
      'Validate with splits and k-fold CV; never tune on the test set.',
      'Residual plots diagnose wrong form, heteroscedasticity, and outliers.',
      'AIC/BIC reward fit, penalise parameters; lower better, simpler wins ties.',
    ],
    nextUpText: 'Module 4 begins with 4.1 Introduction to Time Series, and this modelling framework returns in force in Module 5 with linear regression — least squares, residuals, and inference made concrete.',
  },
  prevTopic: { slug: 'confidence-intervals-and-p-values', title: '3.10 Confidence Intervals & P-values' },
  nextTopic: { slug: '../module-4/introduction-to-time-series', title: '4.1 Introduction to Time Series' },
};
